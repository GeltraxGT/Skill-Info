#!/usr/bin/env python3
"""Pull OpenSourceUI + PanelUI components as data into Components/.

Data only: GitHub codeload tarballs of each repo's `main` branch, parsed as
text. Nothing fetched is executed; no npx/npm/create-* commands run (install
commands appear in READMEs as documentation text only).

Layout:
  Components/OpenSourceUI/<Category>/<slug>/   exact .tsx + README + metadata
  Components/OpenSourceUI/_shared/             lib/cn, icons, dock helpers
  Components/PanelUI/Web/<Category>/<slug>/    panelui-web source + reference.md
  Components/PanelUI/Native/<Category>/<slug>/ panelui-native source + reference.md
  Components/PanelUI/Native/Blocks/<slug>/     upstream native blocks
  docs/components-opensourceui.json, docs/components-panelui.json

Both libraries are MIT (LICENSE vendored as LICENSE-<Library>.md).
PanelUI's repo tarball is ~112 MB (docs preview media); only packages/,
skills/, LICENSE, README and catalogue.json are extracted from it.

Idempotent: rebuilds only Components/OpenSourceUI/ and/or Components/PanelUI/
plus their manifests. Re-run:
  python3 scripts/pull-opensourceui-panelui.py [opensourceui|panelui|all]
      [--opensourceui-commit SHA] [--panelui-commit SHA]
Commit SHAs are resolved via the GitHub API when not passed (falls back to
"main" in source URLs if the API is rate-limited).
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
TEXT_EXTS = {".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".json", ".md", ".css", ".txt", ".html"}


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


def fetch_tarball(repo):
    url = f"https://codeload.github.com/{repo}/tar.gz/refs/heads/main"
    print(f"downloading {url}")
    r = get_retry(url)
    print(f"  {len(r.content) / 1e6:.1f} MB")
    return tarfile.open(fileobj=io.BytesIO(r.content), mode="r:gz")


def resolve_commit(repo, given):
    if given:
        return given
    try:
        r = session.get(f"https://api.github.com/repos/{repo}/commits/main", timeout=30)
        if r.ok:
            return r.json()["sha"]
        print(f"  ! commit lookup {repo} -> HTTP {r.status_code}, using 'main'", file=sys.stderr)
    except requests.RequestException as e:
        print(f"  ! commit lookup {repo} -> {e}, using 'main'", file=sys.stderr)
    return "main"


def read_members(tf, prefixes):
    """Return {repo-relative path: text} for text files under prefixes."""
    out = {}
    for m in tf.getmembers():
        if not m.isfile():
            continue
        rel = m.name.split("/", 1)[1] if "/" in m.name else m.name
        if prefixes and not any(rel == p or rel.startswith(p) for p in prefixes):
            continue
        if Path(rel).suffix not in TEXT_EXTS and Path(rel).name not in ("LICENSE",):
            continue
        f = tf.extractfile(m)
        if f is None:
            continue
        out[rel] = f.read().decode("utf-8", errors="replace")
    return out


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
    """(external packages, internal import specifiers) from TS/TSX source."""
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


# ---------------------------------------------------------------- OpenSourceUI

OSUI_REPO = "bidyut10/opensourceui"
OSUI_CATEGORY = {  # upstream folder segment -> display category (folder name)
    "otp": "OTP",
}


def osui_category(segment):
    return OSUI_CATEGORY.get(segment, title_from_slug(segment))


def pull_opensourceui(commit_arg):
    commit = resolve_commit(OSUI_REPO, commit_arg)
    tf = fetch_tarball(OSUI_REPO)
    files = read_members(tf, ["components/", "lib/showcase/showcase.tsx", "lib/cn.ts",
                              "lib/site.ts", "lib/home/testimonials.ts", "icons/",
                              "LICENSE", "README.md", "package.json"])
    license_text = files["LICENSE"]
    assert "MIT License" in license_text, "OpenSourceUI license is not MIT - stopping"

    # Catalog entries from lib/showcase/showcase.tsx: c("slug", <X/>, "components/...", "Export", {title, description, usage})
    showcase = files["lib/showcase/showcase.tsx"]
    showcase = showcase[showcase.find("import"):]
    entries = []
    for chunk in re.split(r'\n\s*c\(\s*\n?\s*"', showcase)[1:]:
        slug = chunk.split('"', 1)[0]
        m = re.search(r'"(components/[^"]+\.tsx)",\s*\n?\s*"([A-Za-z0-9_]+)"', chunk)
        if not m:
            print(f"  ! showcase entry not parsed: {slug}", file=sys.stderr)
            continue
        title = re.search(r'title:\s*"([^"]+)"', chunk)
        desc = re.search(r'description:\s*\n?\s*"((?:[^"\\]|\\.)*)"', chunk)
        usage = re.search(r"""usage:\s*\n?\s*(['"])((?:(?!\1).)*)\1""", chunk, re.S)
        entries.append({
            "slug": slug, "source_path": m.group(1), "export": m.group(2),
            "name": title.group(1) if title else title_from_slug(slug),
            "description": desc.group(1).replace('\\"', '"') if desc else "",
            "usage": usage.group(2).strip() if usage else "",
        })
    # Component file present upstream but not in the catalog registry.
    entries.append({
        "slug": "copy-email", "source_path": "components/contact/copy-email.tsx",
        "export": "CopyEmail", "name": "Copy Email",
        "description": "Copies the maintainer email on click — no mailto / mailbox popup. "
                       "Hover shows “Click to copy”; after click shows “Copied”. "
                       "(Present in the repo but not registered in the showcase catalog.)",
        "usage": "<CopyEmail />",
    })

    out = ROOT / "Components" / "OpenSourceUI"
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    excluded = [
        {"path": "components/system/**", "reason": "site infrastructure (analytics tracker, page loader), not catalog components"},
        {"path": "app/**, lib/** (except vendored _shared), public/**", "reason": "the opensourceui.in website itself, not components"},
    ]
    # Shared helpers the components import.
    shared = {
        "lib/cn.ts": "_shared/lib/cn.ts",
        "lib/site.ts": "_shared/lib/site.ts",
        "lib/home/testimonials.ts": "_shared/lib/home/testimonials.ts",
        "components/docks/Icons.tsx": "_shared/docks/Icons.tsx",
    }
    for src, dst in shared.items():
        if src in files:
            write_file(out / dst, files[src], excluded, src)
    for rel, text in sorted(files.items()):
        if rel.startswith("icons/"):
            write_file(out / "_shared" / rel, text, excluded, rel)

    components = []
    for e in sorted(entries, key=lambda x: (x["source_path"], x["slug"])):
        src = files.get(e["source_path"])
        if src is None:
            excluded.append({"path": e["source_path"], "reason": "in showcase registry but file missing in tarball"})
            continue
        segment = e["source_path"].split("/")[1]
        category = osui_category(segment)
        folder = out / category / e["slug"]
        fname = Path(e["source_path"]).name
        if not write_file(folder / fname, src, excluded, e["source_path"]):
            continue
        examples = []
        if e["slug"] == "annotated-text" and "components/underlines/annotated-text-showcase.tsx" in files:
            if write_file(folder / "examples" / "annotated-text-showcase.tsx",
                          files["components/underlines/annotated-text-showcase.tsx"],
                          excluded, "components/underlines/annotated-text-showcase.tsx"):
                examples.append("annotated-text-showcase.tsx")
        deps, internal = parse_imports(src)
        exports = parse_exports(src)
        source_url = f"https://github.com/{OSUI_REPO}/blob/{commit}/{e['source_path']}"
        usage = e["usage"] or f"<{e['export']} />"
        readme = f"""# {e['name']} (`{e['slug']}`)

{e['description']}

- **Category:** {category}
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** {source_url}
- **Live catalog:** https://opensourceui.in/components/{e['slug']}
- **Fetched:** {TODAY} at commit `{commit}`
- **npm dependencies:** {", ".join(f"`{d}`" for d in deps) if deps else "none beyond React"}
- **Internal imports:** {", ".join(f"`{i}`" for i in internal) if internal else "none"}
- **Exports:** {", ".join(f"`{x}`" for x in exports) if exports else "—"}

## Install

OpenSourceUI is copy-paste, not a package: copy `{fname}` from this folder into
your project (upstream path `{e['source_path']}`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import {{ {e['export']} }} from "@/components/{segment}/{fname[:-4]}";

{usage}
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/{OSUI_REPO}). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
"""
        write_file(folder / "README.md", readme, excluded, f"{e['slug']}/README.md")
        dump_json(folder / "metadata.json", {
            "slug": e["slug"], "name": e["name"], "category": category,
            "description": e["description"], "dependencies": deps,
            "internal_imports": internal, "exports": exports, "files": [fname],
            "examples": examples, "source": source_url, "source_path": e["source_path"],
            "install_command": None, "license": "MIT", "fetched": TODAY, "commit": commit,
        })
        components.append({
            "slug": e["slug"], "name": e["name"], "category": category,
            "path": f"Components/OpenSourceUI/{category}/{e['slug']}",
            "description": e["description"], "dependencies": deps,
        })

    write_file(out / "LICENSE-OpenSourceUI.md", license_text, excluded, "LICENSE")
    cats = Counter(c["category"] for c in components)
    lines = [
        "# OpenSourceUI components", "",
        f"**{len(components)} copy-paste React/Next.js components** from "
        f"[OpenSourceUI](https://opensourceui.in) (`github.com/{OSUI_REPO}`, MIT, "
        f"Bidyut Kundu), pulled {TODAY} at commit `{commit}` and arranged by the "
        "upstream category folders. Each component folder holds the exact upstream "
        "`.tsx`, a README (description, source, dependencies, usage from the "
        "upstream showcase registry) and `metadata.json`.", "",
        "## Setup", "",
        "There is no npm package: copy a component file into your project and bring "
        "what it imports. Shared pieces live in `_shared/`: `lib/cn.ts` (needs "
        "`clsx` + `tailwind-merge`), brand/annotation `icons/`, the docks' "
        "`Icons.tsx`, and `lib/site.ts` / `lib/home/testimonials.ts` for the two "
        "components that read them. Components assume Tailwind CSS v4; many import "
        "`lucide-react`, and image-based ones use `next/image`. Keep `\"use client\"` "
        "where present.", "",
        "Note: the upstream `calender` folder spelling is kept as-is (category "
        "\"Calender\"). `copy-email` is in the repo but not in the upstream "
        "showcase catalog; it is included and flagged in its README. Site "
        "infrastructure under `components/system/` is not vendored.", "",
        "## Index", "",
    ]
    for cat in sorted(cats):
        lines += [f"### {cat} ({cats[cat]})", "",
                  "| Component | Slug | Dependencies | What it does |",
                  "|---|---|---|---|"]
        for c in sorted((x for x in components if x["category"] == cat), key=lambda x: x["slug"]):
            desc = c["description"].replace("|", "\\|")
            lines.append(f"| [{c['name']}]({cat}/{c['slug']}/) | `{c['slug']}` | "
                         f"{', '.join(c['dependencies']) or '—'} | {desc} |")
        lines.append("")
    write_file(out / "README.md", "\n".join(lines), excluded, "OpenSourceUI/README.md")

    dump_json(ROOT / "docs" / "components-opensourceui.json", {
        "library": "OpenSourceUI", "source": f"https://github.com/{OSUI_REPO}",
        "site": "https://opensourceui.in", "license": "MIT", "fetched": TODAY,
        "commit": commit, "total": len(components),
        "categories": dict(sorted(cats.items())), "failed": [], "excluded": excluded,
        "components": sorted(components, key=lambda x: (x["category"], x["slug"])),
    })
    print(f"OpenSourceUI: {len(components)} components, {len(cats)} categories, commit {commit[:12]}")


# --------------------------------------------------------------------- PanelUI

PANEL_REPO = "panel-ui/PanelUI"


def parse_panel_index(text, native):
    """skills/{panelui,panelui-web}/components.md -> {slug: (category, name, description)}"""
    out, category = {}, None
    for line in text.splitlines():
        if line.startswith("## "):
            category = line[3:].strip()
        elif category and native:
            m = re.match(r"\| `([A-Za-z0-9]+)`(?: \*\(alpha\)\*)? \| (.+?) \| \[[^\]]+\]\(\./components/([a-z0-9-]+)\.md\) \|", line)
            if m:
                out[m.group(3)] = (category, m.group(1), m.group(2).strip())
        elif category:
            m = re.match(r"- \[([^\]]+)\]\(components/([a-z0-9-]+)\.md\) — (.+)", line)
            if m:
                out[m.group(2)] = (category, m.group(1), m.group(3).strip())
    return out


def usage_snippet(reference):
    m = re.search(r"^#{2,3} Usage\s*\n+```tsx\n(.*?)```", reference, re.S | re.M)
    return m.group(1).strip() if m else ""


def pull_panelui(commit_arg):
    commit = resolve_commit(PANEL_REPO, commit_arg)
    tf = fetch_tarball(PANEL_REPO)
    files = read_members(tf, ["packages/", "skills/panelui/", "skills/panelui-web/",
                              "LICENSE", "README.md", "catalogue.json"])
    license_text = files["LICENSE"]
    assert "MIT License" in license_text, "PanelUI license is not MIT - stopping"
    web_pkg = json.loads(files["packages/web/package.json"])
    native_pkg = json.loads(files["packages/panelui/package.json"])

    out = ROOT / "Components" / "PanelUI"
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    excluded = [
        {"path": "apps/** (docs site + example app, ~136 MB of preview media)",
         "reason": "documentation site, not component source; not extracted from the tarball"},
        {"path": "packages/cli, packages/create-panelui-app, templates/**",
         "reason": "scaffolding CLIs/templates; create-panelui-app is documented as text, never run"},
        {"path": "skills/apparatus, skills/logo-maker, .agents/**, .claude/**",
         "reason": "agent skills unrelated to the component source"},
        {"path": "packages/*/test, packages/panelui/type-tests, packages/*/scripts",
         "reason": "upstream test/build tooling"},
    ]
    components, counts = [], {}

    platforms = [
        {  # web
            "label": "Web", "native": False, "pkg": web_pkg,
            "src_prefix": "packages/web/src/components/",
            "index": "skills/panelui-web/components.md",
            "ref_prefix": "skills/panelui-web/components/",
            "shared": {"packages/web/src/lib/cn.ts": "Web/_shared/lib/cn.ts"},
        },
        {  # native
            "label": "Native", "native": True, "pkg": native_pkg,
            "src_prefix": "packages/panelui/src/components/",
            "index": "skills/panelui/components.md",
            "ref_prefix": "skills/panelui/components/",
            "shared": {},
        },
    ]
    # Native shared support code the components import (primitives/utils/hooks/icons/theme/…)
    for rel in sorted(files):
        if rel.startswith("packages/panelui/src/") and not rel.startswith("packages/panelui/src/components/"):
            platforms[1]["shared"][rel] = "Native/_shared/" + rel[len("packages/panelui/src/"):]
    if "packages/panelui/theme.css" in files:
        platforms[1]["shared"]["packages/panelui/theme.css"] = "Native/_shared/theme.css"

    for p in platforms:
        index = parse_panel_index(files[p["index"]], p["native"])
        slugs = sorted({rel[len(p["src_prefix"]):].split("/")[0]
                        for rel in files if rel.startswith(p["src_prefix"])})
        for src, dst in sorted(p["shared"].items()):
            write_file(out / dst, files[src], excluded, src)
        n = 0
        for slug in slugs:
            category, name, desc = index.get(slug, ("Uncategorized", title_from_slug(slug), ""))
            if slug not in index:
                print(f"  ! {p['label']} {slug}: not in upstream index", file=sys.stderr)
            folder = out / p["label"] / category / slug
            comp_files = sorted(rel for rel in files if rel.startswith(p["src_prefix"] + slug + "/"))
            written, deps, internal, exports = [], set(), set(), set()
            for rel in comp_files:
                fname = rel[len(p["src_prefix"] + slug + "/"):]
                if write_file(folder / fname, files[rel], excluded, rel):
                    written.append(fname)
                    d, i = parse_imports(files[rel])
                    deps.update(d); internal.update(i)
                    if fname == "index.tsx":
                        exports.update(parse_exports(files[rel]))
            if not written:
                continue
            reference = files.get(p["ref_prefix"] + slug + ".md", "")
            if reference:
                write_file(folder / "reference.md", reference, excluded, p["ref_prefix"] + slug + ".md")
            source_path = p["src_prefix"] + slug + "/index.tsx"
            source_url = f"https://github.com/{PANEL_REPO}/blob/{commit}/{source_path}"
            usage = usage_snippet(reference)
            if p["native"]:
                install = ("From npm (documented as text; not run by the pull script):\n\n"
                           "```bash\nnpm install panelui-native\n```\n\n"
                           "Or scaffold a fresh Expo app with the upstream CLI "
                           "(`npx create-panelui-app`, documented only — never run here), "
                           "or copy this folder into your project and resolve the shared "
                           "imports from `../../_shared/` (primitives, utils, hooks, icons, theme).")
                import_line = f"import {{ {name} }} from 'panelui-native';"
            else:
                install = ("With the shadcn CLI (documented as text; not run by the pull script):\n\n"
                           f"```bash\nnpx shadcn@latest add @panelui/{slug}\n```\n\n"
                           "Or from npm as `panelui-web/" + slug + "`, or copy this folder "
                           "into your project and resolve sibling/shared imports "
                           "(`../../_shared/lib/cn.ts` backs the `cn` helper).")
                import_line = f'import {{ {name} }} from "@/components/panelui/{slug}"'
            readme = f"""# {name} (`{slug}`) — PanelUI {p['label']}

{desc}

- **Category:** {category}
- **Library:** PanelUI {p['label']} (`{p['pkg']['name']}@{p['pkg']['version']}`, MIT, Khalid Abdi)
- **Source:** {source_url}
- **Fetched:** {TODAY} at commit `{commit}`
- **npm dependencies:** {", ".join(f"`{d}`" for d in sorted(deps)) if deps else "none beyond React"}
- **Internal imports:** {", ".join(f"`{i}`" for i in sorted(internal)) if internal else "none"}
- **Exports:** {", ".join(f"`{x}`" for x in sorted(exports)) if exports else "—"}

## Install

{install}

## Usage

```tsx
{import_line}
```

```tsx
{usage if usage else f"<{name} />"}
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/{PANEL_REPO}). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
"""
            write_file(folder / "README.md", readme, excluded, f"{p['label']}/{slug}/README.md")
            dump_json(folder / "metadata.json", {
                "slug": slug, "name": name, "category": category, "platform": p["label"],
                "description": desc, "dependencies": sorted(deps),
                "internal_imports": sorted(internal), "exports": sorted(exports),
                "files": written, "reference": "reference.md" if reference else None,
                "source": source_url, "source_path": source_path,
                "package": f"{p['pkg']['name']}@{p['pkg']['version']}",
                "install_command": (f"npx shadcn@latest add @panelui/{slug}" if not p["native"]
                                    else "npm install panelui-native"),
                "license": "MIT", "fetched": TODAY, "commit": commit,
            })
            components.append({
                "slug": slug, "name": name, "category": f"{p['label']}/{category}",
                "platform": p["label"], "path": f"Components/PanelUI/{p['label']}/{category}/{slug}",
                "description": desc, "dependencies": sorted(deps),
            })
            n += 1
        counts[p["label"].lower()] = n

    # Native blocks (composed screens) from packages/panelui/blocks/
    blocks = sorted(rel for rel in files
                    if rel.startswith("packages/panelui/blocks/") and rel.endswith(".tsx"))
    for rel in blocks:
        slug = Path(rel).stem
        name = title_from_slug(slug)
        folder = out / "Native" / "Blocks" / slug
        if not write_file(folder / Path(rel).name, files[rel], excluded, rel):
            continue
        deps, internal = parse_imports(files[rel])
        source_url = f"https://github.com/{PANEL_REPO}/blob/{commit}/{rel}"
        desc = f"PanelUI native block: a composed {name} screen built from panelui-native components."
        readme = f"""# {name} block (`{slug}`) — PanelUI Native

{desc}

- **Category:** Blocks
- **Library:** PanelUI Native (`{native_pkg['name']}@{native_pkg['version']}`, MIT, Khalid Abdi)
- **Source:** {source_url}
- **Fetched:** {TODAY} at commit `{commit}`
- **npm dependencies:** {", ".join(f"`{d}`" for d in deps) if deps else "none beyond React"}
- **Internal imports:** {", ".join(f"`{i}`" for i in internal) if internal else "none"}

## Install

Copy `{Path(rel).name}` into an Expo/React Native project using
`panelui-native` (see the component READMEs under `../../` for setup) and point
the `../src/components/...` imports at wherever the components live.

## License

MIT, from [panel-ui/PanelUI](https://github.com/{PANEL_REPO}). See
`../../../LICENSE-PanelUI.md`.
"""
        write_file(folder / "README.md", readme, excluded, f"Blocks/{slug}/README.md")
        dump_json(folder / "metadata.json", {
            "slug": slug, "name": name, "category": "Blocks", "platform": "Native",
            "description": desc, "dependencies": deps, "internal_imports": internal,
            "exports": parse_exports(files[rel]), "files": [Path(rel).name],
            "source": source_url, "source_path": rel,
            "package": f"{native_pkg['name']}@{native_pkg['version']}",
            "install_command": "npm install panelui-native",
            "license": "MIT", "fetched": TODAY, "commit": commit,
        })
        components.append({
            "slug": slug, "name": name, "category": "Native/Blocks", "platform": "Native",
            "path": f"Components/PanelUI/Native/Blocks/{slug}",
            "description": desc, "dependencies": deps,
        })
    counts["blocks"] = len(blocks)

    write_file(out / "LICENSE-PanelUI.md", license_text, excluded, "LICENSE")
    cats = Counter(c["category"] for c in components)
    lines = [
        "# PanelUI components", "",
        f"**{counts['web']} web + {counts['native']} native components and "
        f"{counts['blocks']} native blocks** from [PanelUI](https://panelui.dev) "
        f"(`github.com/{PANEL_REPO}`, MIT, Khalid Abdi), pulled {TODAY} at commit "
        f"`{commit}`: `panelui-web@{web_pkg['version']}` under `Web/` and "
        f"`panelui-native@{native_pkg['version']}` under `Native/`, arranged by the "
        "upstream index categories. Each component folder holds the exact upstream "
        "source, the upstream `reference.md` (props, variants, usage), a README and "
        "`metadata.json`. Shared support code is in `Web/_shared/` (the `cn` helper) "
        "and `Native/_shared/` (primitives, utils, hooks, icons, theme, providers).", "",
        "## Setup", "",
        "Web (React + Tailwind CSS v4), documented as text — not run by the pull script:", "",
        "```bash", "npx shadcn@latest add @panelui/button   # per component", "```", "",
        "Native (Expo / React Native + Uniwind + Tailwind CSS v4):", "",
        "```bash", "npm install panelui-native", "# or scaffold a fresh app: npx create-panelui-app", "```", "",
        "Or copy component folders from here and resolve the internal imports "
        "against the sibling component folders and `_shared/`.", "",
        "## Index", "",
    ]
    for cat in sorted(cats):
        lines += [f"### {cat} ({cats[cat]})", "",
                  "| Component | Slug | Dependencies | What it does |",
                  "|---|---|---|---|"]
        for c in sorted((x for x in components if x["category"] == cat), key=lambda x: x["slug"]):
            desc = c["description"].replace("|", "\\|")
            lines.append(f"| [{c['name']}]({cat}/{c['slug']}/) | `{c['slug']}` | "
                         f"{', '.join(c['dependencies']) or '—'} | {desc} |")
        lines.append("")
    write_file(out / "README.md", "\n".join(lines), excluded, "PanelUI/README.md")

    dump_json(ROOT / "docs" / "components-panelui.json", {
        "library": "PanelUI", "source": f"https://github.com/{PANEL_REPO}",
        "site": "https://panelui.dev", "license": "MIT", "fetched": TODAY,
        "commit": commit, "total": len(components), "counts": counts,
        "packages": {"web": f"panelui-web@{web_pkg['version']}",
                     "native": f"panelui-native@{native_pkg['version']}"},
        "categories": dict(sorted(cats.items())), "failed": [], "excluded": excluded,
        "components": sorted(components, key=lambda x: (x["category"], x["slug"])),
    })
    print(f"PanelUI: {counts} = {len(components)} items, commit {commit[:12]}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("which", nargs="?", default="all",
                    choices=["all", "opensourceui", "panelui"])
    ap.add_argument("--opensourceui-commit")
    ap.add_argument("--panelui-commit")
    args = ap.parse_args()
    if args.which in ("all", "opensourceui"):
        pull_opensourceui(args.opensourceui_commit)
    if args.which in ("all", "panelui"):
        pull_panelui(args.panelui_commit)


if __name__ == "__main__":
    main()
