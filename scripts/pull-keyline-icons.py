#!/usr/bin/env python3
"""Pull @keyline-icons/react as data and extract every icon individually.

Downloads the npm registry tarball, extracts it in a temp dir, and parses the
bundled dist JS *as text* (regex over data literals only -- package code is
never executed, nothing is npm-installed). Each icon component in dist is a
function returning an <Icon> wrapper with root presentation attributes and
<path> children; those attributes/path data are re-emitted verbatim as an
individual .svg file and a self-contained .tsx component per icon per variant.

Output (only these paths are written):
  Components/Keyline-Icons/<variant>/<slug>.svg + <slug>.tsx + README.md
  Components/Keyline-Icons/README.md
  Components/Keyline-Icons/LICENSE-Keyline-Icons.md
  Components/Keyline-Icons/shadcn-aliases.json
  docs/components-keyline-icons.json
"""
import base64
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

VERSION = "3.5.0"
PACKAGE = "@keyline-icons/react"
REGISTRY_URL = "https://registry.npmjs.org/@keyline-icons%2Freact/" + VERSION
LICENSE_URL = "https://raw.githubusercontent.com/keyline-icons/keyline-icons/main/LICENSE"
FETCHED = "2026-12-12"
UA = {"User-Agent": "Mozilla/5.0 (skillInfor pull-keyline-icons)"}

ROOT = Path(__file__).resolve().parent.parent  # ~/workspace/skillInfor
OUT_DIR = ROOT / "Components" / "Keyline-Icons"
MANIFEST = ROOT / "docs" / "components-keyline-icons.json"

# variant folder -> (dist file, import path, human label)
VARIANTS = {
    "stroke": ("index.js", "@keyline-icons/react", "Stroke (rounded)"),
    "two-tone": ("two-tone.js", "@keyline-icons/react/two-tone", "Two-tone (rounded)"),
    "duotone": ("duotone.js", "@keyline-icons/react/duotone", "Duotone (rounded)"),
    "fill": ("fill.js", "@keyline-icons/react/fill", "Fill (rounded)"),
    "sharp-stroke": ("sharp.js", "@keyline-icons/react/sharp", "Stroke (sharp)"),
    "sharp-two-tone": ("sharp-two-tone.js", "@keyline-icons/react/sharp/two-tone", "Two-tone (sharp)"),
    "sharp-duotone": ("sharp-duotone.js", "@keyline-icons/react/sharp/duotone", "Duotone (sharp)"),
    "sharp-fill": ("sharp-fill.js", "@keyline-icons/react/sharp/fill", "Fill (sharp)"),
}
SHADCN_FILES = {"rounded": "shadcn.js", "sharp": "sharp-shadcn.js"}

SECRET_PATTERNS = [
    re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"),
    re.compile(r"\bghp_[A-Za-z0-9]{20,}\b"),
    re.compile(r"\bgithub_pat_[A-Za-z0-9_]{20,}\b"),
    re.compile(r"\bsk-[A-Za-z0-9]{20,}\b"),
    re.compile(r"\bAKIA[0-9A-Z]{16}\b"),
    re.compile(r"(?i)\b(api[_-]?key|secret|password|passwd|access[_-]?token)\s*[:=]\s*['\"][^'\"]{8,}['\"]"),
]

ATTR_RE = re.compile(r'(\w+):\s*("[^"]*"|[\d.]+)')
FUNC_RE = re.compile(r"export function (\w+)\(props\) \{")
ROOT_RE = re.compile(r"_jsxs?\(Icon, \{ (.*?) \.\.\.props, children:", re.S)
PATH_RE = re.compile(r'_jsx\("path", \{ ([^}]*) \}\)')
ALIAS_RE = re.compile(r"export \{ ([^}]*) \};?\s*$", re.S)
SHADCN_RE = re.compile(r'export \{ ([^}]*) \} from "\./[^"]+";')

SVG_ATTR = {
    "strokeWidth": "stroke-width",
    "strokeLinecap": "stroke-linecap",
    "strokeLinejoin": "stroke-linejoin",
    "strokeOpacity": "stroke-opacity",
    "fillOpacity": "fill-opacity",
    "fillRule": "fill-rule",
    "clipRule": "clip-rule",
}
ALLOWED_ROOT = {"fill", "stroke", "strokeWidth", "strokeLinecap", "strokeLinejoin",
                "strokeOpacity", "fillOpacity", "fillRule", "clipRule"}
