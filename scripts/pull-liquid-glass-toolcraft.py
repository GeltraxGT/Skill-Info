#!/usr/bin/env python3
"""Pull @samasante/liquid-glass + @pixel-point/toolcraft as data into Components/.

Data only: npm registry metadata + tarballs, parsed as text. Nothing fetched
is executed; no npx/npm/create-* commands run (install commands appear in
READMEs as documentation text only).

Layout:
  Components/Liquid-Glass/Effects/glass/  dist bundle + types + src/ recovered
                                          verbatim from the bundle sourcemap
  Components/Toolcraft/UI/<Category>/<slug>/     templates/ui components
  Components/Toolcraft/Runtime/<module>/         templates/runtime modules
  Components/Toolcraft/Starter/starter-app/      templates/starter app tree
  docs/components-liquid-glass.json, docs/components-toolcraft.json

Both packages are MIT (LICENSE vendored as LICENSE-<Library>.md). Toolcraft's
vendored Draco decoder keeps its own Apache-2.0 LICENSE in-tree; the encoded
wasm and prebuilt worker bundle are excluded as build artefacts (see manifest
`excluded`).

Idempotent: rebuilds only Components/Liquid-Glass/ and/or Components/Toolcraft/
plus their manifests. Re-run:
  python3 scripts/pull-liquid-glass-toolcraft.py [liquid-glass|toolcraft|all]
"""
import argparse
import io
import json
import re
import shutil
import sys
import time
import tarfile
from collections import Counter
from datetime import date
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent.parent
TODAY = date.today().isoformat()
UA = ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0 Safari/537.36")
session = requests.Session()
session.headers["User-Agent"] = UA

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
TEXT_EXTS = {".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".mts", ".cts", ".json",
             ".md", ".css", ".txt", ".html", ".map", ".wgsl", ".ps1", ".cs"}


def get_retry(url, timeout=300, tries=4):
    for i in range(tries):
        try:
            r = session.get(url, timeout=timeout)
            r.raise_for_status()
            return r
        except requests.RequestException as e:
            print(f"  ! {url} -> {e} (try {i + 1}/{tries})", file=sys.stderr)
            time.sleep(3 * (i + 1))
    raise RuntimeError(f"download failed after {tries} tries: {url}")


def secret_hits(label, text):
    hits = []
    for name, pat in SECRET_PATTERNS:
        for m in pat.finditer(text):
            val = m.group(1) if m.groups() else m.group(0)
            if PLACEHOLDER.search(val) or " " in val:
                continue  # placeholder, or prose (e.g. "Enter your password")
            hits.append(f"{label}: {name}")
    return hits


def fetch_npm_package(name):
    """(version, package.json dict, {path: text}, {path: size}) from the npm tarball."""
    meta = get_retry(f"https://registry.npmjs.org/{name.replace('/', '%2f')}", timeout=60)
    version = meta.json()["dist-tags"]["latest"]
    tarball = meta.json()["versions"][version]["dist"]["tarball"]
    print(f"downloading {tarball}")
    r = get_retry(tarball)
    print(f"  {len(r.content) / 1e6:.1f} MB")
    tf = tarfile.open(fileobj=io.BytesIO(r.content), mode="r:gz")
    files, sizes = {}, {}
    for m in tf.getmembers():
        if not m.isfile():
            continue
        rel = m.name.split("/", 1)[1] if "/" in m.name else m.name  # strip package/
        sizes[rel] = m.size
        if Path(rel).suffix in TEXT_EXTS or Path(rel).name in ("LICENSE", "gitignore"):
            f = tf.extractfile(m)
            if f is not None:
                files[rel] = f.read().decode("utf-8", errors="replace")
    return version, json.loads(files["package.json"]), files, sizes


def write_file(path, text, excluded, label):
    hits = secret_hits(label, text)
    if hits:
        excluded.append({"path": label, "reason": f"secret-scan hit ({hits[0].split(': ')[-1]})"})
        print(f"  ! excluded {label}: secret-scan hit", file=sys.stderr)
        return False
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    return True


