#!/usr/bin/env python3
"""Index React Bits components into ~/workspace/skillInfor/Components/React-Bits/.

LICENSE GATE (verified 2026-12-12 against
https://raw.githubusercontent.com/DavidHDev/react-bits/main/LICENSE.md):
React Bits is "MIT + Commons Clause License Condition v1.0",
Copyright (c) 2026 David Haz. The Commons Clause restriction states:

    "You may use this Software, including for any commercial purpose, so
    long as you do not sell, sublicense, or redistribute the components
    themselves-whether alone, in a bundle, or as a ported version."

The same restriction explicitly covers the sound library. Copying component
source into this (public) Skill-Info repo would be redistribution of the
components themselves in a bundle, which the license forbids. Therefore this
script is METADATA-ONLY by design:

  * It fetches only the registry index (https://reactbits.dev/r/registry.json),
    the catalogue (https://reactbits.dev/llms.txt, for upstream categories),
    and LICENSE.md. It never fetches per-item registry JSONs, because those
    embed the component source.
  * It writes per-component README.md + metadata.json (description,
    dependencies, variants, canonical-variant choice, file paths, install
    command as text, source URL) plus a category index and the upstream
    license text. No component source is written, ever.
  * To actually use a component, install it from the upstream registry into
    your own application (allowed: use "as part of an application, website,
    or product"), e.g. with the shadcn registry config
    "@react-bits": "https://reactbits.dev/r/{name}.json".

Safety: fetched data is never executed; no npx/npm/shadcn command is run.
Fetched text is secret-scanned before writing; hits are reported (values
never printed) and abort the run.

Layout written:
  Components/React-Bits/<Category>/<slug>/README.md
  Components/React-Bits/<Category>/<slug>/metadata.json
  Components/React-Bits/README.md            index per category + setup
  Components/React-Bits/LICENSE-React-Bits.md upstream license text
  docs/components-react-bits.json            machine-readable inventory

Categories come from llms.txt sections (Text Animations, Animations,
Components, Micro, Backgrounds). Registry items absent from llms.txt:
Sound* items -> Sounds (upstream sound library); the two uncatalogued
components are mapped in FALLBACK_CATEGORIES below and flagged in metadata
as inferred. Canonical variant preference: TS-TW > TS-CSS > JS-TW > JS-CSS
(sound items ship JS/TS only: TS > JS).

Usage: python3 scripts/pull-react-bits.py [--dry-run]
"""
import datetime
import json
import os
import re
import shutil
import sys
import urllib.request

HOME = os.path.expanduser("~")
OUT = os.path.join(HOME, "workspace", "skillInfor")
COMPONENTS = os.path.join(OUT, "Components", "React-Bits")
DOCS_JSON = os.path.join(OUT, "docs", "components-react-bits.json")

REGISTRY_URL = "https://reactbits.dev/r/registry.json"
LLMS_URL = "https://reactbits.dev/llms.txt"
LICENSE_URL = "https://raw.githubusercontent.com/DavidHDev/react-bits/main/LICENSE.md"
LICENSE_NAME = "MIT + Commons Clause License Condition v1.0"
USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
)

# llms.txt section title -> folder name
CATEGORY_FOLDERS = {
    "Text Animations": "Text-Animations",
    "Animations": "Animations",
    "Components": "Components",
    "Micro": "Micro",
    "Backgrounds": "Backgrounds",
    "Sounds": "Sounds",
}
CATEGORY_ORDER = ["Text-Animations", "Animations", "Components", "Micro",
                  "Backgrounds", "Sounds"]

# Registry titles not yet in llms.txt (checked 2026-12-12). Inferred from
# their registry descriptions; flagged as inferred in metadata.
FALLBACK_CATEGORIES = {
    "EvilEye": "Backgrounds",      # procedural shader background
    "FlyingButton": "Micro",       # button micro-interaction
}

VARIANT_PREFERENCE = ["TS-TW", "TS-CSS", "JS-TW", "JS-CSS", "TS", "JS"]

