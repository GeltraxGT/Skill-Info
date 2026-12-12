#!/usr/bin/env python3
"""Pull EasyUI + PinUI components as data into Components/EasyUI/ + Components/PinUI/.

Data only: HTTP GETs of registry JSON, llms.txt, terms page, and the EasyUI
GitHub tarball (read in memory, never extracted to disk or executed).
Nothing fetched is executed; no npx/npm/install commands are run.

Sources
  EasyUI: https://easyui.site/registry.json (142 items, no inline content;
          file paths point into github.com/Surajmaurya1/easyui, fetched as a
          codeload tarball). Categories/props/usage come from each component's
          upstream `*.meta.ts`. License: MIT (repo LICENSE, verified at pull).
  PinUI:  https://www.pinui.xyz/r/registry.json (35 items, inline file
          content). Categories from the upstream sidebar on pinui.xyz.
          License: MIT per https://pinui.xyz/terms (verified at pull; the
          GitHub repo ships no LICENSE file, so the standard MIT text is
          reproduced with the terms quote in LICENSE-PinUI.md).
          PinUI "Blocx" blocks (11) are not in registry.json but have their
          own registry endpoints at /r/blocx/<slug>.json and are included
          under Blocks/.

Layout (per library):
  Components/<Lib>/<Category>/<slug>/  exact source file(s) + README.md + metadata.json
  Components/<Lib>/README.md           index
  Components/<Lib>/LICENSE-<Lib>.md
  docs/components-<lib>.json           manifest

Idempotent: rebuilds only Components/EasyUI/, Components/PinUI/ and the two
manifests. Re-run:  python3 scripts/pull-easyui-pinui.py
"""
import html
import io
import json
import re
import shutil
import sys
import tarfile
import time
from collections import Counter
from datetime import date
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent.parent
UA = ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0 Safari/537.36")
session = requests.Session()
session.headers["User-Agent"] = UA