def parse_imports(text):
    specs = re.findall(r"""(?:from|import)\s*\(?\s*['"]([^'"]+)['"]""", text)
    external, internal = set(), set()
    for s in specs:
        if s.startswith((".", "@/", "~/")):
            internal.add(s)
        elif s.startswith("@"):
            external.add("/".join(s.split("/")[:2]))
        else:
            external.add(s.split("/")[0])
    external.discard("react")
    external.discard("react-dom")
    return sorted(external), sorted(internal)


def parse_exports(text):
    names = set(re.findall(r"export\s+(?:const|function|class|type|interface|enum)\s+([A-Za-z0-9_]+)", text))
    for m in re.finditer(r"export\s*\{([^}]+)\}", text):
        for part in m.group(1).split(","):
            part = part.strip().removeprefix("type ").strip()
            if part:
                names.add(part.split(" as ")[-1].strip())
    return sorted(names)


def title_from_slug(slug):
    return " ".join(w[:1].upper() + w[1:] for w in slug.split("-"))


def dump_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")


# ----------------------------------------------------------------- Liquid-Glass

def pull_liquid_glass():
    version, pkg, files, sizes = fetch_npm_package("@samasante/liquid-glass")
    assert pkg.get("license") == "MIT" and "MIT License" in files["LICENSE"], \
        "liquid-glass license is not MIT - stopping"
    out = ROOT / "Components" / "Liquid-Glass"
    if out.exists():
        shutil.rmtree(out)
    folder = out / "Effects" / "glass"
    folder.mkdir(parents=True)
    excluded = [{
        "path": "dist/index.js.map",
        "reason": "sourcemap; its embedded original TypeScript sources are vendored "
                  "verbatim under src/ instead (the map itself is a build artefact)",
    }]
    written = []
    for rel in ("dist/index.js", "dist/index.d.ts", "package.json"):
        if write_file(folder / rel, files[rel], excluded, rel):
            written.append(rel)
    if write_file(folder / "UPSTREAM-README.md", files["README.md"], excluded, "README.md"):
        written.append("UPSTREAM-README.md")
    # Recover the original TS sources embedded in the sourcemap, verbatim.
    smap = json.loads(files["dist/index.js.map"])
    src_files = []
    for src, content in zip(smap["sources"], smap.get("sourcesContent") or []):
        name = Path(src).name
        if content and write_file(folder / "src" / name, content, excluded, f"src/{name}"):
            src_files.append(f"src/{name}")
    written += src_files

    exports = parse_exports(files["dist/index.d.ts"])
    desc = pkg["description"]
    readme = f"""# Glass (`glass`) — Liquid-Glass

{desc}

- **Category:** Effects
- **Library:** `@samasante/liquid-glass@{version}` (MIT, Sam Asante)
- **Source:** https://www.npmjs.com/package/@samasante/liquid-glass · https://github.com/samasante/liquid-glass
- **Live demo/docs:** https://glass.samasante.com
- **Fetched:** {TODAY} from the npm tarball
- **npm dependencies:** none (zero runtime dependencies; `react`/`react-dom` >= 18 are peers)
- **Exports:** {", ".join(f"`{x}`" for x in exports)}

## Install

Documented as text; not run by the pull script:

```bash
npm i @samasante/liquid-glass
```

Or vendor the exact build from this folder: `dist/index.js` + `dist/index.d.ts`.
The npm package ships no TypeScript source, so `src/` here holds the original
sources recovered verbatim from the bundle's sourcemap `sourcesContent`
({", ".join(f"`{Path(s).name}`" for s in src_files)}); the map file itself is
not vendored. `UPSTREAM-README.md` is the package README as published.

## Usage

Wrap any styled box and it becomes a glass material — it frosts and tints the
page behind it, rims it with a soft bright edge, and in Chrome/Edge bends the
live page through it. No provider, no CSS import, no config:

```tsx
import {{ Glass }} from "@samasante/liquid-glass";

<Glass style={{{{ background: "rgba(248,113,113,0.4)", borderRadius: 14, padding: "12px 22px" }}}}>
  Save
</Glass>;
```

To bend in every browser, refract a copy: give `<Glass>` geometry
(`size` + `center`) to bend its own children in place, pass `refract={{node}}`
to float a lens over content it does not own, or use `src`/`draw` + `lenses`
for video/canvas media (WebGL). Children always render crisp on top.

## Props (`<Glass>`)

| Prop | Type | Default | Notes |
|---|---|---|---|
| `children` | `ReactNode` | none | The DOM the lens refracts (DOM mode). |
| `refract` | `ReactNode` | none | Refract this instead (e.g. a sibling image/video); children render crisp on top. |
| `behind` | `string` | auto | Solid fill for the bleed edge of a `refract` copy; `"transparent"` opts out. |
| `optics` | `Partial<GlassOptics>` | balanced default | The look: depth, dispersion, strength, frost, curvature, sheen, glow, … (see `dist/index.d.ts`). |
| `width`, `height` | `number \\| motion` | fit the element | Lens size in full px. |
| `size` | `number \\| [w, h]` | — | Shorthand for `width` + `height`. |
| `radius` | `number \\| motion` | element's radius | Corner radius in px. |
| `center` | `{{ x, y }}` | `{{ 0.5, 0.5 }}` | Lens centre as a 0..1 fraction of the element. |
| `src`, `draw` | `string`, `fn` | — | Video URL or per-frame canvas painter (WebGL mode). |
| `lenses` | `GlassSurfaceLens[]` | — | Many lenses over one `src` medium, one renderer. |
| `filterResolution` | `number` | `1` | Chromium-only supersample; forced to 1 in Safari. |
| `live` | `boolean` | `false` | Re-rasterize every frame for self-animating refracted content. |

Geometry props also accept motion values (`{{ get(); on('change', cb) }}`,
e.g. framer-motion `MotionValue`, or the bundled `glassValue` signal) so a
lens can follow the pointer at 60fps without re-rendering React. Full types
are in `dist/index.d.ts`; the long-form guide is `UPSTREAM-README.md`.

## License

MIT, from `@samasante/liquid-glass`. See `../../LICENSE-Liquid-Glass.md`.
"""
    write_file(folder / "README.md", readme, excluded, "glass/README.md")
    dump_json(folder / "metadata.json", {
        "slug": "glass", "name": "Glass", "category": "Effects", "description": desc,
        "dependencies": [], "peer_dependencies": pkg.get("peerDependencies", {}),
        "exports": exports, "files": written,
        "source": "https://www.npmjs.com/package/@samasante/liquid-glass",
        "repository": "https://github.com/samasante/liquid-glass",
        "package": f"@samasante/liquid-glass@{version}",
        "install_command": "npm i @samasante/liquid-glass",
        "license": "MIT", "fetched": TODAY, "version": version,
    })
    write_file(out / "LICENSE-Liquid-Glass.md", files["LICENSE"], excluded, "LICENSE")
    lib_readme = f"""# Liquid-Glass

**1 component** from [`@samasante/liquid-glass@{version}`](https://www.npmjs.com/package/@samasante/liquid-glass)
(MIT, Sam Asante), pulled {TODAY} from the npm tarball: a headless React
liquid-glass lens that refracts the live DOM in Chrome, Safari and Firefox,
with zero runtime dependencies.

| Component | Slug | Dependencies | What it does |
|---|---|---|---|
| [Glass](Effects/glass/) | `glass` | — (react peer) | {desc} |

The folder holds the exact published `dist/` build and types, the upstream
README, and the original TypeScript sources recovered verbatim from the
bundle sourcemap under `Effects/glass/src/`.
"""
    write_file(out / "README.md", lib_readme, excluded, "Liquid-Glass/README.md")
    dump_json(ROOT / "docs" / "components-liquid-glass.json", {
        "library": "Liquid-Glass", "source": "https://www.npmjs.com/package/@samasante/liquid-glass",
        "repository": "https://github.com/samasante/liquid-glass",
        "site": "https://glass.samasante.com", "license": "MIT", "fetched": TODAY,
        "version": version, "total": 1, "categories": {"Effects": 1},
        "failed": [], "excluded": excluded,
        "components": [{
            "slug": "glass", "name": "Glass", "category": "Effects",
            "path": "Components/Liquid-Glass/Effects/glass",
            "description": desc, "dependencies": [],
        }],
    })
    print(f"Liquid-Glass: 1 component (@samasante/liquid-glass@{version}), "
          f"{len(src_files)} sources recovered from sourcemap")


