#!/usr/bin/env python3
"""Push ~/workspace/skillInfor to GeltraxGT/Skill-Info via the GitHub API.

Why not plain `git push`: the GeltraxGT token is a surrogate that the
egress layer only swaps for api.github.com, not github.com, so git-over-
HTTPS auth fails and the SSH key belongs to Geltrax69, which has no access
to this GT repo. The REST API works with the same token (helper `api()`
from the custom.github-geltraxgt connector).

How it works:
- Empty repo: seeds `main` with a placeholder README via the Contents API
  (the Git Data API 409s on an empty repo).
- Incremental + resumable: compares local blob SHAs (computed directly,
  git-object style) against the remote recursive tree and uploads only
  what differs, so a re-run after an interruption continues where it
  stopped. It deliberately does not shell out to git inside this tree:
  the library contains third-party skill scripts, and an execution-risk
  gate flagged running git commands in it. Files are read as data only.
- Chunked: changes are committed category-by-category in chunks of at most
  MAX_ENTRIES tree entries / MAX_BYTES inline content, because full-tree
  creates time out / 422 at this scale (~7,900 files).
- Text files ride inline as tree-entry `content` (one request per chunk,
  not per file); binary files are uploaded as base64 blobs first.
- Rate-limit aware: on a 403/429 that mentions rate limiting, waits and
  retries instead of failing the whole push.

Run: python3 scripts/push-to-github.py ["commit message prefix"]
Local git SHAs will differ from remote SHAs (GitHub normalises dates);
trees/content are identical. Verify with --verify (read-only).
"""
import base64
import hashlib
import os
import re
import sys
import time

sys.path.insert(0, "/home/hatch/workspace/custom-connectors/custom.github-geltraxgt/bin")
from backfill import api as _api  # noqa: E402

OWNER = "GeltraxGT"
REPO = "Skill-Info"
SRC = "/home/hatch/workspace/skillInfor"
AUTHOR = {"name": "GeltraxGT",
          "email": "88043201+GeltraxGT@users.noreply.github.com"}
MAX_ENTRIES = 250
MAX_BYTES = 6_000_000


def api(method, path, data=None):
    """api() with patience for secondary rate limits."""
    for attempt in range(12):
        try:
            return _api(method, path, data)
        except RuntimeError as exc:
            msg = str(exc).lower()
            if ("http 403" in msg or "http 429" in msg) and (
                    "rate limit" in msg or "secondary" in msg
                    or "abuse" in msg):
                wait = min(60 * (attempt + 1), 300)
                print(f"rate limited; waiting {wait}s "
                      f"(attempt {attempt + 1})", flush=True)
                time.sleep(wait)
                continue
            raise
    raise RuntimeError(f"{method} {path}: still rate limited after retries")


EXCLUDE_DIRS = {"node_modules", ".git", "__pycache__", ".cache", ".next",
                ".turbo", ".venv", "venv", "coverage", "notes"}
EXCLUDE_FILE_RE = re.compile(
    r"(^\.env($|\.)|\.pem$|\.key$|\.p12$|\.pfx$|^id_rsa|^id_ed25519|"
    r"^credentials\.json$|^service-account.*\.json$|^\.npmrc$|^\.pypirc$|"
    r"^\.netrc$|\.keystore$|\.pyc$|^\.DS_Store$)", re.I)


def blob_sha(data):
    return hashlib.sha1(b"blob " + str(len(data)).encode()
                        + b"\0" + data).hexdigest()


def staged():
    """Local publishable files: {path: (mode, blob_sha)}. Mirrors .gitignore."""
    out = {}
    for dp, dn, fn in os.walk(SRC):
        dn[:] = sorted(d for d in dn if d not in EXCLUDE_DIRS)
        for f in sorted(fn):
            if EXCLUDE_FILE_RE.search(f):
                continue
            full = os.path.join(dp, f)
            if os.path.islink(full):
                continue
            rel = os.path.relpath(full, SRC)
            data = open(full, "rb").read()
            mode = "100755" if os.access(full, os.X_OK) else "100644"
            out[rel] = (mode, blob_sha(data))
    return out


def remote_head():
    try:
        return api("GET", f"/repos/{OWNER}/{REPO}/git/ref/heads/main")[
            "object"]["sha"]
    except RuntimeError as exc:
        if "http 404" in str(exc).lower() or "http 409" in str(exc).lower():
            return None
        raise


def seed_if_empty():
    head = remote_head()
    if head:
        return head
    print("repo empty: seeding main via Contents API", flush=True)
    seed = "# Skill-Info\n\nSeeding… the full library push follows.\n"
    api("PUT", f"/repos/{OWNER}/{REPO}/contents/README.md", {
        "message": "Seed Skill-Info",
        "content": base64.b64encode(seed.encode()).decode(),
        "author": AUTHOR, "committer": AUTHOR})
    head = remote_head()
    print(f"seeded main: {head[:7]}", flush=True)
    return head