# Strong secret patterns: a hit excludes that file's content from the library.
SECRET_PATTERNS = [
    ("private-key", re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----")),
    ("aws-access-key", re.compile(r"\bAKIA[0-9A-Z]{16}\b")),
    ("github-token", re.compile(r"\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36,}\b")),
    ("github-pat", re.compile(r"\bgithub_pat_[A-Za-z0-9_]{50,}\b")),
    ("openai-key", re.compile(r"\bsk-(?:proj-)?[A-Za-z0-9_-]{32,}\b")),
    ("slack-token", re.compile(r"\bxox[baprs]-[A-Za-z0-9-]{10,}\b")),
    ("stripe-key", re.compile(r"\b[sr]k_(?:live|test)_[A-Za-z0-9]{16,}\b")),
    ("google-api-key", re.compile(r"\bAIza[0-9A-Za-z_-]{35}\b")),
    ("jwt", re.compile(r"\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}\b")),
    # Spaceless value only: real secrets have no spaces; this avoids flagging
    # validation copy like errors.password = 'Password is required'.
    ("secret-assignment", re.compile(
        r"""(?i)\b(?:api[_-]?key|client[_-]?secret|access[_-]?token|auth[_-]?token|password|passwd|secret)\b\s*[:=]\s*['"]([^'"\s]{20,})['"]""")),
]
PLACEHOLDER = re.compile(r"(?i)demo|example|placeholder|your[-_ ]|xxx|changeme|sample|test|fake|dummy|lorem")


def get(url, tries=3, binary=False):
    for i in range(tries):
        try:
            r = session.get(url, timeout=60)
            if r.status_code == 200:
                return r.content if binary else r.text
            print(f"  ! {url} -> HTTP {r.status_code}", file=sys.stderr)
        except requests.RequestException as e:
            print(f"  ! {url} -> {e}", file=sys.stderr)
        time.sleep(1.5 * (i + 1))
    return None


def secret_scan(label, text):
    hits = []
    for name, pat in SECRET_PATTERNS:
        for m in pat.finditer(text):
            val = m.group(1) if m.groups() else m.group(0)
            if PLACEHOLDER.search(val):
                continue
            hits.append((name, f"{label}: {m.group(0)[:60]}..."))
    return hits


def md_escape(text):
    return (text or "").replace("|", "\\|").replace("\n", " ").strip()


# --------------------------------------------------------------------------
# Minimal TypeScript object-literal parser for EasyUI *.meta.ts files.
# Handles strings ('...', "...", `...` incl. escaped \${ and \` inside),
# numbers, booleans, null/undefined, arrays, nested objects, trailing commas.
# Template-literal interpolations are kept verbatim as written.
# --------------------------------------------------------------------------
class TSParseError(Exception):
    pass


def parse_ts_object(text):
    i = text.find("= {")
    if i < 0:
        i = text.find("={")
    if i < 0:
        raise TSParseError("no object literal found")
    pos = text.index("{", i)
    value, _ = _parse_value(text, pos)
    return value


def _skip(text, pos):
    while pos < len(text):
        if text[pos] in " \t\r\n":
            pos += 1
        elif text.startswith("//", pos):
            nl = text.find("\n", pos)
            pos = len(text) if nl < 0 else nl + 1
        elif text.startswith("/*", pos):
            end = text.find("*/", pos)
            pos = len(text) if end < 0 else end + 2
        else:
            break
    return pos


def _parse_value(text, pos):
    pos = _skip(text, pos)
    ch = text[pos]
    if ch == "{":
        return _parse_obj(text, pos)
    if ch == "[":
        return _parse_arr(text, pos)
    if ch in "'\"`":
        return _parse_str(text, pos)
    m = re.match(r"-?\d+(?:\.\d+)?", text[pos:])
    if m:
        raw = m.group(0)
        return (float(raw) if "." in raw else int(raw)), pos + len(raw)
    m = re.match(r"[A-Za-z_$][\w$]*", text[pos:])
    if m:
        word = m.group(0)
        return {"true": True, "false": False, "null": None,
                "undefined": None}.get(word, word), pos + len(word)
    raise TSParseError(f"unexpected {ch!r} at {pos}")


def _parse_obj(text, pos):
    obj, pos = {}, _skip(text, pos + 1)
    while text[pos] != "}":
        pos = _skip(text, pos)
        if text[pos] in "'\"":
            key, pos = _parse_str(text, pos)
        else:
            m = re.match(r"[A-Za-z_$][\w$]*", text[pos:])
            if not m:
                raise TSParseError(f"bad key at {pos}")
            key, pos = m.group(0), pos + len(m.group(0))
        pos = _skip(text, pos)
        if text[pos] != ":":
            raise TSParseError(f"expected ':' at {pos}")
        value, pos = _parse_value(text, pos + 1)
        obj[key] = value
        pos = _skip(text, pos)
        if text[pos] == ",":
            pos = _skip(text, pos + 1)
    return obj, pos + 1


def _parse_arr(text, pos):
    arr, pos = [], _skip(text, pos + 1)
    while text[pos] != "]":
        value, pos = _parse_value(text, pos)
        arr.append(value)
        pos = _skip(text, pos)
        if text[pos] == ",":
            pos = _skip(text, pos + 1)
    return arr, pos + 1


_ESCAPES = {"n": "\n", "t": "\t", "r": "\r", "b": "\b", "f": "\f",
            "v": "\v", "0": "\0", "\\": "\\", "'": "'", '"': '"',
            "`": "`", "$": "$", "/": "/"}


def _parse_str(text, pos):
    quote, pos, out = text[pos], pos + 1, []
    while pos < len(text):
        ch = text[pos]
        if ch == "\\" and pos + 1 < len(text):
            nxt = text[pos + 1]
            if nxt == "\n":
                pos += 2
                continue
            out.append(_ESCAPES.get(nxt, nxt))
            pos += 2
        elif ch == quote:
            return "".join(out), pos + 1
        elif quote == "`" and text.startswith("${", pos):
            # Keep interpolation verbatim, tracking brace depth.
            depth, start = 0, pos
            while pos < len(text):
                if text[pos] == "{":
                    depth += 1
                elif text[pos] == "}":
                    depth -= 1
                    if depth == 0:
                        pos += 1
                        break
                pos += 1
            out.append(text[start:pos])
        else:
            out.append(ch)
            pos += 1
    raise TSParseError("unterminated string")


# --------------------------------------------------------------------------
# EasyUI
# --------------------------------------------------------------------------
EU_BASE = "https://easyui.site"
EU_REPO = "Surajmaurya1/easyui"
# Upstream meta has no category for this one; inferred from the name.
EU_CATEGORY_FALLBACK = {"rainbow-button": "Buttons"}


def pull_easyui():
    out = ROOT / "Components" / "EasyUI"
    manifest_path = ROOT / "docs" / "components-easyui.json"
    registry = json.loads(get(f"{EU_BASE}/registry.json"))
    items = registry["items"]
    llms = get(f"{EU_BASE}/llms.txt") or ""
    llms_slugs = re.findall(r"\(https://easyui\.site/components/([a-z0-9-]+)\)", llms)
    print(f"EasyUI: registry {len(items)} items, llms.txt {len(llms_slugs)} components")
    assert {i["name"] for i in items} == set(llms_slugs), "registry/llms slug mismatch"

    tar_bytes = get(f"https://codeload.github.com/{EU_REPO}/tar.gz/refs/heads/main",
                    binary=True)
    assert tar_bytes, "EasyUI tarball download failed"
    repo_files = {}
    with tarfile.open(fileobj=io.BytesIO(tar_bytes), mode="r:gz") as tar:
        for member in tar.getmembers():
            if member.isfile() and member.size < 2_000_000:
                rel = member.name.split("/", 1)[1] if "/" in member.name else member.name
                repo_files[rel] = tar.extractfile(member).read().decode("utf-8", "replace")
    license_text = repo_files.get("LICENSE", "")
    assert "MIT License" in license_text and "Suraj Maurya" in license_text, \
        "EasyUI LICENSE is not the expected MIT text; refusing to copy source"
    print(f"EasyUI: tarball {len(repo_files)} text files, LICENSE = MIT (Suraj Maurya)")

    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    (out / "LICENSE-EasyUI.md").write_text(
        "# EasyUI license\n\n"
        "The components in this folder come from [EasyUI](https://easyui.site) "
        f"by Suraj Maurya, fetched as data from its public shadcn registry "
        f"({EU_BASE}/registry.json) and the GitHub repo "
        f"[github.com/{EU_REPO}](https://github.com/{EU_REPO}) (tarball of "
        "`main`). Keep this notice in copies.\n\n"
        f"License text source: https://raw.githubusercontent.com/{EU_REPO}/main/LICENSE\n\n"
        + license_text.strip() + "\n")

    components, failed, secret_hits = [], [], []
    examples = Counter()
    for item in sorted(items, key=lambda i: i["name"]):
        slug, title = item["name"], item.get("title") or item["name"]
        desc = item.get("description", "")
        deps = item.get("dependencies", [])
        main_path = item["files"][0]["path"]
        meta_path = re.sub(r"\.tsx$", ".meta.ts", main_path)
        meta = {}
        if meta_path in repo_files:
            try:
                meta = parse_ts_object(repo_files[meta_path])
            except TSParseError as e:
                print(f"  ! meta parse failed for {slug}: {e}", file=sys.stderr)
        category = meta.get("category") or EU_CATEGORY_FALLBACK.get(slug, "Motion")
        category_source = "upstream meta" if meta.get("category") else "inferred"

        folder = out / category / slug
        folder.mkdir(parents=True, exist_ok=True)
        file_rows, local_files = [], []
        for f in item["files"]:
            src_path, target = f["path"], f.get("target") or f["path"]
            local_name = Path(target).name
            content = repo_files.get(src_path)
            if content is None:
                failed.append({"slug": slug, "file": src_path,
                               "reason": "not present in GitHub tarball"})
                continue
            hits = secret_scan(f"EasyUI/{slug}/{local_name}", content)
            if hits:
                secret_hits += hits
                failed.append({"slug": slug, "file": src_path,
                               "reason": f"excluded by secret scan ({hits[0][0]})"})
                continue
            (folder / local_name).write_text(content)
            local_files.append(local_name)
            file_rows.append((local_name, src_path, target, f.get("type", "")))

        usage = (meta.get("usageCode") or "").strip()
        example_kind = "upstream" if usage else "composed"
        examples[example_kind] += 1
        if not usage:
            comp = re.sub(r"[^A-Za-z0-9]", "", title)
            usage = (f'import {{ {comp} }} from "@/components/ui/{slug}";\n\n'
                     f"<{comp} />")

        readme = [f"# {title}", "", desc, ""]
        if meta.get("tagline"):
            readme += [f"_{meta['tagline']}_", ""]
        readme += [
            f"- **Category:** {category}" + ("" if category_source == "upstream meta"
                                             else " (inferred; upstream meta has none)"),
            f"- **Source:** {EU_BASE}/components/{slug}",
            f"- **Registry:** {EU_BASE}/r/{slug}.json",
            f"- **GitHub:** https://github.com/{EU_REPO}/blob/main/{main_path}",
            "- **License:** MIT (see `../../LICENSE-EasyUI.md`)",
        ]
        if meta.get("createdAt"):
            readme.append(f"- **Added upstream:** {meta['createdAt']}")
        if meta.get("badges"):
            readme.append("- **Badges:** " + ", ".join(meta["badges"]))
        readme += [
            "", "## Install", "",
            "```bash",
            f"npx shadcn@latest add {EU_REPO}/{slug}",
            "```", "",
            "Or via the registry URL:", "",
            "```bash",
            f"npx shadcn@latest add {EU_BASE}/r/{slug}.json",
            "```", "",
            "## Files", "",
            "| Local file | Upstream path | Installs to | Type |",
            "|---|---|---|---|",
        ]
        for local_name, src_path, target, ftype in file_rows:
            readme.append(f"| `{local_name}` | `{src_path}` | `{target}` | {ftype} |")
        readme += ["", "## Dependencies", "",
                   "- npm: " + (", ".join(f"`{d}`" for d in deps) if deps else "none"),
                   "- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); "
                   "shared lib files the registry installs alongside are included above.", ""]
        if meta.get("features"):
            readme += ["## Features", ""] + [f"- {x}" for x in meta["features"]] + [""]
        if meta.get("props"):
            readme += ["## Props", "",
                       "| Prop | Type | Default | Description |",
                       "|---|---|---|---|"]
            for p in meta["props"]:
                readme.append(
                    f"| `{md_escape(p.get('name',''))}` | `{md_escape(p.get('type',''))}` "
                    f"| `{md_escape(str(p.get('default','')))}` | {md_escape(p.get('description',''))} |")
            readme.append("")
        if meta.get("accessibility"):
            readme += ["## Accessibility", ""] + \
                      [f"- {x}" for x in meta["accessibility"]] + [""]
        readme += ["## Example", "",
                   ("Upstream `usageCode` from the component's meta file:"
                    if example_kind == "upstream"
                    else "Composed minimal usage (no upstream example published):"),
                   "", "```tsx", usage, "```", ""]
        (folder / "README.md").write_text("\n".join(readme))

        metadata = {
            "slug": slug, "name": title, "category": category,
            "category_source": category_source, "type": "component",
            "description": desc, "dependencies": deps,
            "files": local_files,
            "upstream_files": [{"path": f["path"], "target": f.get("target"),
                                "type": f.get("type")} for f in item["files"]],
            "source": f"{EU_BASE}/components/{slug}",
            "registry": f"{EU_BASE}/r/{slug}.json",
            "github": f"https://github.com/{EU_REPO}/blob/main/{main_path}",
            "license": "MIT", "example": example_kind,
        }
        for key in ("tagline", "badges", "createdAt"):
            if meta.get(key):
                metadata[key] = meta[key]
        (folder / "metadata.json").write_text(json.dumps(metadata, indent=1) + "\n")

        components.append({
            "slug": slug, "name": title, "category": category,
            "type": "component",
            "path": f"Components/EasyUI/{category}/{slug}",
            "description": desc, "dependencies": deps,
        })

    categories = dict(sorted(Counter(c["category"] for c in components).items()))
    index = [
        "# EasyUI components", "",
        f"{len(components)} animated React components from [EasyUI]({EU_BASE}) "
        "by Suraj Maurya, pulled as data from its public shadcn registry and "
        f"GitHub repo. React + Tailwind CSS + Framer Motion (`framer-motion`), "
        "copy-paste ownership via the shadcn CLI.", "",
        "## Setup", "",
        "- React 18/19 + Tailwind CSS project with shadcn/ui set up, including "
        "the `@/lib/utils` `cn()` helper.",
        f"- Install any item with `npx shadcn@latest add {EU_REPO}/<slug>` "
        f"(or `npx shadcn@latest add {EU_BASE}/r/<slug>.json`).",
        "- Or copy the source file(s) from an item's folder here directly and "
        "add its listed dependencies yourself; shared lib files "
        "(`utils.ts`, `motion-tokens.ts`, …) are included in each folder.", "",
        "## Layout", "",
        "Components live under their upstream category (`<Category>/<slug>/`, "
        "from each component's `*.meta.ts`; one inferred, marked in its "
        "README). Each folder holds the exact registry source file(s), a "
        "README (description, props/features/accessibility where upstream "
        "publishes them, dependencies, install command, example) and "
        "`metadata.json`.", "",
        "## License", "",
        "MIT — see [LICENSE-EasyUI.md](LICENSE-EasyUI.md). "
        f"Source: {EU_BASE} · Registry: {EU_BASE}/registry.json · "
        f"GitHub: https://github.com/{EU_REPO} · Index: {EU_BASE}/llms.txt", "",
        f"## Components ({len(components)})", "",
    ]
    for cat in categories:
        rows = [c for c in components if c["category"] == cat]
        index += [f"### {cat} ({len(rows)})", "",
                  "| Item | Description | npm deps |", "|---|---|---|"]
        for c in rows:
            deps = ", ".join(c["dependencies"]) or "—"
            index.append(f"| [{c['name']}]({cat}/{c['slug']}/) | "
                         f"{md_escape(c['description'])} | {deps} |")
        index.append("")
    (out / "README.md").write_text("\n".join(index))

    manifest = {
        "library": "EasyUI", "source": EU_BASE, "license": "MIT",
        "fetched": date.today().isoformat(), "total": len(components),
        "categories": categories,
        "examples": {"upstream": examples["upstream"],
                     "composed": examples["composed"]},
        "failed": failed, "excluded": [], "components": components,
    }
    manifest_path.write_text(json.dumps(manifest, indent=1) + "\n")
    print(f"EasyUI: wrote {len(components)} components, categories={categories}, "
          f"failed={len(failed)}, secret_hits={len(secret_hits)}")
    for hit in secret_hits:
        print(f"  SECRET {hit}", file=sys.stderr)
    return manifest


# --------------------------------------------------------------------------
# PinUI (Pin UI)
# --------------------------------------------------------------------------
PIN_BASE = "https://pinui.xyz"
PIN_REGISTRY = "https://www.pinui.xyz/r/registry.json"
PIN_CATEGORIES = ["Inputs & controls", "Cards & widgets",
                  "Audio & media", "Lists & pickers"]
# Blocx section headings as published on https://pinui.xyz/blocx (2026-12-12).
PIN_BLOCX_CATEGORIES = {
    "storybook-hero": "Hero Sections", "partylabs-hero": "Hero Sections",
    "luna-hero": "Hero Sections", "orbit-hero": "Hero Sections",
    "odometer-pricing": "Pricing Sections", "smart-pricing": "Pricing Sections",
    "contact-form": "Contact Sections",
    "halo-sign-in": "Auth", "pixelkit-sign-in": "Auth",
    "caremetric-footer": "Footer Sections", "synais-footer": "Footer Sections",
}
MIT_TEXT = """MIT License

Copyright (c) 2026 Pin UI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
"""


def pin_sidebar_categories(title_to_slug):
    """Parse the upstream sidebar (category headings + titles) from a
    component page; return {slug: category}."""
    page = get(f"{PIN_BASE}/components/cloth-select") or ""
    text = re.sub(r"<script.*?</script>", "", page, flags=re.S)
    text = re.sub(r"<style.*?</style>", "", text, flags=re.S)
    text = html.unescape(re.sub(r"<[^>]+>", "\n", text))
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    mapping, current = {}, None
    for line in lines:
        if line in PIN_CATEGORIES:
            current = line
        elif current and line in title_to_slug \
                and title_to_slug[line] not in mapping:
            # First (sidebar) occurrence wins; the page's own title heading
            # repeats later under the last category.
            mapping[title_to_slug[line]] = current
        elif current and line.endswith("— Pin UI Component"):
            break
    return mapping


def write_pin_item(out, item, category, kind, secret_hits, failed):
    slug = item["name"]
    title = item.get("title") or slug
    desc = item.get("description", "")
    deps = item.get("dependencies", [])
    if kind == "block":
        folder = out / "Blocks" / category / slug
        source_url = f"{PIN_BASE}/blocx/{slug}"
        registry_url = f"https://www.pinui.xyz/r/blocx/{slug}.json"
        license_rel = "../../../LICENSE-PinUI.md"
        rel_prefix = f"Blocks/{category}/{slug}"
    else:
        folder = out / category / slug
        source_url = f"{PIN_BASE}/components/{slug}"
        registry_url = f"https://www.pinui.xyz/r/{slug}.json"
        license_rel = "../../LICENSE-PinUI.md"
        rel_prefix = f"{category}/{slug}"
    folder.mkdir(parents=True, exist_ok=True)

    file_rows, local_files = [], []
    for f in item.get("files", []):
        local_name = Path(f.get("target") or f["path"]).name
        content = f.get("content")
        if content is None:
            failed.append({"slug": slug, "file": f["path"],
                           "reason": "registry entry has no inline content"})
            continue
        hits = secret_scan(f"PinUI/{slug}/{local_name}", content)
        if hits:
            secret_hits += hits
            failed.append({"slug": slug, "file": f["path"],
                           "reason": f"excluded by secret scan ({hits[0][0]})"})
            continue
        (folder / local_name).write_text(content)
        local_files.append(local_name)
        file_rows.append((local_name, f["path"], f.get("target") or f["path"]))

    # Composed example: no upstream usage code is published in the registry.
    main = next((f for f in item.get("files", [])
                 if f["path"].endswith(".tsx")), None)
    comp = Path(main["path"]).stem if main else slug
    import_dir = "blocx" if kind == "block" else "pinui"
    usage = (f'import {{ {comp} }} from "@/components/{import_dir}/{comp}";\n\n'
             f"export default function {comp}Demo() {{\n"
             f"  return <{comp} />;\n}}")

    readme = [
        f"# {title}", "", desc, "",
        f"- **Type:** {kind}",
        f"- **Category:** {category}",
        f"- **Source:** {source_url}",
        f"- **Registry:** {registry_url}",
        f"- **License:** MIT (see `{license_rel}`)",
        "", "## Install", "",
        "```bash",
        f"npx shadcn@latest add {registry_url}",
        "```", "",
        "## Files", "",
        "| Local file | Registry path | Installs to |",
        "|---|---|---|",
    ]
    for local_name, src_path, target in file_rows:
        readme.append(f"| `{local_name}` | `{src_path}` | `{target}` |")
    readme += [
        "", "## Dependencies", "",
        "- npm: " + (", ".join(f"`{d}`" for d in deps) if deps else "none"),
        "- React / Next.js project; each component ships its own CSS file "
        "(imported by the component) and is self-contained — no shadcn/ui "
        "primitives or `cn()` helper required unless listed above.", "",
        "## Example", "",
        "Composed minimal usage (upstream publishes no usage snippet in the "
        "registry; see the source page for the live demo and any props):",
        "", "```tsx", usage, "```", "",
    ]
    (folder / "README.md").write_text("\n".join(readme))
    metadata = {
        "slug": slug, "name": title, "category": category, "type": kind,
        "description": desc, "dependencies": deps, "files": local_files,
        "upstream_files": [{"path": f["path"], "target": f.get("target"),
                            "type": f.get("type")} for f in item.get("files", [])],
        "source": source_url, "registry": registry_url,
        "license": "MIT", "example": "composed",
    }
    (folder / "metadata.json").write_text(json.dumps(metadata, indent=1) + "\n")
    return {
        "slug": slug, "name": title, "category": category, "type": kind,
        "path": f"Components/PinUI/{rel_prefix}",
        "description": desc, "dependencies": deps,
    }


def pull_pinui():
    out = ROOT / "Components" / "PinUI"
    manifest_path = ROOT / "docs" / "components-pinui.json"
    registry = json.loads(get(PIN_REGISTRY))
    items = registry["items"]
    print(f"PinUI: registry {len(items)} items")

    terms_page = get(f"{PIN_BASE}/terms") or ""
    terms_text = html.unescape(re.sub(r"<[^>]+>", " ", terms_page))
    terms_text = re.sub(r"\s+", " ", terms_text)
    assert "offered under the MIT licence" in terms_text, \
        "PinUI terms no longer state MIT; refusing to copy source"
    print("PinUI: terms state MIT licence for every published component")

    title_to_slug = {i.get("title"): i["name"] for i in items}
    categories_by_slug = pin_sidebar_categories(title_to_slug)
    print(f"PinUI: sidebar categories for {len(categories_by_slug)}/{len(items)}")
    assert len(categories_by_slug) == len(items), "sidebar category parse incomplete"

    blocx_page = get(f"{PIN_BASE}/blocx") or ""
    blocx_slugs = sorted(set(re.findall(r'href="/blocx/([a-z0-9-]+)"', blocx_page)))
    print(f"PinUI: blocx index {len(blocx_slugs)} blocks")
    blocx_items = []
    for slug in blocx_slugs:
        raw = get(f"https://www.pinui.xyz/r/blocx/{slug}.json")
        assert raw, f"blocx registry fetch failed for {slug}"
        blocx_items.append(json.loads(raw))

    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    (out / "LICENSE-PinUI.md").write_text(
        "# Pin UI license\n\n"
        "The components and blocks in this folder come from "
        "[Pin UI](https://pinui.xyz) (site author: Rachit Thakur), fetched "
        "as data from its public shadcn registry "
        "(https://www.pinui.xyz/r/registry.json and "
        "https://www.pinui.xyz/r/blocx/<slug>.json). Keep this notice in "
        "copies.\n\n"
        "Pin UI publishes no LICENSE file in its GitHub repo "
        "(github.com/shadcn-labs/Pin-UI); the licence is stated in its "
        "[Terms of Service](https://pinui.xyz/terms) (last updated "
        "22 September 2026), quoted verbatim:\n\n"
        "> Every component published on this site is offered under the MIT "
        "licence. In plain terms: copy them, change them, ship them in work "
        "you sell, and you owe nothing and need not ask. Keep a copy of the "
        "licence notice with the code if you redistribute the components "
        "themselves.\n>\n"
        "> What is not covered by that is the Pin UI name and mark, and any "
        "photograph or recording used to demonstrate a component. Those "
        "stay with their owners.\n\n"
        "The standard MIT text follows (copyright line from the site footer, "
        "\"Pin UI © 2026\"). Demo brand marks inside block assets remain "
        "their owners'.\n\n" + MIT_TEXT)

    components, failed, secret_hits = [], [], []
    for item in sorted(items, key=lambda i: i["name"]):
        components.append(write_pin_item(
            out, item, categories_by_slug[item["name"]], "component",
            secret_hits, failed))
    blocks = []
    for item in sorted(blocx_items, key=lambda i: i["name"]):
        category = PIN_BLOCX_CATEGORIES.get(item["name"], "Blocks")
        blocks.append(write_pin_item(out, item, category, "block",
                                     secret_hits, failed))
    all_items = components + blocks
    categories = dict(sorted(Counter(
        (c["category"] if c["type"] == "component"
         else f"Blocks/{c['category']}") for c in all_items).items()))

    index = [
        "# Pin UI components & blocks", "",
        f"{len(components)} components + {len(blocks)} Blocx blocks from "
        "[Pin UI](https://pinui.xyz), pulled as data from its public shadcn "
        "registry. Heavily animated, self-contained React components — most "
        "use Motion (`motion`), each ships its own CSS, no shadcn/ui "
        "primitives required.", "",
        "## Setup", "",
        "- React / Next.js project with Tailwind CSS available for page "
        "layout; components carry their own stylesheets.",
        "- Install any item with the shadcn CLI, e.g. "
        "`npx shadcn@latest add https://www.pinui.xyz/r/cloth-select.json` "
        "(blocks: `https://www.pinui.xyz/r/blocx/<slug>.json`).",
        "- Or copy the source file(s) from an item's folder here directly "
        "and add its listed dependencies yourself.", "",
        "## Layout", "",
        "Components live under their upstream sidebar category "
        "(`<Category>/<slug>/`); Blocx blocks under "
        "`Blocks/<Category>/<slug>/` using the section headings from "
        "pinui.xyz/blocx. Each folder holds the exact registry source "
        "file(s), a README (description, dependencies, install command, "
        "composed example) and `metadata.json`.", "",
        "## License", "",
        "MIT per Pin UI's Terms of Service — see "
        "[LICENSE-PinUI.md](LICENSE-PinUI.md) (the Pin UI name/mark and "
        "demo photographs/recordings are not covered). "
        f"Source: {PIN_BASE} · Registry: {PIN_REGISTRY} · "
        "Blocks registry: https://www.pinui.xyz/r/blocx/<slug>.json · "
        "GitHub: https://github.com/shadcn-labs/Pin-UI", "",
        f"## Components ({len(components)})", "",
    ]
    for cat in PIN_CATEGORIES:
        rows = [c for c in components if c["category"] == cat]
        if not rows:
            continue
        index += [f"### {cat} ({len(rows)})", "",
                  "| Item | Description | npm deps |", "|---|---|---|"]
        for c in sorted(rows, key=lambda c: c["name"]):
            deps = ", ".join(c["dependencies"]) or "—"
            index.append(f"| [{c['name']}]({cat}/{c['slug']}/) | "
                         f"{md_escape(c['description'])} | {deps} |")
        index.append("")
    index += [f"## Blocx blocks ({len(blocks)})", ""]
    for cat in sorted({b["category"] for b in blocks}):
        rows = [b for b in blocks if b["category"] == cat]
        index += [f"### {cat} ({len(rows)})", "",
                  "| Item | Description | npm deps |", "|---|---|---|"]
        for c in sorted(rows, key=lambda c: c["name"]):
            deps = ", ".join(c["dependencies"]) or "—"
            index.append(f"| [{c['name']}](Blocks/{cat}/{c['slug']}/) | "
                         f"{md_escape(c['description'])} | {deps} |")
        index.append("")
    (out / "README.md").write_text("\n".join(index))

    manifest = {
        "library": "PinUI", "source": PIN_BASE, "license": "MIT",
        "fetched": date.today().isoformat(), "total": len(all_items),
        "counts": {"components": len(components), "blocks": len(blocks)},
        "categories": categories,
        "examples": {"upstream": 0, "composed": len(all_items)},
        "failed": failed, "excluded": [], "components": all_items,
    }
    manifest_path.write_text(json.dumps(manifest, indent=1) + "\n")
    print(f"PinUI: wrote {len(components)} components + {len(blocks)} blocks, "
          f"categories={categories}, failed={len(failed)}, "
          f"secret_hits={len(secret_hits)}")
    for hit in secret_hits:
        print(f"  SECRET {hit}", file=sys.stderr)
    return manifest


if __name__ == "__main__":
    pull_easyui()
    pull_pinui()
    print("Done.")