ALLOWED_PATH = ALLOWED_ROOT | {"d"}


def fetch(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()


def slugify(name):
    s = re.sub(r"(?<=[a-z0-9])(?=[A-Z])", "-", name)
    s = re.sub(r"(?<=[A-Z])(?=[A-Z][a-z])", "-", s)
    s = re.sub(r"(?<=[a-zA-Z])(?=[0-9])", "-", s)
    return s.lower()


def parse_attrs(text, allowed, ctx):
    attrs = []
    for key, raw in ATTR_RE.findall(text):
        if key not in allowed:
            raise ValueError(f"unexpected attribute {key!r} in {ctx}")
        value = raw[1:-1] if raw.startswith('"') else raw
        attrs.append((key, value, raw.startswith('"')))
    return attrs


def parse_dist(text, filename):
    """Return {name: (root_attrs, [path_attrs, ...])} preserving order."""
    matches = list(FUNC_RE.finditer(text))
    icons = {}
    for i, m in enumerate(matches):
        name = m.group(1)
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        body = text[m.start():end]
        root_m = ROOT_RE.search(body)
        if not root_m:
            raise ValueError(f"{filename}:{name}: root attributes not found")
        root_attrs = parse_attrs(root_m.group(1), ALLOWED_ROOT, f"{filename}:{name} root")
        paths = []
        for pm in PATH_RE.finditer(body):
            pa = parse_attrs(pm.group(1), ALLOWED_PATH, f"{filename}:{name} path")
            if not any(k == "d" for k, _, _ in pa):
                raise ValueError(f"{filename}:{name}: path without d")
            paths.append(pa)
        if not paths:
            raise ValueError(f"{filename}:{name}: no paths parsed")
        # Guard: every _jsx("...") in the body must be a path we captured.
        tags = re.findall(r'_jsxs?\("(\w+)"', body)
        if tags != ["path"] * len(paths):
            raise ValueError(f"{filename}:{name}: unparsed element tags {tags}")
        if name in icons:
            raise ValueError(f"{filename}: duplicate icon {name}")
        icons[name] = (root_attrs, paths)
    return icons


def parse_aliases(text, filename):
    m = ALIAS_RE.search(text)
    if not m:
        raise ValueError(f"{filename}: alias export block not found")
    pairs = re.findall(r"(\w+) as (\w+)", m.group(1))
    return {alias: src for src, alias in pairs}


def parse_shadcn(text, filename):
    m = SHADCN_RE.search(text)
    if not m:
        raise ValueError(f"{filename}: shadcn export block not found")
    pairs = re.findall(r"(\w+) as (\w+)", m.group(1))
    return {alias: src for src, alias in pairs}


def xml_escape(v):
    return v.replace("&", "&amp;").replace('"', "&quot;").replace("<", "&lt;")


def render_svg(name, variant, root_attrs, paths):
    root = " ".join(f'{SVG_ATTR.get(k, k)}="{xml_escape(v)}"' for k, v, _ in root_attrs)
    lines = [
        f"<!-- {name} ({variant}) from @keyline-icons/react {VERSION}, MIT License. "
        f"See ../LICENSE-Keyline-Icons.md -->",
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" '
        f'aria-hidden="true" focusable="false" {root}>',
    ]
    for pa in paths:
        attrs = " ".join(f'{SVG_ATTR.get(k, k)}="{xml_escape(v)}"' for k, v, _ in pa)
        lines.append(f"  <path {attrs}/>")
    lines.append("</svg>")
    return "\n".join(lines) + "\n"


def tsx_attr(k, v, quoted):
    return f'{k}="{v}"' if quoted else f"{k}={{{v}}}"


def render_tsx(name, variant, import_path, root_attrs, paths):
    root = " ".join(tsx_attr(k, v, q) for k, v, q in root_attrs)
    path_lines = []
    for pa in paths:
        attrs = " ".join(tsx_attr(k, v, q) for k, v, q in pa)
        path_lines.append(f"      <path {attrs} />")
    body = "\n".join(path_lines)
    return f'''/**
 * {name} ({variant}) from @keyline-icons/react {VERSION}, MIT License.
 * Extracted as data from the package dist; path data and root attributes are
 * verbatim. Equivalent package import: import {{ {name} }} from "{import_path}"
 * See ../LICENSE-Keyline-Icons.md
 */
import type {{ SVGProps }} from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {{
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string;
}};

export function {name}({{ size = 24, ...props }}: IconProps) {{
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={{size}}
      height={{size}}
      aria-hidden="true"
      focusable="false"
      {root}
      {{...props}}
    >
{body}
    </svg>
  );
}}

export default {name};
'''


def secret_scan(text, ctx):
    for pat in SECRET_PATTERNS:
        if pat.search(text):
            raise ValueError(f"secret-like pattern {pat.pattern!r} found in {ctx}; aborting")


def main():
    meta = json.loads(fetch(REGISTRY_URL))
    if meta.get("version") != VERSION or meta.get("license") != "MIT":
        raise SystemExit(f"unexpected registry metadata: version={meta.get('version')} license={meta.get('license')}")
    tarball_url = meta["dist"]["tarball"]
    integrity = meta["dist"].get("integrity", "")
    blob = fetch(tarball_url)
    if integrity.startswith("sha512-"):
        digest = base64.b64encode(hashlib.sha512(blob).digest()).decode()
        if digest != integrity[len("sha512-"):]:
            raise SystemExit("tarball sha512 integrity mismatch")
    license_text = fetch(LICENSE_URL).decode("utf-8")
    if "MIT License" not in license_text:
        raise SystemExit("upstream LICENSE is not MIT; aborting")
    secret_scan(license_text, "LICENSE")

    with tempfile.TemporaryDirectory(prefix="keyline-") as td:
        with tarfile.open(fileobj=io.BytesIO(blob), mode="r:gz") as tf:
            tf.extractall(td, filter="data")
        pkg = Path(td) / "package"
        dist = pkg / "dist"
        readme_src = (pkg / "README.md").read_text(encoding="utf-8")
        secret_scan(readme_src, "package README")

        parsed = {}
        aliases = {}
        for variant, (dist_file, _imp, _label) in VARIANTS.items():
            text = (dist / dist_file).read_text(encoding="utf-8")
            parsed[variant] = parse_dist(text, dist_file)
            aliases[variant] = parse_aliases(text, dist_file)
        shadcn = {k: parse_shadcn((dist / f).read_text(encoding="utf-8"), f)
                  for k, f in SHADCN_FILES.items()}

    # Cross-variant invariants: identical name sets, unique slugs, Icon aliases.
    base_names = list(parsed["stroke"].keys())
    for variant, icons in parsed.items():
        if list(icons.keys()) != base_names:
            raise SystemExit(f"{variant}: icon name list differs from stroke")
        expected_aliases = {f"{n}Icon": n for n in base_names}
        if aliases[variant] != expected_aliases:
            raise SystemExit(f"{variant}: *Icon alias map is not exactly name->nameIcon")
    slugs = {n: slugify(n) for n in base_names}
    if len(set(slugs.values())) != len(slugs):
        dup = [s for s in slugs.values() if list(slugs.values()).count(s) > 1]
        raise SystemExit(f"slug collisions: {sorted(set(dup))}")
    for required in ("Bell", "Check", "Menu", "ArrowUpRight"):
        if required not in parsed["stroke"]:
            raise SystemExit(f"expected icon {required} missing")

    # Regenerate only our own output folder.
    if OUT_DIR.name != "Keyline-Icons" or OUT_DIR.parent.name != "Components":
        raise SystemExit(f"refusing to clean unexpected path {OUT_DIR}")
    if OUT_DIR.exists():
        shutil.rmtree(OUT_DIR)
    OUT_DIR.mkdir(parents=True)

    total_files = 0
    total_bytes = 0
    components = []
    for variant, (_dist_file, import_path, label) in VARIANTS.items():
        vdir = OUT_DIR / variant
        vdir.mkdir()
        icon_entries = []
        for name in base_names:
            root_attrs, paths = parsed[variant][name]
            slug = slugs[name]
            svg = render_svg(name, variant, root_attrs, paths)
            tsx = render_tsx(name, variant, import_path, root_attrs, paths)
            secret_scan(svg, f"{variant}/{slug}.svg")
            secret_scan(tsx, f"{variant}/{slug}.tsx")
            (vdir / f"{slug}.svg").write_text(svg, encoding="utf-8")
            (vdir / f"{slug}.tsx").write_text(tsx, encoding="utf-8")
            total_files += 2
            total_bytes += len(svg.encode()) + len(tsx.encode())
            icon_entries.append({"name": name, "slug": slug})
        rows = "\n".join(
            f"| `{e['name']}` | `{e['slug']}` | [svg]({e['slug']}.svg) | [tsx]({e['slug']}.tsx) |"
            for e in icon_entries)
        index = f"""# Keyline Icons — {label}

{len(icon_entries)} icons, variant `{variant}`, from `@keyline-icons/react` {VERSION} (MIT).
Package import: `import {{ Bell }} from "{import_path}"` (every name also answers to `NameIcon`).
Each icon below is individually downloadable as a standalone `.svg` and as a
self-contained React `.tsx` component (same props as the package: `SVGProps` plus `size`).

| Icon | Slug | SVG | TSX |
|---|---|---|---|
{rows}
"""
        secret_scan(index, f"{variant}/README.md")
        (vdir / "README.md").write_text(index, encoding="utf-8")
        total_files += 1
        total_bytes += len(index.encode())
        components.append({
            "slug": variant,
            "name": f"Keyline Icons — {label}",
            "category": variant,
            "path": f"Components/Keyline-Icons/{variant}",
            "description": f"{len(icon_entries)} {label.lower()} icons on a 24x24 grid, each as an individual .svg and .tsx file. Package import: {import_path}.",
            "count": len(icon_entries),
            "import": import_path,
            "icons": icon_entries,
        })
        print(f"{variant}: {len(icon_entries)} icons")

    (OUT_DIR / "LICENSE-Keyline-Icons.md").write_text(
        "# Keyline Icons license\n\n"
        "The icons in this folder are from `@keyline-icons/react` "
        f"{VERSION} (https://www.npmjs.com/package/@keyline-icons/react, "
        "https://keylineicons.com), Copyright (c) 2026 Keyline Icons, "
        "used under the MIT License below. The upstream README notes the "
        "licence does not grant rights in the name \"Keyline Icons\".\n\n"
        + license_text, encoding="utf-8")
    (OUT_DIR / "shadcn-aliases.json").write_text(
        json.dumps({"source": f"@keyline-icons/react {VERSION} /shadcn and /sharp/shadcn entry points",
                    "note": "Maps each shadcn/ui import name to the Keyline icon drawing it points at. "
                            "Rounded aliases resolve in stroke/, sharp aliases in sharp-stroke/.",
                    "rounded": shadcn["rounded"], "sharp": shadcn["sharp"]},
                   indent=1, sort_keys=True) + "\n", encoding="utf-8")
    total_files += 2

    unique = len(base_names)
    instances = unique * len(VARIANTS)
    counts_table = "\n".join(
        f"| [{label}]({variant}/) | `{variant}` | `{imp}` | {unique} |"
        for variant, (_f, imp, label) in VARIANTS.items())
    readme = f"""# Keyline Icons

**{unique} icons on one 24×24 grid**, from [`@keyline-icons/react`](https://www.npmjs.com/package/@keyline-icons/react)
{VERSION} ([keylineicons.com](https://keylineicons.com)), pulled {FETCHED} as data from the npm
registry tarball and extracted icon by icon. Four styles — stroke, two-tone, duotone, fill —
each in rounded and sharp corners: **{len(VARIANTS)} variants × {unique} icons = {instances} icon instances**,
every icon individually downloadable as a standalone `.svg` and a self-contained React `.tsx`
component under `Components/Keyline-Icons/<variant>/<slug>.svg|.tsx`. Built for shadcn/ui.

## Install (package)

```bash
npm i @keyline-icons/react
```

## Usage per style

```tsx
import {{ Bell }} from "@keyline-icons/react"          // stroke, rounded
import {{ Bell }} from "@keyline-icons/react/two-tone" // two-tone, rounded
import {{ Bell }} from "@keyline-icons/react/duotone"  // duotone, rounded
import {{ Bell }} from "@keyline-icons/react/fill"     // fill, rounded

import {{ Bell }} from "@keyline-icons/react/sharp"           // stroke, sharp
import {{ Bell }} from "@keyline-icons/react/sharp/two-tone"  // two-tone, sharp
import {{ Bell }} from "@keyline-icons/react/sharp/duotone"  // duotone, sharp
import {{ Bell }} from "@keyline-icons/react/sharp/fill"     // fill, sharp
```

```tsx
import {{ ArrowUpRight, Check, Menu }} from "@keyline-icons/react"

export function Example() {{
  return (
    <>
      <Check className="size-4" />
      <ArrowUpRight size={{16}} />
      <Menu strokeWidth={{1.5}} />
    </>
  )
}}
```

Every icon takes the standard `SVGProps<SVGSVGElement>` plus `size` (default 24, sets both
width and height); `strokeWidth` defaults to 2 (the set is drawn at 2 on a 24 grid) and colour
comes from `currentColor`. Every name also answers to its name plus `Icon` (`CheckIcon` is
`Check`), in every entry point. A shadcn/ui project can import from
`@keyline-icons/react/shadcn` (or `/sharp/shadcn`), which carries the names shadcn/ui's own
components import, each pointing at the drawing that stands for it here (for example
`Loader2Icon` is `LoaderCircle`, `TrashIcon` is `Bin`); the full alias maps are in
[shadcn-aliases.json](shadcn-aliases.json) ({len(shadcn['rounded'])} rounded names,
{len(shadcn['sharp'])} sharp names).

## Use an individual file instead

Copy `Components/Keyline-Icons/<variant>/<slug>.tsx` into your project — it is a
self-contained component with the same props as the package icon, no package needed — or use
`<slug>.svg` directly anywhere an SVG file works. Per-variant indexes list every icon:
{", ".join(f"[{v}]({v}/README.md)" for v in VARIANTS)}.

## Variants and counts

| Variant | Folder | Package import | Icons |
|---|---|---|---|
{counts_table}

Total: {unique} unique icon names, {instances} icon instances across the {len(VARIANTS)} variants,
{instances * 2} icon files (`.svg` + `.tsx` each). Machine-readable index:
`docs/components-keyline-icons.json` (per-variant entries with the full icon name/slug arrays,
because the set is far larger than a flat per-icon manifest should be).

## How this was extracted

The npm tarball ships only bundled `dist/*.js` (22 files, no per-icon source), so
`scripts/pull-keyline-icons.py` downloads the tarball as data, verifies its registry sha512
integrity, and parses the dist JS as text — root presentation attributes and `<path>` data
literals per exported component — without executing any package code or running `npm install`.
Path data and attributes in the `.svg`/`.tsx` files are verbatim from the package; only the
wrapper markup is regenerated (same `viewBox`, `size`, `aria-hidden`, and prop-override order
as the package's own wrapper).

## License

MIT License, Copyright (c) 2026 Keyline Icons. See
[LICENSE-Keyline-Icons.md](LICENSE-Keyline-Icons.md). The upstream README notes the licence
does not grant rights in the name "Keyline Icons".
"""
    secret_scan(readme, "Keyline-Icons/README.md")
    (OUT_DIR / "README.md").write_text(readme, encoding="utf-8")
    total_files += 1
    total_bytes += len(readme.encode())

    manifest = {
        "library": "Keyline Icons",
        "source": "https://www.npmjs.com/package/@keyline-icons/react",
        "homepage": "https://keylineicons.com",
        "license": "MIT",
        "version": VERSION,
        "fetched": FETCHED,
        "generated": "scripts/pull-keyline-icons.py",
        "total": instances,
        "unique_icons": unique,
        "variants": len(VARIANTS),
        "icon_files": instances * 2,
        "categories": {v: unique for v in VARIANTS},
        "manifest_shape": "per-variant entries with full icon name/slug arrays (total icon instances > 2000); "
                          "each icon lives at Components/Keyline-Icons/<variant>/<slug>.svg and .tsx",
        "shadcn_aliases": {"rounded": len(shadcn["rounded"]), "sharp": len(shadcn["sharp"]),
                           "path": "Components/Keyline-Icons/shadcn-aliases.json"},
        "components": components,
    }
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(json.dumps(manifest, indent=1) + "\n", encoding="utf-8")
    print(f"unique icons {unique}, variants {len(VARIANTS)}, instances {instances}, "
          f"files written {total_files}, icon+index bytes {total_bytes}")
    print(f"manifest -> {MANIFEST}")


if __name__ == "__main__":
    sys.exit(main())