# -------------------------------------------------------------------- Toolcraft

# Build artefacts / encoded binaries inside templates/runtime: excluded, listed.
TOOLCRAFT_BINARY_EXCLUDES = {
    "templates/runtime/model-import/worker/model-import.worker.bundle.js":
        "prebuilt worker bundle (1.25 MB); its TypeScript sources are vendored alongside",
    "templates/runtime/model-import/formats/vendor/draco/draco_decoder_gltf.wasm.json":
        "base64-encoded Draco wasm binary (Apache-2.0 vendor artefact)",
    "templates/runtime/model-import/formats/vendor/draco/draco_wasm_wrapper.cjs":
        "generated Draco wasm glue code (Apache-2.0 vendor artefact)",
}
UI_CATEGORIES = {  # templates/ui/components/<dir> -> display category
    "primitives": "Primitives", "composites": "Composites", "controls": "Controls",
    "panel": "Panel", "control-layout": "Control Layout",
}


def header_description(text, fallback):
    m = re.search(r"/\*\*\s*\n((?:\s*\*.*\n)+?)\s*\*/", text)
    if m:
        lines = [re.sub(r"^\s*\*\s?", "", ln).strip() for ln in m.group(1).splitlines()]
        lines = [ln for ln in lines if ln and not ln.startswith("@")]
        if lines:
            return " ".join(lines)[:300]
    return fallback


