#!/usr/bin/env python3
"""Pull Velora UI (Colorlib) components + blocks as data into Components/Velora/.

Data only: HTTP GET of llms.txt / llms-full.txt, each item's shadcn registry
JSON (https://velora.colorlib.com/r/<slug>.json), and the MIT LICENSE from the
project's GitHub repo. Nothing fetched is executed; no install commands run.

Layout:
  Components/Velora/<Category>/<slug>/          components (category from llms-full.txt)
  Components/Velora/Blocks/<Category>/<slug>/   blocks (category from llms.txt headings)
  Components/Velora/README.md, LICENSE-Velora.md
  docs/components-velora.json                   manifest

Idempotent: rebuilds Components/Velora/ from scratch each run (and only that
folder) plus the manifest. Re-run:  python3 scripts/pull-velora.py
"""
import json
import re
import shutil
import sys
import time
from datetime import date
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "Components" / "Velora"
MANIFEST = ROOT / "docs" / "components-velora.json"
BASE = "https://velora.colorlib.com"
LICENSE_URL = "https://raw.githubusercontent.com/ColorlibHQ/velora-ui/main/LICENSE"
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
    ("secret-assignment", re.compile(
        r"""(?i)\b(?:api[_-]?key|client[_-]?secret|access[_-]?token|auth[_-]?token|password|passwd|secret)\b\s*[:=]\s*['"]([^'"]{20,})['"]""")),
]
PLACEHOLDER = re.compile(r"(?i)demo|example|placeholder|your[-_ ]|xxx|changeme|sample|test|fake|dummy|lorem")


def get(url, tries=3):
    for i in range(tries):
        try:
            r = session.get(url, timeout=30)
            if r.status_code == 200:
                return r.text
            print(f"  ! {url} -> HTTP {r.status_code}", file=sys.stderr)
        except requests.RequestException as e:
            print(f"  ! {url} -> {e}", file=sys.stderr)
        time.sleep(1.5 * (i + 1))
    return None


def secret_scan(label, text):
    """Return list of (pattern, snippet) strong hits; placeholders ignored."""
    hits = []
    for name, pat in SECRET_PATTERNS:
        for m in pat.finditer(text):
            val = m.group(1) if m.groups() else m.group(0)
            if PLACEHOLDER.search(val):
                continue
            hits.append((name, f"{label}: {m.group(0)[:60]}..."))
    return hits


def parse_llms(text):
    """Components (flat list) + blocks (with category headings) from llms.txt."""
    items, section, block_cat = [], None, None
    line_re = re.compile(
        r"^- \[(.+?)\]\((https://velora\.colorlib\.com/[^)]+)\): (.+?) "
        r"Install: `npx shadcn@latest add https://velora\.colorlib\.com/r/([\w-]+)\.json`")
    for line in text.splitlines():
        if line.startswith("## "):
            section = line[3:].strip()
            block_cat = None
        elif line.startswith("### ") and section == "Blocks":
            block_cat = line[4:].strip()
        else:
            m = line_re.match(line)
            if not m or section not in ("Components", "Blocks"):
                continue
            name, url, desc, slug = m.groups()
            size = deps_note = None
            sm = re.search(r"\(([\d.]+ KB) gzipped, (.+?)\)$", desc)
            if sm:
                size, deps_note = sm.group(1), sm.group(2)
                desc = desc[:sm.start()].strip()
            items.append({
                "slug": slug, "name": name, "url": url, "description": desc,
                "type": "component" if section == "Components" else "block",
                "category": block_cat if section == "Blocks" else None,
                "gzip_size": size, "deps_note": deps_note,
            })
    return items


def parse_llms_full(text):
    """Per-item docs from llms-full.txt, keyed by slug."""
    docs = {}
    parts = re.split(r"^## (Components|Blocks)\s*$", text, flags=re.M)
    # parts: [pre, 'Components', body, 'Blocks', body]
    for i in range(1, len(parts), 2):
        for sec in re.split(r"^### ", parts[i + 1], flags=re.M)[1:]:
            slug_m = re.search(r"velora\.colorlib\.com/r/([\w-]+)\.json", sec)
            if not slug_m:
                continue
            d = {"slug": slug_m.group(1)}
            cat = re.search(r"^- Category: (.+)$", sec, flags=re.M)
            d["category"] = cat.group(1).strip() if cat else None
            for key in ("Docs", "Preview"):
                m = re.search(rf"^- {key}: (\S+)$", sec, flags=re.M)
                if m:
                    d["docs_url"] = m.group(1)
            acc = re.search(r"\*\*Accessibility\*\*\n(.*?)(?=\n\*\*Props\*\*|\Z)", sec, flags=re.S)
            d["accessibility"] = acc.group(1).strip() if acc else None
            props = re.search(r"\*\*Props\*\*\n(.*?)(?=\n\*\*Example\*\*|\Z)", sec, flags=re.S)
            d["props"] = props.group(1).strip() if props else None
            ex = re.search(r"\*\*Example\*\*\s*```tsx\n(.*?)```", sec, flags=re.S)
            d["example"] = ex.group(1).strip() if ex else None
            docs[d["slug"]] = d
    return docs