SECRET_PATTERNS = [
    re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"),
    re.compile(r"\bgh[pousr]_[A-Za-z0-9]{20,}\b"),
    re.compile(r"\bgithub_pat_[A-Za-z0-9_]{20,}\b"),
    re.compile(r"\bsk-[A-Za-z0-9]{20,}\b"),
    re.compile(r"\bAKIA[0-9A-Z]{16}\b"),
    re.compile(r"(?i)\b(api[_-]?key|secret|password|passwd|token)\s*[:=]\s*['\"][^'\"]{8,}['\"]"),
]


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return resp.read().decode("utf-8", errors="replace")


def secret_scan(label, text):
    hits = [p.pattern for p in SECRET_PATTERNS if p.search(text)]
    if hits:
        print(f"SECRET SCAN HIT in {label}: {len(hits)} pattern(s) matched; aborting.",
              file=sys.stderr)
        sys.exit(1)
    return 0


def kebab(title):
    s = re.sub(r"(?<=[a-z0-9])(?=[A-Z])", "-", title)
    s = re.sub(r"(?<=[A-Z])(?=[A-Z][a-z])", "-", s)
    return s.lower()


def parse_llms(text):
    """Return {CLI title: (category folder, docs url, slug)} from llms.txt."""
    mapping = {}
    section = None
    for line in text.splitlines():
        m = re.match(r"^## (.+)$", line)
        if m:
            section = m.group(1).strip()
            continue
        if section not in CATEGORY_FOLDERS:
            continue
        m = re.match(r"^- \[[^\]]+\]\((https?://[^)]+)\):.*CLI: `([^`]+)`", line)
        if m:
            url, title = m.group(1), m.group(2)
            slug = url.rstrip("/").rsplit("/", 1)[-1]
            mapping[title] = (CATEGORY_FOLDERS[section], url, slug)
    return mapping


def variant_of(item_name, title):
    suffix = item_name[len(title):].lstrip("-")
    return suffix or item_name