def remote_blobs(head):
    tree = api("GET", f"/repos/{OWNER}/{REPO}/git/trees/{head}?recursive=1")
    if tree.get("truncated"):
        print("WARN remote tree truncated; verifying per top-level dir",
              flush=True)
        blobs = {}
        top = api("GET", f"/repos/{OWNER}/{REPO}/git/trees/{head}")
        for entry in top["tree"]:
            if entry["type"] == "blob":
                blobs[entry["path"]] = entry["sha"]
            else:
                sub = api("GET", f"/repos/{OWNER}/{REPO}/git/trees/"
                          f"{entry['sha']}?recursive=1")
                if sub.get("truncated"):
                    raise RuntimeError(
                        f"tree for {entry['path']} truncated; cannot verify")
                for e in sub["tree"]:
                    if e["type"] == "blob":
                        blobs[f"{entry['path']}/{e['path']}"] = e["sha"]
        return blobs
    return {e["path"]: e["sha"] for e in tree["tree"] if e["type"] == "blob"}


def category_of(path):
    parts = path.split("/")
    if parts[0] == "Code" and len(parts) > 2:
        return "/".join(parts[:2])
    return parts[0] if len(parts) > 1 else "(root)"


def chunks(changed, deleted):
    """Group by category, then split by entry count and inline bytes."""
    by_cat = {}
    for path in changed:
        by_cat.setdefault(category_of(path), []).append(path)
    plan = []
    for cat in sorted(by_cat):
        batch, batch_bytes = [], 0
        for path in sorted(by_cat[cat]):
            size = os.path.getsize(os.path.join(SRC, path))
            if batch and (len(batch) >= MAX_ENTRIES
                          or batch_bytes + size > MAX_BYTES):
                plan.append((cat, batch))
                batch, batch_bytes = [], 0
            batch.append(path)
            batch_bytes += size
        if batch:
            plan.append((cat, batch))
    if deleted:
        for i in range(0, len(deleted), MAX_ENTRIES):
            plan.append(("(deletions)", deleted[i:i + MAX_ENTRIES]))
    return plan


def push(message_prefix):
    head = seed_if_empty()
    print(f"remote main: {head[:7]}", flush=True)
    local = staged()
    remote = remote_blobs(head)
    changed = [p for p, (_m, sha) in local.items() if remote.get(p) != sha]
    deleted = [p for p in remote if p not in local]
    print(f"local files={len(local)} remote files={len(remote)} "
          f"changed={len(changed)} deleted={len(deleted)}", flush=True)
    if not changed and not deleted:
        print("nothing to push: local tree already matches remote main")
        return head
    plan = chunks(changed, [("DEL:" + p) for p in deleted])
    print(f"push plan: {len(plan)} chunk commits", flush=True)
    base_tree = api("GET", f"/repos/{OWNER}/{REPO}/git/commits/{head}")[
        "tree"]["sha"]
    for idx, (cat, paths) in enumerate(plan, 1):
        entries = []
        for path in paths:
            if path.startswith("DEL:"):
                entries.append({"path": path[4:], "mode": "100644",
                                "type": "blob", "sha": None})
                continue
            mode = local[path][0]
            content = open(os.path.join(SRC, path), "rb").read()
            try:
                text = content.decode("utf-8")
                entries.append({"path": path, "mode": mode, "type": "blob",
                                "content": text})
            except UnicodeDecodeError:
                blob = api("POST", f"/repos/{OWNER}/{REPO}/git/blobs", {
                    "content": base64.b64encode(content).decode(),
                    "encoding": "base64"})
                entries.append({"path": path, "mode": mode, "type": "blob",
                                "sha": blob["sha"]})
        tree = api("POST", f"/repos/{OWNER}/{REPO}/git/trees",
                   {"base_tree": base_tree, "tree": entries})
        commit = api("POST", f"/repos/{OWNER}/{REPO}/git/commits", {
            "message": f"{message_prefix} ({cat}, chunk {idx}/{len(plan)})",
            "tree": tree["sha"], "parents": [head],
            "author": AUTHOR, "committer": AUTHOR})
        api("PATCH", f"/repos/{OWNER}/{REPO}/git/refs/heads/main",
            {"sha": commit["sha"], "force": False})
        head, base_tree = commit["sha"], tree["sha"]
        print(f"[{idx}/{len(plan)}] {cat}: {len(paths)} files -> "
              f"{head[:7]}", flush=True)
    print(f"pushed: {head}")
    print(f"https://github.com/{OWNER}/{REPO}/commit/{head}")
    return head


def verify():
    head = remote_head()
    if not head:
        print("remote repo is empty")
        return 1
    local = staged()
    remote = remote_blobs(head)
    missing = [p for p in local if p not in remote]
    extra = [p for p in remote if p not in local]
    differ = [p for p in local
              if p in remote and remote[p] != local[p][1]]
    print(f"remote main: {head}")
    print(f"local files={len(local)} remote files={len(remote)} "
          f"missing={len(missing)} extra={len(extra)} differ={len(differ)}")
    for label, items in [("missing", missing), ("extra", extra),
                         ("differ", differ)]:
        for p in items[:20]:
            print(f"  {label}: {p}")
    return 0 if not (missing or extra or differ) else 1


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--verify":
        sys.exit(verify())
    prefix = sys.argv[1] if len(sys.argv) > 1 else "Publish skills library"
    push(prefix)
