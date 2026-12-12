#!/usr/bin/env python3
"""Pull mattpocock/skills as data and install its plugin skills locally.

Downloads the GitHub codeload tarball of main, extracts it in a temp dir
(repo code is never executed), checks the MIT LICENSE, and follows
.claude-plugin/plugin.json: only the skills listed there are installed
(engineering + productivity). Skills present in the repo but excluded from
the plugin (in-progress/ beta, misc/ frozen) are recorded as excluded.

Each plugin skill folder is copied verbatim (real copy, structure preserved,
excluding .git / node_modules / .env*) into ~/workspace/custom-skills/<name>/.
An existing folder is never overwritten: if its contents are byte-identical
to the source it is recorded as already installed (idempotent re-runs), if
it differs it is recorded as a skipped collision with both descriptions.

Output (only these paths are written):
  ~/workspace/custom-skills/<skill>/...   (new folders only)
  docs/mattpocock-skills.json
"""
import hashlib
import io
import json
import re
import shutil
import sys
import tarfile
import tempfile
import urllib.request
from pathlib import Path

SOURCE = "https://github.com/mattpocock/skills"
TARBALL_URL = "https://codeload.github.com/mattpocock/skills/tar.gz/refs/heads/main"
FETCHED = "2026-12-12"
UA = {"User-Agent": "Mozilla/5.0 (skillInfor pull-mattpocock-skills)"}

ROOT = Path(__file__).resolve().parent.parent  # ~/workspace/skillInfor
CUSTOM_SKILLS = ROOT.parent / "custom-skills"  # ~/workspace/custom-skills
MANIFEST = ROOT / "docs" / "mattpocock-skills.json"

EXCLUDE_DIRS = {".git", "node_modules", "__pycache__"}
SECRET_PATTERNS = [
    re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"),
    re.compile(r"\bghp_[A-Za-z0-9]{20,}\b"),
    re.compile(r"\bgithub_pat_[A-Za-z0-9_]{20,}\b"),
    re.compile(r"\bsk-[A-Za-z0-9]{20,}\b"),
    re.compile(r"\bAKIA[0-9A-Z]{16}\b"),
    re.compile(r"(?i)\b(api[_-]?key|secret|password|passwd|access[_-]?token)\s*[:=]\s*['\"][^'\"]{8,}['\"]"),
]