def main():
    dry_run = "--dry-run" in sys.argv
    fetched = datetime.date.today().isoformat()

    license_text = fetch(LICENSE_URL)
    secret_scan("LICENSE.md", license_text)
    if "Commons Clause" not in license_text or "redistribute the components" not in license_text:
        print("License text changed upstream; re-review before indexing. Aborting.",
              file=sys.stderr)
        sys.exit(1)

    registry_raw = fetch(REGISTRY_URL)
    secret_scan("registry.json", registry_raw)
    registry = json.loads(registry_raw)
    items = registry["items"]

    llms_raw = fetch(LLMS_URL)
    secret_scan("llms.txt", llms_raw)
    catalogue = parse_llms(llms_raw)

    # Group variants by distinct component title.
    groups = {}
    for item in items:
        groups.setdefault(item["title"], []).append(item)

    components = []
    inferred = []
    for title in sorted(groups):
        variants = {}
        for item in groups[title]:
            variants[variant_of(item["name"], title)] = item
        chosen_variant = next(v for v in VARIANT_PREFERENCE if v in variants)
        chosen = variants[chosen_variant]

        if title in catalogue:
            category, docs_url, slug = catalogue[title]
            category_source = "upstream llms.txt"
        elif title.startswith("Sound"):
            category, docs_url, slug = "Sounds", None, kebab(title)
            category_source = "upstream sound library (registry Sound* items)"
        elif title in FALLBACK_CATEGORIES:
            category, docs_url, slug = FALLBACK_CATEGORIES[title], None, kebab(title)
            category_source = "inferred (not yet in upstream llms.txt)"
            inferred.append(title)
        else:
            category, docs_url, slug = "Components", None, kebab(title)
            category_source = "fallback (uncatalogued upstream)"
            inferred.append(title)

        components.append({
            "slug": slug,
            "name": title,
            "category": category,
            "categorySource": category_source,
            "path": f"Components/React-Bits/{category}/{slug}",
            "description": chosen.get("description", ""),
            "dependencies": chosen.get("dependencies", []),
            "registryDependencies": chosen.get("registryDependencies", []),
            "variants": sorted(variants, key=VARIANT_PREFERENCE.index),
            "chosenVariant": chosen_variant,
            "registryName": chosen["name"],
            "files": [f.get("path", "") for f in chosen.get("files", [])],
            "docsUrl": docs_url,
            "sourceUrl": f"https://reactbits.dev/r/{chosen['name']}.json",
        })

    categories = {}
    for c in components:
        categories[c["category"]] = categories.get(c["category"], 0) + 1
    categories = {k: categories[k] for k in CATEGORY_ORDER if k in categories}

    print(f"registry items: {len(items)}  distinct components: {len(components)}")
    print(f"categories: {categories}")
    if inferred:
        print(f"inferred-category components: {inferred}")
    if dry_run:
        print("dry run: nothing written")
        return

    # Idempotent: clean only our own tree.
    if os.path.isdir(COMPONENTS):
        shutil.rmtree(COMPONENTS)
    os.makedirs(COMPONENTS)

    with open(os.path.join(COMPONENTS, "LICENSE-React-Bits.md"), "w") as f:
        f.write("# React Bits license\n\n")
        f.write(f"Source: {LICENSE_URL} (fetched {fetched}). "
                "Component source is NOT redistributed in this repository; "
                "see README.md in this folder for why.\n\n---\n\n")
        f.write(license_text if license_text.endswith("\n") else license_text + "\n")

    for c in components:
        folder = os.path.join(COMPONENTS, c["category"], c["slug"])
        os.makedirs(folder)
        metadata = {
            "slug": c["slug"],
            "name": c["name"],
            "category": c["category"],
            "categorySource": c["categorySource"],
            "description": c["description"],
            "dependencies": c["dependencies"],
            "registryDependencies": c["registryDependencies"],
            "variants": c["variants"],
            "chosenVariant": c["chosenVariant"],
            "registryName": c["registryName"],
            "files": c["files"],
            "source": c["sourceUrl"],
            "docs": c["docsUrl"],
            "license": LICENSE_NAME + " (Copyright (c) 2026 David Haz); "
                       "source not redistributed here — install from upstream",
            "fetched": fetched,
        }
        with open(os.path.join(folder, "metadata.json"), "w") as f:
            json.dump(metadata, f, indent=2)
            f.write("\n")

        deps = ", ".join(f"`{d}`" for d in c["dependencies"]) or "none"
        reg_deps = ", ".join(f"`{d}`" for d in c["registryDependencies"]) or "none"
        files = "\n".join(f"- `{p}`" for p in c["files"]) or "- (none listed)"
        docs_line = f"- Docs / live demo / props: {c['docsUrl']}\n" if c["docsUrl"] else ""
        readme = f"""# {c['name']} (React Bits)

{c['description']}

- Category: {c['category']} ({c['categorySource']})
- Variants available: {', '.join(c['variants'])}
- Canonical variant indexed here: {c['chosenVariant']} (`{c['registryName']}`)
- npm dependencies: {deps}
- Registry dependencies: {reg_deps}
{docs_line}- Registry item (source, upstream): {c['sourceUrl']}

Files in the canonical variant (paths only — source is not copied here):

{files}

## Install (into your own app)

Add the registry to your `components.json`:

```json
{{
  "registries": {{
    "@react-bits": "https://reactbits.dev/r/{{name}}.json"
  }}
}}
```

Then:

```bash
npx shadcn@latest add @react-bits/{c['registryName']}
```

## License

React Bits is {LICENSE_NAME}, Copyright (c) 2026 David Haz. You may use the
component as part of an application, website, or product, including
commercially, but you may not sell, sublicense, or redistribute the
components themselves — alone, in a bundle, or as a ported version. That is
why this folder contains metadata only, not source. Full text:
`../../LICENSE-React-Bits.md` and https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
"""
        secret_scan(f"{c['slug']} README", readme)
        with open(os.path.join(folder, "README.md"), "w") as f:
            f.write(readme)

    # Index README.
    lines = [
        "# React Bits — component index (metadata only)",
        "",
        f"{len(components)} distinct components indexed from "
        f"https://reactbits.dev/r/registry.json ({len(items)} registry items "
        f"including variants), fetched {fetched}.",
        "",
        "## Why there is no source code here",
        "",
        "React Bits is **MIT + Commons Clause License Condition v1.0** "
        "(Copyright (c) 2026 David Haz). The Commons Clause restriction: "
        "\"You may use this Software, including for any commercial purpose, "
        "so long as you do not sell, sublicense, or redistribute the "
        "components themselves-whether alone, in a bundle, or as a ported "
        "version.\" The same restriction covers the sound library. Copying "
        "the source into this public repository would be exactly that "
        "redistribution, so this tree is an index: description, "
        "dependencies, variants, and the install command for every "
        "component. Install components from upstream into your own app "
        "(explicitly allowed use). Full license: `LICENSE-React-Bits.md`. "
        "A private local-only source mirror (all 424 components, TS-TW/TS "
        "variants) lives outside this repo at `~/workspace/React-Bits-Local/` "
        "and refreshes with its `pull-local.py` — never publish it.",
        "",
        "## Setup",
        "",
        "Add the registry to your `components.json`:",
        "",
        "```json",
        "{",
        '  "registries": {',
        '    "@react-bits": "https://reactbits.dev/r/{name}.json"',
        "  }",
        "}",
        "```",
        "",
        "Then e.g. `npx shadcn@latest add @react-bits/SplitText-TS-TW`. "
        "Variants: JS/TS x CSS/Tailwind (`-JS-CSS`, `-JS-TW`, `-TS-CSS`, "
        "`-TS-TW`); sound items ship JS/TS only. Each component folder "
        "records all variants and the canonical one indexed "
        "(TS-TW preferred, then TS-CSS, JS-TW, JS-CSS).",
        "",
        "Categories follow upstream https://reactbits.dev/llms.txt "
        "(Text Animations, Animations, Components, Micro, Backgrounds), "
        "plus Sounds for the registry's Sound* items.",
        "",
    ]
    for category in CATEGORY_ORDER:
        members = [c for c in components if c["category"] == category]
        if not members:
            continue
        lines.append(f"## {category} ({len(members)})")
        lines.append("")
        for c in sorted(members, key=lambda x: x["name"]):
            desc = c["description"].replace("|", "\\|")
            lines.append(f"- [{c['name']}]({category}/{c['slug']}/README.md) "
                         f"— {desc} (`{c['registryName']}`)")
        lines.append("")
    index = "\n".join(lines)
    secret_scan("index README", index)
    with open(os.path.join(COMPONENTS, "README.md"), "w") as f:
        f.write(index)

    manifest = {
        "library": "React Bits",
        "source": "https://reactbits.dev",
        "license": LICENSE_NAME + " (Copyright (c) 2026 David Haz) — "
                   "redistribution of the components themselves forbidden; "
                   "metadata/index only, no source copied",
        "fetched": fetched,
        "total": len(components),
        "registryItems": len(items),
        "categories": categories,
        "components": [
            {
                "slug": c["slug"],
                "name": c["name"],
                "category": c["category"],
                "path": c["path"],
                "description": c["description"],
                "dependencies": c["dependencies"],
                "variants": c["variants"],
                "chosenVariant": c["chosenVariant"],
                "registryName": c["registryName"],
                "sourceUrl": c["sourceUrl"],
            }
            for c in components
        ],
    }
    os.makedirs(os.path.dirname(DOCS_JSON), exist_ok=True)
    with open(DOCS_JSON, "w") as f:
        json.dump(manifest, f, indent=2)
        f.write("\n")

    print(f"wrote {COMPONENTS} and {DOCS_JSON}")


if __name__ == "__main__":
    main()