def rel_source_path(f):
    """Registry file -> path relative to the item folder (strip install prefix)."""
    p = f.get("target") or f.get("path") or "index.tsx"
    for prefix in ("components/velora/", "components/blocks/", "src/components/velora/",
                   "src/components/blocks/", "components/ui/", "src/"):
        if p.startswith(prefix):
            p = p[len(prefix):]
            break
    parts = [seg for seg in Path(p).parts if seg not in ("..", "/", "")]
    return Path(*parts) if parts else Path("index.tsx")


def export_names(source):
    names = re.findall(r"^export (?:default )?(?:function|const|class) (\w+)", source, flags=re.M)
    names += [n.split(" as ")[-1].strip()
              for grp in re.findall(r"^export \{([^}]+)\}", source, flags=re.M)
              for n in grp.split(",") if n.strip() and "type " not in n]
    return [n for n in dict.fromkeys(names) if n and n[0].isupper()]


def composed_example(item, source, import_path):
    names = export_names(source)
    main = names[0] if names else "".join(w.capitalize() for w in item["slug"].split("-"))
    return (f'import {{ {main} }} from "{import_path}";\n\n'
            f"export default function {main}Demo() {{\n"
            f"  return <{main} />;\n}}\n")


def item_readme(item, reg, doc, files, example, example_kind):
    slug, cat = item["slug"], item["category"]
    npm_deps = reg.get("dependencies") or []
    reg_deps = reg.get("registryDependencies") or []
    velora_deps = [re.search(r"/r/([\w-]+)\.json", d).group(1)
                   for d in reg_deps if "velora.colorlib.com/r/" in d]
    shadcn_deps = [d for d in reg_deps if "velora.colorlib.com/r/" not in d]
    lines = [
        f"# {item['name']}", "",
        item["description"], "",
        f"- **Type:** {item['type']}",
        f"- **Category:** {cat}",
    ]
    if item.get("gzip_size"):
        lines.append(f"- **Size:** {item['gzip_size']} gzipped (upstream figure)")
    lines += [
        f"- **Source:** {item.get('docs_url') or item['url']}",
        f"- **Registry:** {BASE}/r/{slug}.json",
        "- **License:** MIT (see `" +
        ("../../" if item["type"] == "component" else "../../../") +
        "LICENSE-Velora.md`)",
        "",
        "## Install", "",
        "```bash",
        f"npx shadcn@latest add {BASE}/r/{slug}.json",
        "```", "",
        "Or, with the `@velora` registry namespace configured in `components.json`:",
        "", "```bash", f"npx shadcn@latest add @velora/{slug}", "```", "",
        "## Files", "",
    ]
    lines += [f"- `{f}`" for f in files]
    lines += ["", "## Dependencies", ""]
    lines.append(f"- npm: {', '.join(f'`{d}`' for d in npm_deps) if npm_deps else 'none'}")
    if velora_deps:
        lines.append("- Velora components (installed alongside by the CLI; "
                     "also in this library): " +
                     ", ".join(f"`{d}`" for d in velora_deps))
    if shadcn_deps:
        lines.append("- shadcn/ui primitives / helpers: " +
                     ", ".join(f"`{d}`" for d in shadcn_deps))
    lines.append("- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).")
    if doc.get("props"):
        lines += ["", "## Props", "", doc["props"]]
    if doc.get("accessibility"):
        lines += ["", "## Accessibility", "", doc["accessibility"]]
    if reg.get("cssVars") or reg.get("css"):
        lines += ["", "## CSS the registry adds to your globals.css", "",
                  "```json",
                  json.dumps({k: reg[k] for k in ("cssVars", "css") if reg.get(k)}, indent=1),
                  "```"]
    lines += ["", "## Example", ""]
    if example_kind == "upstream":
        lines.append("Upstream example from Velora's `llms-full.txt`:")
    else:
        lines.append("Composed minimal usage (upstream publishes no example for "
                     "blocks; adjust copy/props as needed):")
    lines += ["", "```tsx", example.rstrip(), "```", ""]
    return "\n".join(lines)