def fetch(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()


def parse_frontmatter(skill_md):
    """Return (name, description) from SKILL.md YAML frontmatter, best effort."""
    text = skill_md.read_text(encoding="utf-8", errors="replace")
    m = re.match(r"---\n(.*?)\n---", text, re.S)
    if not m:
        return None, ""
    name, description = None, ""
    lines = m.group(1).splitlines()
    i = 0
    while i < len(lines):
        line = lines[i]
        km = re.match(r"(name|description):\s*(.*)$", line)
        if km:
            key, value = km.group(1), km.group(2).strip()
            if value in (">", ">-", "|", "|-", ""):
                # Block scalar: gather indented continuation lines.
                parts = []
                i += 1
                while i < len(lines) and (lines[i].startswith((" ", "\t")) or not lines[i].strip()):
                    if lines[i].strip():
                        parts.append(lines[i].strip())
                    i += 1
                value = " ".join(parts)
                i -= 1
            value = value.strip().strip('"').strip("'")
            if key == "name":
                name = value
            else:
                description = value
        i += 1
    return name, description


def iter_skill_files(skill_dir):
    """Relative paths of copyable files under a skill folder."""
    out = []
    for p in sorted(skill_dir.rglob("*")):
        rel = p.relative_to(skill_dir)
        if any(part in EXCLUDE_DIRS for part in rel.parts):
            continue
        if p.is_dir():
            continue
        if p.name.startswith(".env"):
            continue
        out.append(rel)
    return out


def secret_scan_file(path):
    try:
        text = path.read_text(encoding="utf-8")
    except (UnicodeDecodeError, ValueError):
        return None  # binary; not copied text
    for pat in SECRET_PATTERNS:
        if pat.search(text):
            return pat.pattern
    return None


def tree_fingerprint(base, rel_files):
    """{relpath: sha256} for the given files under base, or None if missing."""
    fp = {}
    for rel in rel_files:
        p = base / rel
        if not p.is_file():
            return None
        fp[str(rel)] = hashlib.sha256(p.read_bytes()).hexdigest()
    return fp


def main():
    blob = fetch(TARBALL_URL)
    with tempfile.TemporaryDirectory(prefix="mattpocock-") as td:
        with tarfile.open(fileobj=io.BytesIO(blob), mode="r:gz") as tf:
            tf.extractall(td, filter="data")
        roots = [p for p in Path(td).iterdir() if p.is_dir()]
        if len(roots) != 1:
            raise SystemExit(f"unexpected tarball layout: {roots}")
        repo = roots[0]

        license_text = (repo / "LICENSE").read_text(encoding="utf-8")
        if "MIT License" not in license_text or "Matt Pocock" not in license_text:
            raise SystemExit("LICENSE is not the expected MIT text; refusing to copy")
        plugin = json.loads((repo / ".claude-plugin" / "plugin.json").read_text(encoding="utf-8"))
        if plugin.get("license") != "MIT":
            raise SystemExit(f"plugin license is {plugin.get('license')!r}, not MIT; refusing to copy")
        plugin_paths = [p.removeprefix("./") for p in plugin.get("skills", [])]
        plugin_set = set(plugin_paths)

        # Enumerate every SKILL.md dir in the repo.
        all_skills = {}
        for skill_md in sorted((repo / "skills").rglob("SKILL.md")):
            rel = skill_md.parent.relative_to(repo).as_posix()
            all_skills[rel] = skill_md.parent

        installed, skipped, excluded = [], [], []
        for rel, skill_dir in sorted(all_skills.items()):
            name, description = parse_frontmatter(skill_dir / "SKILL.md")
            name = name or skill_dir.name
            bucket = rel.split("/")[1] if len(rel.split("/")) > 1 else ""
            if rel not in plugin_set:
                if bucket == "in-progress":
                    reason = "in-progress beta bucket: excluded from the .claude-plugin manifest until it graduates"
                elif bucket == "misc":
                    reason = "misc bucket: frozen/unmaintained and not promoted in the .claude-plugin manifest"
                else:
                    reason = "not listed in .claude-plugin/plugin.json"
                excluded.append({"name": name, "description": description,
                                 "repo_path": rel, "reason": reason})
                continue

            files = iter_skill_files(skill_dir)
            secret_hits = [(str(f), secret_scan_file(skill_dir / f)) for f in files]
            secret_hits = [(f, pat) for f, pat in secret_hits if pat]
            if secret_hits:
                excluded.append({"name": name, "description": description, "repo_path": rel,
                                 "reason": f"secret-like pattern in copied text: {secret_hits}"})
                continue

            dest = CUSTOM_SKILLS / name
            entry = {"name": name, "description": description,
                     "path": f"~/workspace/custom-skills/{name}",
                     "repo_path": rel, "files": len(files)}
            if dest.exists():
                src_fp = tree_fingerprint(skill_dir, files)
                dest_fp = tree_fingerprint(dest, files)
                extra = [str(p.relative_to(dest)) for p in sorted(dest.rglob("*"))
                         if p.is_file() and p.relative_to(dest) not in files
                         and not any(part in EXCLUDE_DIRS for part in p.relative_to(dest).parts)]
                if dest_fp == src_fp and not extra:
                    entry["already_present_identical"] = True
                    installed.append(entry)
                    print(f"present (identical): {name}")
                else:
                    existing_md = dest / "SKILL.md"
                    _, existing_desc = (parse_frontmatter(existing_md)
                                        if existing_md.is_file() else (None, ""))
                    skipped.append({
                        "name": name,
                        "reason": "custom-skills folder already exists with different contents; not overwritten",
                        "repo_path": rel,
                        "source_description": description,
                        "existing_description": existing_desc,
                        "existing_path": f"~/workspace/custom-skills/{name}",
                    })
                    print(f"collision, skipped: {name}")
                continue

            dest.mkdir(parents=True)
            for rel_file in files:
                target = dest / rel_file
                target.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(skill_dir / rel_file, target)
            installed.append(entry)
            print(f"installed: {name} ({len(files)} files)")

        missing = plugin_set - set(all_skills)
        if missing:
            raise SystemExit(f"plugin manifest lists skills missing from repo: {sorted(missing)}")

    manifest = {
        "source": SOURCE,
        "license": "MIT (Copyright (c) 2026 Matt Pocock)",
        "plugin": {"name": plugin.get("name"), "version": plugin.get("version"),
                   "manifest": ".claude-plugin/plugin.json"},
        "fetched": FETCHED,
        "generated": "scripts/pull-mattpocock-skills.py",
        "total": len(all_skills),
        "plugin_total": len(plugin_paths),
        "installed": sorted(installed, key=lambda e: e["name"]),
        "skipped_collisions": sorted(skipped, key=lambda e: e["name"]),
        "excluded": sorted(excluded, key=lambda e: e["name"]),
    }
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(json.dumps(manifest, indent=1) + "\n", encoding="utf-8")
    print(f"repo skills {len(all_skills)}, plugin skills {len(plugin_paths)}, "
          f"installed {len(installed)}, collisions {len(skipped)}, excluded {len(excluded)}")
    print(f"manifest -> {MANIFEST}")


if __name__ == "__main__":
    sys.exit(main())