def pull_toolcraft():
    version, pkg, files, sizes = fetch_npm_package("@pixel-point/toolcraft")
    assert pkg.get("license") == "MIT" and "MIT License" in files["LICENSE.md"], \
        "toolcraft license is not MIT - stopping"
    out = ROOT / "Components" / "Toolcraft"
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    excluded = [
        {"path": p, "reason": r} for p, r in TOOLCRAFT_BINARY_EXCLUDES.items()
    ] + [
        {"path": "src/**, bin/**, scripts/** (the create CLI itself)",
         "reason": "app-generator code, not templates/components; documented as text, never run"},
        {"path": "toolcraft-skills/** (6 agent workflow skills)",
         "reason": "agent skills, not components; the skills library covers that lane"},
        {"path": "templates/starter/e2e/** (245 Playwright specs)",
         "reason": "starter verification harness, not app source"},
        {"path": "templates/starter/scripts/** (483 check/test scripts)",
         "reason": "starter verification harness, not app source"},
    ]
    components = []

    def copy_tree(prefix, dest, skip_prefixes=()):
        """Copy every text file under prefix to dest; return (written, deps, internal)."""
        written, deps, internal = [], set(), set()
        for rel in sorted(files):
            if not rel.startswith(prefix):
                continue
            if rel in TOOLCRAFT_BINARY_EXCLUDES:
                continue
            if any(rel.startswith(s) for s in skip_prefixes):
                continue
            sub = rel[len(prefix):]
            if write_file(dest / sub, files[rel], excluded, rel):
                written.append(sub)
                if Path(rel).suffix in (".ts", ".tsx", ".js", ".mjs"):
                    d, i = parse_imports(files[rel])
                    deps.update(d); internal.update(i)
        return written, sorted(deps), sorted(internal)

    def item_readme(name, slug, category, desc, source_path, deps, internal, exports, install, usage):
        return f"""# {name} (`{slug}`) — Toolcraft {category}

{desc}

- **Category:** {category}
- **Library:** `@pixel-point/toolcraft@{version}` templates (MIT, Pixel Point)
- **Source:** https://www.npmjs.com/package/@pixel-point/toolcraft (tarball path `{source_path}`)
- **Fetched:** {TODAY} from the npm tarball
- **npm dependencies:** {", ".join(f"`{d}`" for d in deps) if deps else "none beyond React"}
- **Internal imports:** {", ".join(f"`{i}`" for i in internal[:12]) if internal else "none"}{" …" if len(internal) > 12 else ""}
- **Exports:** {", ".join(f"`{x}`" for x in exports[:12]) if exports else "—"}{" …" if len(exports) > 12 else ""}

## Install

{install}

## Usage

{usage}

## License

MIT, from `@pixel-point/toolcraft`. See the `LICENSE-Toolcraft.md` at the
library root. Files here are exact copies from the published tarball.
"""

    # ---- UI components: templates/ui/components/<category>/<file|dir>
    ui_shared_written, _, _ = copy_tree("templates/ui/hooks/", out / "UI" / "_shared" / "hooks")
    copy_tree("templates/ui/lib/", out / "UI" / "_shared" / "lib")
    for rel in ("templates/ui/index.ts", "templates/ui/styles.css",
                "templates/ui/components/action-icon-catalog.tsx",
                "templates/ui/components/composed-host-props.test.tsx"):
        if rel in files:
            write_file(out / "UI" / "_shared" / Path(rel).name, files[rel], excluded, rel)
    for cat_dir, category in UI_CATEGORIES.items():
        prefix = f"templates/ui/components/{cat_dir}/"
        items = {}
        for rel in sorted(files):
            if not rel.startswith(prefix):
                continue
            rest = rel[len(prefix):]
            if "/" in rest:  # directory item (controls/*, primitives/internal, …)
                items.setdefault(rest.split("/")[0], []).append(rel)
            elif rest == "index.ts" or rest == "index.tsx":
                write_file(out / "UI" / category / rest, files[rel], excluded, rel)
            else:
                slug = re.sub(r"\.(test\.)?(tsx|ts|json)$", "", rest)
                items.setdefault(slug, []).append(rel)
        for slug, rels in sorted(items.items()):
            folder = out / "UI" / category / slug
            written, deps, internal, exports = [], set(), set(), set()
            for rel in rels:
                sub = rel[len(prefix):]
                sub = sub[len(slug) + 1:] if sub.startswith(slug + "/") else sub
                if write_file(folder / sub, files[rel], excluded, rel):
                    written.append(sub)
                    d, i = parse_imports(files[rel])
                    deps.update(d); internal.update(i)
                    exports.update(parse_exports(files[rel]))
            if not written:
                continue
            name = title_from_slug(slug)
            main = next((r for r in rels if Path(r).stem == slug and ".test." not in r), rels[0])
            desc = header_description(
                files[main],
                f"Toolcraft UI {category[:-1].lower() if category.endswith('s') else category.lower()}: "
                f"{name}, from the starter kit's component templates.")
            readme = item_readme(
                name, slug, f"UI/{category}", desc, prefix + slug,
                sorted(deps), sorted(internal), sorted(exports),
                "Part of the Toolcraft starter templates. Scaffold an app with the "
                "upstream CLI (documented as text; not run by the pull script):\n\n"
                "```bash\nnpx @pixel-point/toolcraft create my-tool\n```\n\n"
                "Or copy this folder into a React + Tailwind project and resolve the "
                "internal imports against the sibling UI folders and `../../_shared/` "
                "(hooks, lib/utils, styles).",
                f"```tsx\nimport {{ /* {name} exports — see metadata.json */ }} "
                f"from \"@/toolcraft/ui/components/{cat_dir}/{slug}\";\n```\n\n"
                "Exact exports are listed above and in `metadata.json`; the source "
                "in this folder is the reference.")
            write_file(folder / "README.md", readme, excluded, f"UI/{category}/{slug}/README.md")
            dump_json(folder / "metadata.json", {
                "slug": slug, "name": name, "category": f"UI/{category}",
                "description": desc, "dependencies": sorted(deps),
                "internal_imports": sorted(internal), "exports": sorted(exports),
                "files": written, "source": "https://www.npmjs.com/package/@pixel-point/toolcraft",
                "source_path": prefix + slug, "package": f"@pixel-point/toolcraft@{version}",
                "install_command": "npx @pixel-point/toolcraft create",
                "license": "MIT", "fetched": TODAY, "version": version,
            })
            components.append({
                "slug": slug, "name": name, "category": f"UI/{category}",
                "path": f"Components/Toolcraft/UI/{category}/{slug}",
                "description": desc, "dependencies": sorted(deps),
            })

    # ---- Runtime modules: templates/runtime/<module>/
    for rel in ("templates/runtime/index.ts", "templates/runtime/styles.css"):
        if rel in files:
            write_file(out / "Runtime" / "_shared" / Path(rel).name, files[rel], excluded, rel)
    modules = sorted({rel.split("/")[2] for rel in files
                      if rel.startswith("templates/runtime/") and rel.count("/") >= 3})
    for module in modules:
        prefix = f"templates/runtime/{module}/"
        folder = out / "Runtime" / module
        written, deps, internal = copy_tree(prefix, folder)
        if not written:
            continue
        name = title_from_slug(module)
        index_text = files.get(prefix + "index.ts", "")
        desc = header_description(
            index_text,
            f"Toolcraft runtime module: {name} ({len(written)} source files from "
            "templates/runtime, the canvas/control/export engine generated apps build on).")
        exports = parse_exports(index_text)
        readme = item_readme(
            name, module, "Runtime", desc, prefix.rstrip("/"), deps, internal, exports,
            "Part of the Toolcraft runtime templates copied into generated apps. "
            "Scaffold with the upstream CLI (documented as text; not run here):\n\n"
            "```bash\nnpx @pixel-point/toolcraft create my-tool\n```",
            f"```ts\nimport {{ /* {name} exports */ }} from \"@/toolcraft/runtime/{module}\";\n```\n\n"
            f"This folder is the exact upstream tree ({len(written)} files); "
            "`index.ts` is the entry point where present.")
        write_file(folder / "README.md", readme, excluded, f"Runtime/{module}/README.md")
        dump_json(folder / "metadata.json", {
            "slug": module, "name": name, "category": "Runtime", "description": desc,
            "dependencies": deps, "internal_imports": internal, "exports": exports,
            "files": written, "files_count": len(written),
            "source": "https://www.npmjs.com/package/@pixel-point/toolcraft",
            "source_path": prefix.rstrip("/"), "package": f"@pixel-point/toolcraft@{version}",
            "install_command": "npx @pixel-point/toolcraft create",
            "license": "MIT", "fetched": TODAY, "version": version,
        })
        components.append({
            "slug": module, "name": name, "category": "Runtime",
            "path": f"Components/Toolcraft/Runtime/{module}",
            "description": desc, "dependencies": deps,
        })

    # ---- Starter app tree (minus verification harness)
    folder = out / "Starter" / "starter-app"
    written, deps, internal = copy_tree(
        "templates/starter/", folder,
        skip_prefixes=("templates/starter/e2e/", "templates/starter/scripts/"))
    starter_pkg = json.loads(files["templates/starter/package.json"])
    desc = ("The Toolcraft starter app template: Vite + React creative-tool shell "
            "with canvas, control panel, export flow and agent workflow docs "
            f"({len(written)} files; e2e specs and check scripts excluded — see manifest).")
    readme = item_readme(
        "Starter App", "starter-app", "Starter", desc, "templates/starter",
        sorted(starter_pkg.get("dependencies", {})), internal, [],
        "Scaffold a fresh app with the upstream CLI (documented as text; not run "
        "by the pull script):\n\n```bash\nnpx @pixel-point/toolcraft create my-tool\n"
        "cd my-tool\nnpm run dev\n```\n\nThis folder is the exact template tree the "
        "CLI copies (minus its e2e/check harness), for reference and offline copying.",
        "Open the generated folder in an AI coding agent and prompt for the "
        "creative output (procedural graphics, image effects, branded asset "
        "generators, shader experiments). `AGENTS.md` and `docs/toolcraft/` in "
        "this tree are the self-contained workflow contract.")
    write_file(folder / "README.md", readme, excluded, "Starter/starter-app/README.md")
    dump_json(folder / "metadata.json", {
        "slug": "starter-app", "name": "Starter App", "category": "Starter",
        "description": desc, "dependencies": sorted(starter_pkg.get("dependencies", {})),
        "dev_dependencies": sorted(starter_pkg.get("devDependencies", {})),
        "files": written, "files_count": len(written),
        "source": "https://www.npmjs.com/package/@pixel-point/toolcraft",
        "source_path": "templates/starter", "package": f"@pixel-point/toolcraft@{version}",
        "install_command": "npx @pixel-point/toolcraft create",
        "license": "MIT", "fetched": TODAY, "version": version,
    })
    components.append({
        "slug": "starter-app", "name": "Starter App", "category": "Starter",
        "path": "Components/Toolcraft/Starter/starter-app",
        "description": desc, "dependencies": sorted(starter_pkg.get("dependencies", {})),
    })

    write_file(out / "LICENSE-Toolcraft.md", files["LICENSE.md"], excluded, "LICENSE.md")
    cats = Counter(c["category"] for c in components)
    lines = [
        "# Toolcraft templates & components", "",
        f"**{len(components)} items** from [`@pixel-point/toolcraft@{version}`]"
        "(https://www.npmjs.com/package/@pixel-point/toolcraft) (MIT, Pixel Point), "
        f"pulled {TODAY} from the npm tarball. Toolcraft is a starter kit and "
        "UI/runtime library for building personal creative design tools: the "
        "tarball is mostly a CLI (`create-toolcraft-app`) plus the template trees "
        "it copies into generated apps. Those trees are vendored here, categorized:", "",
        "- `UI/` — `templates/ui` components (primitives, composites, controls, "
        "panel, control layout) plus `_shared/` hooks/lib/styles.",
        "- `Runtime/` — `templates/runtime` modules (canvas, scene, state, schema, "
        "export, model import, …), each the exact upstream tree.",
        "- `Starter/starter-app/` — the `templates/starter` app tree minus its "
        "e2e/check verification harness.", "",
        "Not vendored (see `docs/components-toolcraft.json` `excluded`): the CLI "
        "generator code itself, the bundled agent skills, the starter's e2e specs "
        "and check scripts, and two encoded/prebuilt artefacts in the Draco model "
        "importer (its Apache-2.0 LICENSE stays in-tree).", "",
        "## Setup", "",
        "Documented as text — not run by the pull script:", "",
        "```bash", "npx @pixel-point/toolcraft create my-tool", "cd my-tool", "npm run dev", "```", "",
        "## Index", "",
    ]
    for cat in sorted(cats):
        lines += [f"### {cat} ({cats[cat]})", "",
                  "| Item | Slug | Dependencies | What it does |",
                  "|---|---|---|---|"]
        for c in sorted((x for x in components if x["category"] == cat), key=lambda x: x["slug"]):
            d = c["description"].replace("|", "\\|").replace("\n", " ")
            lines.append(f"| [{c['name']}]({cat}/{c['slug']}/) | `{c['slug']}` | "
                         f"{', '.join(c['dependencies'][:6]) or '—'} | {d} |")
        lines.append("")
    write_file(out / "README.md", "\n".join(lines), excluded, "Toolcraft/README.md")

    dump_json(ROOT / "docs" / "components-toolcraft.json", {
        "library": "Toolcraft", "source": "https://www.npmjs.com/package/@pixel-point/toolcraft",
        "license": "MIT", "fetched": TODAY, "version": version,
        "total": len(components), "categories": dict(sorted(cats.items())),
        "failed": [], "excluded": excluded,
        "components": sorted(components, key=lambda x: (x["category"], x["slug"])),
    })
    print(f"Toolcraft: {len(components)} items {dict(sorted(cats.items()))} "
          f"(@pixel-point/toolcraft@{version})")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("which", nargs="?", default="all",
                    choices=["all", "liquid-glass", "toolcraft"])
    args = ap.parse_args()
    if args.which in ("all", "liquid-glass"):
        pull_liquid_glass()
    if args.which in ("all", "toolcraft"):
        pull_toolcraft()


if __name__ == "__main__":
    main()