def main():
    llms = get(f"{BASE}/llms.txt")
    full = get(f"{BASE}/llms-full.txt")
    license_text = get(LICENSE_URL)
    if not llms or not full:
        sys.exit("FATAL: could not fetch llms.txt / llms-full.txt")
    items = parse_llms(llms)
    docs = parse_llms_full(full)
    print(f"llms.txt: {sum(i['type']=='component' for i in items)} components, "
          f"{sum(i['type']=='block' for i in items)} blocks")

    # Clean only Components/Velora.
    if OUT.exists():
        assert OUT.name == "Velora" and OUT.parent.name == "Components"
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)

    manifest_items, categories, failed, excluded, secret_hits = [], {}, [], [], []
    example_counts = {"upstream": 0, "composed": 0}
    total_files = total_bytes = 0

    for item in items:
        slug = item["slug"]
        doc = docs.get(slug, {})
        if item["type"] == "component":
            item["category"] = doc.get("category") or "Uncategorised"
        item["docs_url"] = doc.get("docs_url") or item["url"]
        raw = get(f"{BASE}/r/{slug}.json")
        if raw is None:
            failed.append(slug)
            continue
        reg = json.loads(raw)
        if reg.get("description"):
            item["description"] = reg["description"]
        if reg.get("title"):
            item["name"] = reg["title"]

        cat_dir = (item["category"] if item["type"] == "component"
                   else f"Blocks/{item['category']}")
        folder = OUT / cat_dir / slug
        folder.mkdir(parents=True, exist_ok=True)

        written, main_source, import_path = [], "", None
        for f in reg.get("files") or []:
            content = f.get("content", "")
            hits = secret_scan(f"{slug}/{f.get('path')}", content)
            if hits:
                secret_hits += hits
                excluded.append(f"{slug}: {f.get('path')} (secret-pattern hit)")
                continue
            rel = rel_source_path(f)
            dest = folder / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_text(content, encoding="utf-8")
            written.append(str(rel))
            total_files += 1
            total_bytes += len(content.encode())
            if not main_source:
                main_source = content
                target = f.get("target") or ""
                import_path = "@/" + target.rsplit(".", 1)[0] if target else \
                    f"@/components/{'velora' if item['type']=='component' else 'blocks'}/{slug}"
        if not written:
            failed.append(f"{slug} (no files written)")
            shutil.rmtree(folder)
            continue

        if doc.get("example"):
            hits = secret_scan(f"{slug}/example", doc["example"])
            if hits:
                secret_hits += hits
                doc = {**doc, "example": None}
        if doc.get("example"):
            example, kind = doc["example"], "upstream"
        else:
            example, kind = composed_example(item, main_source, import_path), "composed"
        example_counts[kind] += 1

        (folder / "README.md").write_text(
            item_readme(item, reg, doc, written, example, kind), encoding="utf-8")
        metadata = {
            "slug": slug, "name": item["name"], "category": item["category"],
            "type": item["type"], "description": item["description"],
            "dependencies": reg.get("dependencies") or [],
            "registryDependencies": reg.get("registryDependencies") or [],
            "files": written,
            "source": item["docs_url"],
            "registry": f"{BASE}/r/{slug}.json",
            "license": "MIT",
            "example": kind,
        }
        if item.get("gzip_size"):
            metadata["gzip_size"] = item["gzip_size"]
        for k in ("cssVars", "css"):
            if reg.get(k):
                metadata[k] = reg[k]
        (folder / "metadata.json").write_text(
            json.dumps(metadata, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
        total_files += 2

        categories[cat_dir] = categories.get(cat_dir, 0) + 1
        manifest_items.append({
            "slug": slug, "name": item["name"], "category": item["category"],
            "type": item["type"], "path": f"Components/Velora/{cat_dir}/{slug}",
            "description": item["description"],
            "dependencies": reg.get("dependencies") or [],
        })
        print(f"  ok {item['type']:9s} {cat_dir}/{slug} ({len(written)} file(s), example: {kind})")

    # License file.
    if license_text and "MIT License" in license_text:
        lic_body, lic_src = license_text.strip(), LICENSE_URL
    else:
        lic_body = ("MIT License\n\nCopyright (c) 2026 Aigars Silkalns\n\n"
                    "(Full text: see source below; fetch failed at pull time.)")
        lic_src = LICENSE_URL + " (fetch failed; copyright line from prior verified fetch)"
    (OUT / "LICENSE-Velora.md").write_text(
        "# Velora UI license\n\n"
        "The components and blocks in this folder come from "
        "[Velora UI](https://velora.colorlib.com) by Colorlib, fetched as data "
        "from its public shadcn registry (`https://velora.colorlib.com/r/<slug>.json`) "
        "and `llms.txt` / `llms-full.txt`. Keep this notice in copies.\n\n"
        f"License text source: {lic_src} "
        "(the GitHub repo linked from the Velora homepage).\n\n"
        + lic_body + "\n", encoding="utf-8")

    # Top-level README with per-category index tables.
    n_comp = sum(i["type"] == "component" for i in manifest_items)
    n_block = sum(i["type"] == "block" for i in manifest_items)
    r = ["# Velora UI components & blocks", "",
         f"{n_comp} components + {n_block} blocks from [Velora UI]({BASE}) by Colorlib, "
         "pulled as data from its public shadcn registry. Animated React components "
         "and complete page sections for Tailwind CSS v4 + shadcn/ui; roughly half "
         "use Motion (`motion/react`), the rest are dependency-free or use only "
         "`lucide-react`. Every component respects `prefers-reduced-motion`.", "",
         "## Setup", "",
         "- React 19 / Next.js (or any React + Tailwind CSS v4 project) with shadcn/ui set up, "
         "including the `@/lib/utils` `cn()` helper. Components are primitive-agnostic "
         "(work with Base UI and Radix shadcn projects).",
         "- Install any item into your project with the shadcn CLI, e.g. "
         f"`npx shadcn@latest add {BASE}/r/marquee.json` "
         "(or `npx shadcn@latest add @velora/marquee` with the `@velora` namespace "
         "configured in `components.json`). Installing a block also installs every "
         "Velora component it uses.",
         "- Brand colours come from CSS variables (`--brand`, `--brand-from`, "
         "`--brand-via`, `--brand-to`) the CLI adds to `globals.css`; some items add "
         "keyframes/`@theme` entries too — each item's README and `metadata.json` "
         "record exactly what its registry entry adds.",
         "- Or copy the source file(s) from an item's folder here directly and add "
         "its listed dependencies yourself.", "",
         "## Layout", "",
         "Components live under their upstream category (`<Category>/<slug>/`); blocks "
         "under `Blocks/<Category>/<slug>/` using the block-section headings from "
         "upstream `llms.txt`. Each folder holds the exact registry source file(s), "
         "a README (description, props/accessibility where upstream publishes them, "
         "dependencies, install command, example) and `metadata.json`.", "",
         "Velora Pro's 114 application blocks are **not** included: their source is "
         "paid and not in the public registry (previews only).", "",
         "## License", "",
         "MIT — see [LICENSE-Velora.md](LICENSE-Velora.md). "
         f"Source: {BASE} · Registry: {BASE}/r/<slug>.json · "
         f"Index: {BASE}/llms.txt · Full docs: {BASE}/llms-full.txt", ""]
    for kind, title in (("component", "Components"), ("block", "Blocks")):
        r += [f"## {title} ({n_comp if kind=='component' else n_block})", ""]
        cats = []
        for i in manifest_items:
            if i["type"] == kind and i["category"] not in cats:
                cats.append(i["category"])
        for cat in cats:
            rows = [i for i in manifest_items if i["type"] == kind and i["category"] == cat]
            prefix = "" if kind == "component" else "Blocks/"
            r += [f"### {cat} ({len(rows)})", "",
                  "| Item | Description | npm deps |", "|---|---|---|"]
            for i in rows:
                deps = ", ".join(i["dependencies"]) or "—"
                from urllib.parse import quote
                link = quote(f"{prefix}{cat}/{i['slug']}/")
                r.append(f"| [{i['name']}]({link}) | "
                         f"{i['description'].replace('|', chr(92)+'|')} | {deps} |")
            r.append("")
    (OUT / "README.md").write_text("\n".join(r), encoding="utf-8")
    total_files += 2

    manifest = {
        "library": "Velora", "source": BASE, "license": "MIT",
        "fetched": date.today().isoformat(),
        "total": len(manifest_items),
        "counts": {"components": n_comp, "blocks": n_block},
        "categories": dict(sorted(categories.items())),
        "examples": example_counts,
        "failed": failed, "excluded": excluded,
        "components": manifest_items,
    }
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(json.dumps(manifest, indent=1, ensure_ascii=False) + "\n",
                        encoding="utf-8")

    print(f"\nDONE: {n_comp} components + {n_block} blocks = {len(manifest_items)} items, "
          f"{total_files} files, {total_bytes/1024:.0f} KB source")
    print("categories:", json.dumps(manifest["categories"]))
    print("examples:", example_counts, "| failed:", failed, "| excluded:", excluded)
    print("secret-scan hits:", secret_hits if secret_hits else "none")


if __name__ == "__main__":
    main()
