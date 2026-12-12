#!/usr/bin/env python3
"""Pull shadcn/ui + coss ui components into ~/workspace/skillInfor/Components/.

Sources (both MIT, fetched as data only):
  - github.com/shadcn-ui/ui  -> Components/shadcn-ui/
  - github.com/cosscom/ui    -> Components/coss-ui/

Method: resolve each repo's HEAD with `git ls-remote` (read-only), download
the codeload tarball for that exact commit into a temp dir, and copy out
only the selected paths below. Nothing fetched is executed: no npm/npx,
no build/test, no repo scripts or hooks. `npx shadcn@latest init` and the
per-component `add` commands are documented as text in the READMEs only.

Selection rules
---------------
shadcn/ui (canonical registry style, the one `shadcn add` serves):
  apps/v4/registry/new-york-v4/ui/*.tsx        the 61 UI components
  apps/v4/registry/new-york-v4/examples/*.tsx  examples, matched to a
      component by longest slug prefix; date-picker-* -> calendar and
      data-table-demo -> table are manual aliases. typography-* (14) and
      mode-toggle are docs-only examples with no registry:ui component,
      so they are excluded and reported.
  apps/v4/registry/new-york-v4/internal/sidebar-*.tsx
      upstream's own sidebar demos -> sidebar/examples/
  apps/v4/registry/new-york-v4/lib/utils.ts    -> _shared/lib/
  apps/v4/registry/new-york-v4/hooks/use-mobile.ts -> _shared/hooks/
  apps/v4/content/docs/components/radix/*.mdx  frontmatter only, for the
      one-line description of each component (docs are not vendored)
  LICENSE.md                                   -> LICENSE-shadcn-ui.md
  NOT taken: blocks/, charts/ example sets, the bases/{base,aria,radix,
  ui-sdk} variants of every component (same components rebuilt on Base UI /
  React Aria / Radix / UI SDK primitives; vendoring all four would
  quadruple the library), docs site, CLI packages, templates.

coss ui (Cal.com design system, built on Base UI):
  packages/ui/src/components/*.tsx   the 56 UI components
  packages/ui/src/chat/*.tsx         the 20 chat components (Chat category)
  apps/ui/registry/default/particles/p-*.tsx
      upstream's examples ("particles"), matched by stripping the p-
      prefix and trailing number; p-date-picker-* -> calendar and
      p-navigation-* -> segmented-control are manual aliases.
  apps/ui/registry/default/chat-demo/*  -> _shared/chat-demo/
  packages/ui/src/lib/{utils,composer-*}.ts, src/hooks/*.ts,
  src/chat/hooks/*.ts, src/chat/lib/*.ts, src/styles/globals.css
      -> _shared/ (only files the components actually import, plus the
      theme stylesheet; lib/config.ts and lib/highlight-code.ts serve the
      docs site only and are excluded)
  apps/ui/content/docs/components/*.mdx  frontmatter only, for descriptions
  LICENSE                            -> LICENSE-coss-ui.md
  NOT taken: apps/www, apps/origin (legacy Origin UI), apps/examples,
  packages/ui/src/shared (docs-site chrome), src/base-ui re-exports,
  font binaries, tests.

Layout written per library:
  Components/<lib>/<Category>/<slug>/<slug>.tsx   exact upstream source
  Components/<lib>/<Category>/<slug>/examples/    exact upstream examples
  Components/<lib>/<Category>/<slug>/README.md
  Components/<lib>/<Category>/<slug>/metadata.json
  Components/<lib>/_shared/                       shared utils/hooks/css
  Components/<lib>/README.md                      index + setup
  Components/<lib>/LICENSE-<lib>.md               MIT attribution
  docs/components-<lib>.json                      machine-readable inventory

Categories are this library's own taxonomy (documented in each README);
a component not in the mapping falls back to "Data Display" and is
reported, so a new upstream component is never silently dropped.

Safety: every copied text file is secret-scanned before writing; a file
with a real-looking secret, and any .env/credential file, is excluded and
reported (values are never printed). The script cleans only its own two
library folders (Components/shadcn-ui, Components/coss-ui) and rewrites
only its two manifests; it never touches know.md, README.md or
build-library.py (the coordinator owns integration).

Usage: python3 scripts/pull-shadcn-coss.py [--dry-run] [--cache-dir DIR]
  --cache-dir reuses <dir>/shadcn.tar.gz / coss.tar.gz if present
  (still resolves HEAD and records it; use only for local iteration).
"""
import datetime
import io
import json
import os
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile
import urllib.request

HOME = os.path.expanduser("~")
OUT = os.path.join(HOME, "workspace", "skillInfor")
COMPONENTS = os.path.join(OUT, "Components")
DOCS = os.path.join(OUT, "docs")
FETCHED = "2026-12-12"
USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
)

SECRET_PATTERNS = [
    re.compile(r"AKIA[0-9A-Z]{16}"),
    re.compile(r"ghp_[A-Za-z0-9]{20,}"),
    re.compile(r"github_pat_[A-Za-z0-9_]{20,}"),
    re.compile(r"sk-[A-Za-z0-9]{20,}"),
    re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----"),
    re.compile(
        r"(?i)(?:api[_-]?key|secret|password|passwd|access[_-]?token)"
        r"\s*[:=]\s*[\"'][^\"']{8,}[\"']"
    ),
]
CREDENTIAL_NAME = re.compile(r"(?i)(^\.env($|\.)|credentials|secret|\.pem$|\.key$)")

# ---------------------------------------------------------------- taxonomy
SHADCN_CATEGORIES = {
    "Forms": "button button-group calendar checkbox combobox field form "
             "input input-group input-otp label native-select radio-group "
             "select slider switch textarea toggle toggle-group".split(),
    "Navigation": "breadcrumb command menubar navigation-menu pagination "
                  "sidebar tabs".split(),
    "Overlays": "alert-dialog context-menu dialog drawer dropdown-menu "
                "hover-card popover sheet tooltip".split(),
    "Data Display": "aspect-ratio avatar badge card carousel chart empty "
                    "item kbd table".split(),
    "Feedback": "alert progress skeleton sonner spinner".split(),
    "Layout": "accordion collapsible direction resizable scroll-area "
              "separator".split(),
    "Messaging": "attachment bubble marker message message-scroller".split(),
}
COSS_CATEGORIES = {
    "Forms": "autocomplete button calendar checkbox checkbox-group "
             "combobox composer field fieldset form input input-group "
             "label number-field otp-field radio-group segmented-control "
             "select slider switch textarea toggle toggle-group".split(),
    "Navigation": "breadcrumb command pagination sidebar tabs toolbar".split(),
    "Overlays": "alert-dialog context-menu dialog drawer menu popover "
                "preview-card sheet tooltip".split(),
    "Data Display": "avatar badge card empty frame group kbd meter "
                    "table".split(),
    "Feedback": "alert progress skeleton spinner toast".split(),
    "Layout": "accordion collapsible scroll-area separator".split(),
    # "Chat" is filled from packages/ui/src/chat/*.tsx at pull time.
}
CATEGORY_INTRO = {
    "Forms": "Buttons, inputs, selects, checkboxes, sliders and the field/form scaffolding around them.",
    "Navigation": "Breadcrumbs, menus, pagination, sidebars, tabs and command palettes.",
    "Overlays": "Dialogs, drawers, sheets, popovers, menus and tooltips that float above the page.",
    "Data Display": "Cards, tables, avatars, badges and other ways to present content.",
    "Feedback": "Alerts, progress, skeletons, spinners and toasts that report state back.",
    "Layout": "Accordions, collapsibles, scroll areas, separators and resizable panes.",
    "Messaging": "Chat bubbles, messages, attachments and the scroller that holds a conversation.",
    "Chat": "Conversation, message, reaction and typing-indicator pieces for a chat surface.",
}
# Example files whose name does not start with their component's slug.
SHADCN_EXAMPLE_ALIASES = {"date-picker": "calendar", "data-table": "table"}
COSS_EXAMPLE_ALIASES = {"date-picker": "calendar", "navigation": "segmented-control"}
# Components whose upstream docs page carries no frontmatter description.
DESCRIPTION_OVERRIDES = {
    ("shadcn-ui", "form"):
        "Form scaffolding built on react-hook-form: Form, FormField, "
        "FormItem, FormLabel, FormControl, FormDescription and FormMessage "
        "wiring validation state and accessibility attributes together.",
    ("coss-ui", "sidebar"):
        "A composable, collapsible app sidebar with provider, header, "
        "content groups, menus and a mobile sheet variant.",
}


def category_of(mapping, slug, report):
    for cat, slugs in mapping.items():
        if slug in slugs:
            return cat
    report.append(f"uncategorised component fell back to Data Display: {slug}")
    return "Data Display"


def title_of(slug):
    special = {"otp": "OTP", "kbd": "Kbd", "ui": "UI"}
    return " ".join(special.get(w, w.capitalize()) for w in slug.split("-"))


def pascal(slug):
    return "".join(w.capitalize() for w in slug.split("-"))


# ---------------------------------------------------------------- fetching
def resolve_head(repo):
    try:
        out = subprocess.run(
            ["git", "ls-remote", f"https://github.com/{repo}.git", "HEAD"],
            capture_output=True, text=True, timeout=60,
        )
        sha = out.stdout.split()[0]
        if re.fullmatch(r"[0-9a-f]{40}", sha):
            return sha
    except Exception:
        pass
    return None


def fetch_tarball(repo, sha, cache_path):
    """Return {repo-relative path: bytes} for the whole tarball (data only)."""
    if cache_path and os.path.exists(cache_path):
        print(f"  using cached tarball {cache_path}")
        with open(cache_path, "rb") as fh:
            blob = fh.read()
    else:
        ref = sha or "refs/heads/main"
        url = f"https://codeload.github.com/{repo}/tar.gz/{ref}"
        print(f"  downloading {url}")
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        with urllib.request.urlopen(req, timeout=300) as resp:
            blob = resp.read()
        if cache_path:
            os.makedirs(os.path.dirname(cache_path), exist_ok=True)
            with open(cache_path, "wb") as fh:
                fh.write(blob)
    files = {}
    with tarfile.open(fileobj=io.BytesIO(blob), mode="r:gz") as tar:
        for member in tar.getmembers():
            if not member.isfile():
                continue
            # Strip the "<repo>-<ref>/" prefix; reject anything escaping it.
            parts = member.name.split("/", 1)
            if len(parts) != 2 or ".." in parts[1].split("/"):
                continue
            files[parts[1]] = tar.extractfile(member).read()
    return files


def secret_scan(path, data):
    if CREDENTIAL_NAME.search(os.path.basename(path)):
        return "credential-style filename"
    try:
        text = data.decode("utf-8")
    except UnicodeDecodeError:
        return "not UTF-8 text"
    for pat in SECRET_PATTERNS:
        if pat.search(text):
            return f"secret pattern {pat.pattern[:24]}..."
    return None


# ---------------------------------------------------------------- parsing
IMPORT_RE = re.compile(r"""(?:from|import)\s+["']([^"']+)["']""")
EXPORT_RE = re.compile(
    r"export\s+(?:default\s+)?(?:function|const|class|interface|type|enum)\s+([A-Za-z0-9_$]+)"
)
EXPORT_LIST_RE = re.compile(r"export\s*\{([^}]+)\}")


def parse_imports(text):
    return IMPORT_RE.findall(text)


def package_of(spec):
    """npm package name for an import specifier, or None if not external."""
    if spec.startswith((".", "/", "@/", "@coss/ui/")):
        return None
    parts = spec.split("/")
    return "/".join(parts[:2]) if spec.startswith("@") else parts[0]


def parse_exports(text):
    names = EXPORT_RE.findall(text)
    for group in EXPORT_LIST_RE.findall(text):
        for item in group.split(","):
            item = item.strip().removeprefix("type ").strip()
            if not item:
                continue
            names.append(item.split(" as ")[-1].strip())
    seen, out = set(), []
    for n in names:
        if n and n not in seen and n != "default":
            seen.add(n)
            out.append(n)
    return out


def frontmatter_description(data):
    if not data:
        return None
    text = data.decode("utf-8", "replace")
    m = re.match(r"^---\n(.*?)\n---", text, re.S)
    if not m:
        return None
    d = re.search(r"^description:\s*(.+)$", m.group(1), re.M)
    return d.group(1).strip().strip("\"'") if d else None


# ---------------------------------------------------------------- building
class Library:
    """One vendored component library, assembled from a tarball dict."""

    def __init__(self, key, repo, sha, files, report):
        self.key = key                      # "shadcn-ui" | "coss-ui"
        self.repo = repo                    # "shadcn-ui/ui" | "cosscom/ui"
        self.sha = sha
        self.files = files                  # repo path -> bytes
        self.report = report
        self.root = os.path.join(COMPONENTS, key)
        self.components = []                # dicts, filled by add_component
        self.excluded = []                  # (path, reason)
        self.shared = []                    # (dest rel path, source path)
        self.total_bytes = 0
        self.file_count = 0

    def source_url(self, path):
        ref = self.sha or "main"
        return f"https://github.com/{self.repo}/blob/{ref}/{path}"

    def take(self, path):
        """Bytes for an upstream path, or None (recorded) if unusable."""
        data = self.files.get(path)
        if data is None:
            self.excluded.append((path, "missing upstream"))
            return None
        why = secret_scan(path, data)
        if why:
            self.excluded.append((path, why))
            self.report.append(f"{self.key}: excluded {path} ({why})")
            return None
        return data

    def write(self, rel_path, data, dry_run):
        if isinstance(data, str):
            data = data.encode("utf-8")
        self.total_bytes += len(data)
        self.file_count += 1
        if dry_run:
            return
        dest = os.path.join(self.root, rel_path)
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        with open(dest, "wb") as fh:
            fh.write(data)

    def add_shared(self, src_path, dest_rel, dry_run):
        data = self.take(src_path)
        if data is None:
            return
        self.write(dest_rel, data, dry_run)
        self.shared.append((dest_rel, src_path))


    def add_component(self, slug, category, src_path, examples, description,
                      install_cmd, import_hint, shared_note, dry_run):
        """examples: [(filename, upstream path)]; writes folder + README."""
        data = self.take(src_path)
        if data is None:
            return None
        text = data.decode("utf-8")
        name = title_of(slug)
        folder = os.path.join(category, slug)
        self.write(os.path.join(folder, f"{slug}.tsx"), data, dry_run)

        kept_examples = []
        for fname, epath in sorted(examples):
            edata = self.take(epath)
            if edata is None:
                continue
            self.write(os.path.join(folder, "examples", fname), edata, dry_run)
            kept_examples.append((fname, epath, edata.decode("utf-8")))

        imports = parse_imports(text)
        deps = sorted({p for p in (package_of(s) for s in imports)
                       if p and p not in ("react", "react-dom")})
        internal = sorted({s for s in imports
                           if s.startswith(("@/", "@coss/ui/", "./", "../"))})
        exports = parse_exports(text)
        description = description or f"{name} component from {self.repo}."
        comp = {
            "slug": slug, "name": name, "category": category,
            "path": f"Components/{self.key}/{category}/{slug}",
            "description": description, "dependencies": deps,
            "internal_imports": internal, "exports": exports,
            "files": [f"{slug}.tsx"],
            "examples": [f for f, _, _ in kept_examples],
            "source": self.source_url(src_path),
            "source_path": src_path,
        }
        self.components.append(comp)

        # README: what it does, install (text only), usage snippet from the
        # first upstream example (or the import line), deps, source, MIT.
        lines = [
            f"# {name} (`{slug}`)", "",
            description, "",
            f"- **Category:** {category}",
            f"- **Library:** {self.repo} (MIT)",
            f"- **Source:** {comp['source']}",
            f"- **Fetched:** {FETCHED}"
            + (f" at commit `{self.sha}`" if self.sha else " from `main`"),
            f"- **npm dependencies:** "
            + (", ".join(f"`{d}`" for d in deps) if deps else "none beyond React"),
        ]
        if internal:
            lines.append("- **Imports from this library:** "
                         + ", ".join(f"`{s}`" for s in internal))
        if exports:
            lines.append("- **Exports:** "
                         + ", ".join(f"`{e}`" for e in exports))
        lines += [
            "", "## Install", "",
            "With the shadcn CLI (documented as text; not run by the pull script):",
            "", "```bash", install_cmd, "```", "",
            f"Or copy `{slug}.tsx` from this folder into your project"
            + (f", install the npm dependencies above, and {shared_note}."
               if shared_note else " and install the npm dependencies above."),
            "", "## Usage", "",
        ]
        if kept_examples:
            fname, epath, etext = kept_examples[0]
            snippet = "\n".join(etext.rstrip().splitlines()[:45])
            lines += [
                f"From the upstream example `examples/{fname}`"
                f" ([source]({self.source_url(epath)})):", "",
                "```tsx", snippet, "```", "",
            ]
            if len(kept_examples) > 1:
                lines.append(
                    f"{len(kept_examples)} upstream examples are in "
                    f"`examples/`: " + ", ".join(f"`{f}`" for f, _, _ in kept_examples)
                    + ".")
                lines.append("")
        else:
            lines += [
                "Upstream ships no example for this component yet. Import it with:",
                "", "```tsx", import_hint, "```", "",
            ]
        lines += [
            "## License", "",
            f"MIT, from [{self.repo}](https://github.com/{self.repo}). "
            f"See `../../LICENSE-{self.key}.md`. The `.tsx` file here is the "
            "exact upstream source; keep the license notice with it.",
            "",
        ]
        self.write(os.path.join(folder, "README.md"), "\n".join(lines), dry_run)
        metadata = {
            "slug": slug, "name": name, "category": category,
            "description": description, "dependencies": deps,
            "internal_imports": internal, "exports": exports,
            "files": comp["files"], "examples": comp["examples"],
            "examples_count": len(kept_examples),
            "source": comp["source"], "source_path": src_path,
            "install_command": install_cmd, "license": "MIT",
            "fetched": FETCHED, "commit": self.sha,
        }
        self.write(os.path.join(folder, "metadata.json"),
                   json.dumps(metadata, indent=1) + "\n", dry_run)
        return comp


    def finish(self, title, intro, setup, license_src, license_name, dry_run):
        """Write library README index, LICENSE copy and docs manifest."""
        lic = self.take(license_src)
        if lic is not None:
            self.write(license_name, lic, dry_run)
        cats = {}
        for c in self.components:
            cats.setdefault(c["category"], []).append(c)
        for cat in cats:
            cats[cat].sort(key=lambda c: c["slug"])
        order = [c for c in CATEGORY_INTRO if c in cats]
        order += [c for c in sorted(cats) if c not in order]
        total_examples = sum(len(c["examples"]) for c in self.components)

        lines = [f"# {title}", "", intro, "", "## Setup", ""]
        lines += setup
        lines += ["", "## Index", ""]
        for cat in order:
            lines += [f"### {cat} ({len(cats[cat])})", "",
                      CATEGORY_INTRO.get(cat, ""), "",
                      "| Component | Slug | Dependencies | Examples | What it does |",
                      "|---|---|---|---|---|"]
            for c in cats[cat]:
                desc = c["description"].replace("|", "\\|")
                deps = ", ".join(c["dependencies"]) or "-"
                lines.append(
                    f"| [{c['name']}]({cat}/{c['slug']}/) | `{c['slug']}` "
                    f"| {deps} | {len(c['examples'])} | {desc} |")
            lines.append("")
        if self.shared:
            lines += ["## Shared files", "",
                      "Support files the components import, kept once in "
                      "`_shared/` instead of duplicated per component:", ""]
            for dest, src in sorted(self.shared):
                lines.append(f"- [`{dest}`]({dest}) — from `{src}`")
            lines.append("")
        lines += [
            "## Refresh", "",
            "```bash",
            "python3 scripts/pull-shadcn-coss.py",
            "```", "",
            f"Pulled {FETCHED} from https://github.com/{self.repo}"
            + (f" at commit `{self.sha}`" if self.sha else " (`main`)")
            + f": {len(self.components)} components, {total_examples} "
              "upstream examples. Source files are exact upstream copies, "
              "fetched as data; nothing from the repo was executed.",
            "", "## License", "",
            f"MIT. See [{license_name}]({license_name}).", "",
        ]
        self.write("README.md", "\n".join(lines), dry_run)

        manifest = {
            "library": self.key,
            "source": f"https://github.com/{self.repo}",
            "license": "MIT",
            "fetched": FETCHED,
            "commit": self.sha,
            "total": len(self.components),
            "total_examples": total_examples,
            "categories": {cat: len(cats[cat]) for cat in order},
            "shared_files": [d for d, _ in sorted(self.shared)],
            "excluded": [{"path": p, "reason": r} for p, r in self.excluded],
            "components": [
                {"slug": c["slug"], "name": c["name"],
                 "category": c["category"], "path": c["path"],
                 "description": c["description"],
                 "dependencies": c["dependencies"],
                 "examples_count": len(c["examples"]),
                 "source": c["source"]}
                for cat in order for c in cats[cat]
            ],
        }
        if not dry_run:
            os.makedirs(DOCS, exist_ok=True)
            with open(os.path.join(DOCS, f"components-{self.key}.json"), "w") as fh:
                fh.write(json.dumps(manifest, indent=1) + "\n")
        return manifest


def match_examples(example_names, slugs, aliases):
    """Map example basename -> component slug (longest prefix, then alias)."""
    matched, unmatched = {}, []
    for name in example_names:
        cands = [s for s in slugs if name == s or name.startswith(s + "-")]
        if cands:
            matched[name] = max(cands, key=len)
            continue
        alias = [a for a in aliases if name == a or name.startswith(a + "-")]
        if alias:
            matched[name] = aliases[max(alias, key=len)]
        else:
            unmatched.append(name)
    return matched, unmatched


def clean_library(key, dry_run):
    root = os.path.join(COMPONENTS, key)
    if os.path.isdir(root) and not dry_run:
        shutil.rmtree(root)
    if not dry_run:
        os.makedirs(root, exist_ok=True)



# ---------------------------------------------------------------- shadcn/ui
def build_shadcn(files, sha, report, dry_run):
    lib = Library("shadcn-ui", "shadcn-ui/ui", sha, files, report)
    base = "apps/v4/registry/new-york-v4"
    slugs = sorted(
        os.path.basename(p)[:-4] for p in files
        if p.startswith(f"{base}/ui/") and p.endswith(".tsx")
        and "/" not in p[len(f"{base}/ui/"):]
    )
    example_names = sorted(
        os.path.basename(p)[:-4] for p in files
        if p.startswith(f"{base}/examples/") and p.endswith(".tsx")
        and "/" not in p[len(f"{base}/examples/"):]
    )
    matched, unmatched = match_examples(example_names, slugs,
                                        SHADCN_EXAMPLE_ALIASES)
    for name in unmatched:
        lib.excluded.append((f"{base}/examples/{name}.tsx",
                             "docs-only example, no registry:ui component"))
    by_slug = {}
    for name, slug in matched.items():
        by_slug.setdefault(slug, []).append(
            (f"{name}.tsx", f"{base}/examples/{name}.tsx"))
    # Upstream's sidebar demos live in internal/, not examples/.
    for p in sorted(files):
        if p.startswith(f"{base}/internal/sidebar-") and p.endswith(".tsx"):
            by_slug.setdefault("sidebar", []).append(
                (os.path.basename(p), p))

    clean_library(lib.key, dry_run)
    lib.add_shared(f"{base}/lib/utils.ts", "_shared/lib/utils.ts", dry_run)
    lib.add_shared(f"{base}/hooks/use-mobile.ts",
                   "_shared/hooks/use-mobile.ts", dry_run)
    for slug in slugs:
        desc = frontmatter_description(files.get(
            f"apps/v4/content/docs/components/radix/{slug}.mdx")) \
            or DESCRIPTION_OVERRIDES.get(("shadcn-ui", slug))
        lib.add_component(
            slug, category_of(SHADCN_CATEGORIES, slug, report),
            f"{base}/ui/{slug}.tsx", by_slug.get(slug, []), desc,
            f"npx shadcn@latest add {slug}",
            f'import {{ {pascal(slug)} }} from "@/components/ui/{slug}"',
            "make sure the shared `cn` helper (`_shared/lib/utils.ts`, "
            "backed by the `cn` package) and any sibling components named "
            "in the imports resolve in your project",
            dry_run)
    setup = [
        "shadcn/ui is not a component library you install as a package: "
        "the CLI copies component source into your project, and you own "
        "the code. The files here are that same source, vendored for "
        "reference and offline copying.", "",
        "1. Start from a React project with Tailwind CSS (Next.js, Vite, "
        "Remix, Astro and others are supported).", "",
        "2. Initialise shadcn in the project (documented as text; the "
        "pull script never runs it):", "",
        "   ```bash",
        "   npx shadcn@latest init",
        "   ```", "",
        "   `init` asks about style, base colour and CSS variables, then "
        "writes `components.json`, the theme variables in your global "
        "CSS, and the `cn` utility. Pick the Radix base to match the "
        "components vendored here (upstream also ships Base UI and React "
        "Aria variants of the same components; those are not vendored).", "",
        "3. Add components one at a time; each component README gives its "
        "exact command, e.g.:", "",
        "   ```bash",
        "   npx shadcn@latest add button",
        "   ```", "",
        "   The CLI installs the npm dependencies (commonly `radix-ui`, "
        "`class-variance-authority`, `lucide-react` and `cn`) and any "
        "sibling registry components the component imports.", "",
        "4. Or skip the CLI: copy a component's `.tsx` from this folder "
        "into your project's `components/ui/`, install the dependencies "
        "its README lists, and wire up the `cn` helper from "
        "`_shared/lib/utils.ts` plus the theme CSS variables from step 2. "
        "Components import siblings as `@/registry/new-york-v4/ui/<name>` "
        "in upstream form; point those at wherever the copies live "
        "(the CLI rewrites them to `@/components/ui/<name>`).",
    ]
    manifest = lib.finish(
        "shadcn/ui components",
        f"**{len(lib.components)} UI components** from [shadcn/ui](https://ui.shadcn.com) "
        "(`github.com/shadcn-ui/ui`, MIT), pulled from the canonical "
        "`apps/v4/registry/new-york-v4` registry with their upstream "
        "examples, and arranged by category. Each component folder holds "
        "the exact upstream `.tsx`, an `examples/` subfolder where "
        "upstream provides demos, a README (install command, usage, "
        "dependencies) and `metadata.json`.",
        setup, "LICENSE.md", "LICENSE-shadcn-ui.md", dry_run)
    return lib, manifest


# ---------------------------------------------------------------- coss ui
def build_coss(files, sha, report, dry_run):
    lib = Library("coss-ui", "cosscom/ui", sha, files, report)
    comp_base = "packages/ui/src/components"
    chat_base = "packages/ui/src/chat"
    slugs = sorted(
        os.path.basename(p)[:-4] for p in files
        if p.startswith(f"{comp_base}/") and p.endswith(".tsx")
        and "/" not in p[len(f"{comp_base}/"):]
    )
    chat_slugs = sorted(
        os.path.basename(p)[:-4] for p in files
        if p.startswith(f"{chat_base}/") and p.endswith(".tsx")
        and "/" not in p[len(f"{chat_base}/"):]
    )
    part_base = "apps/ui/registry/default/particles"
    particles = sorted(
        os.path.basename(p)[:-4] for p in files
        if p.startswith(f"{part_base}/") and p.endswith(".tsx")
        and "/" not in p[len(f"{part_base}/"):]
    )
    # p-<slug>-<n> -> slug (strip prefix + trailing number, then match).
    stripped = {name: re.sub(r"-\d+$", "", name[2:] if name.startswith("p-")
                             else name) for name in particles}
    matched, unmatched = match_examples(
        sorted(set(stripped.values())), slugs + chat_slugs,
        COSS_EXAMPLE_ALIASES)
    by_slug = {}
    for name in particles:
        slug = matched.get(stripped[name])
        if slug is None:
            lib.excluded.append((f"{part_base}/{name}.tsx",
                                 "example with no matching component"))
        else:
            by_slug.setdefault(slug, []).append(
                (f"{name}.tsx", f"{part_base}/{name}.tsx"))

    clean_library(lib.key, dry_run)
    for src, dest in [
        ("packages/ui/src/lib/utils.ts", "_shared/lib/utils.ts"),
        ("packages/ui/src/lib/composer-clipboard.ts",
         "_shared/lib/composer-clipboard.ts"),
        ("packages/ui/src/lib/composer-document.ts",
         "_shared/lib/composer-document.ts"),
        ("packages/ui/src/lib/composer-editor.ts",
         "_shared/lib/composer-editor.ts"),
        ("packages/ui/src/lib/composer-query.ts",
         "_shared/lib/composer-query.ts"),
        ("packages/ui/src/hooks/use-composer-editor.ts",
         "_shared/hooks/use-composer-editor.ts"),
        ("packages/ui/src/hooks/use-copy-to-clipboard.ts",
         "_shared/hooks/use-copy-to-clipboard.ts"),
        ("packages/ui/src/hooks/use-media-query.ts",
         "_shared/hooks/use-media-query.ts"),
        ("packages/ui/src/chat/hooks/use-chat-popup-dismissal.ts",
         "_shared/chat/hooks/use-chat-popup-dismissal.ts"),
        ("packages/ui/src/chat/hooks/use-chat-scroll.ts",
         "_shared/chat/hooks/use-chat-scroll.ts"),
        ("packages/ui/src/chat/lib/split-chat-message-preview.ts",
         "_shared/chat/lib/split-chat-message-preview.ts"),
        ("packages/ui/src/styles/globals.css", "_shared/styles/globals.css"),
    ]:
        lib.add_shared(src, dest, dry_run)
    demo_base = "apps/ui/registry/default/chat-demo"
    for p in sorted(files):
        if p.startswith(f"{demo_base}/") and "/" not in p[len(f"{demo_base}/"):]:
            lib.add_shared(p, f"_shared/chat-demo/{os.path.basename(p)}",
                           dry_run)

    shared_note = ("make sure the shared files in `_shared/` (the `cn` "
                   "helper in `_shared/lib/utils.ts`, composer/chat hooks "
                   "and lib files, and the theme in "
                   "`_shared/styles/globals.css`) resolve where the "
                   "`@coss/ui/...` imports expect them")
    for slug in slugs:
        desc = frontmatter_description(files.get(
            f"apps/ui/content/docs/components/{slug}.mdx")) \
            or DESCRIPTION_OVERRIDES.get(("coss-ui", slug))
        lib.add_component(
            slug, category_of(COSS_CATEGORIES, slug, report),
            f"{comp_base}/{slug}.tsx", by_slug.get(slug, []), desc,
            f"npx shadcn@latest add @coss/{slug}",
            f'import {{ {pascal(slug)} }} from "@/components/ui/{slug}"',
            shared_note, dry_run)
    for slug in chat_slugs:
        lib.add_component(
            slug, "Chat", f"{chat_base}/{slug}.tsx",
            by_slug.get(slug, []),
            f"{title_of(slug)} — part of the coss ui chat component set; "
            "see `_shared/chat-demo/` for a full assembled conversation.",
            "npx shadcn@latest add @coss/chat",
            f'import {{ {pascal(slug)} }} from "@/components/chat/{slug}"',
            shared_note, dry_run)
    setup = [
        "coss ui is the Cal.com design system (formerly Origin UI), "
        "built on Base UI primitives instead of Radix. Like shadcn/ui it "
        "is distributed as source you copy into your project, through "
        "the shadcn CLI with the `@coss` registry namespace.", "",
        "1. Start from a React 19 project with Tailwind CSS v4 (the "
        "upstream package peers on `next`, `react`/`react-dom` 19 and "
        "`tailwindcss` >= 4.1.17).", "",
        "2. For a new project, initialise with the coss style preset "
        "(documented as text; the pull script never runs it). This "
        "installs all UI components, the neutral colour system, sidebar "
        "variables, base styles and the default fonts:", "",
        "   ```bash",
        "   npx shadcn@latest init @coss/style",
        "   ```", "",
        "   In an existing shadcn project, `npx shadcn@latest add "
        "@coss/ui` adds all the UI primitives at once.", "",
        "3. Add components one at a time; each component README gives "
        "its exact command, e.g.:", "",
        "   ```bash",
        "   npx shadcn@latest add @coss/button",
        "   ```", "",
        "   The CLI installs the npm dependencies (commonly "
        "`@base-ui/react`, `class-variance-authority`, `clsx`, "
        "`tailwind-merge` and `lucide-react`) and any sibling `@coss` "
        "components the component imports.", "",
        "4. Or skip the CLI: copy a component's `.tsx` from this folder "
        "into your project, install the dependencies its README lists, "
        "and bring over the `_shared/` files it imports (the `cn` "
        "helper, composer/chat hooks and lib files, and the theme "
        "variables in `_shared/styles/globals.css`). Upstream imports "
        "read `@coss/ui/components/<name>`, `@coss/ui/lib/<name>` and "
        "`@coss/ui/hooks/<name>`; point those at wherever the copies "
        "live. The examples in each `examples/` folder are upstream's "
        "\"particles\" and import from `@/registry/default/ui/<name>` "
        "in upstream form.",
    ]
    manifest = lib.finish(
        "coss ui components",
        f"**{len(lib.components)} components** ({len(slugs)} UI + {len(chat_slugs)} chat) from "
        "[coss ui](https://coss.com/ui) (`github.com/cosscom/ui`, MIT), "
        "the Cal.com design system built on Base UI, pulled from "
        "`packages/ui` with upstream's example \"particles\" and "
        "arranged by category. Each component folder holds the exact "
        "upstream `.tsx`, an `examples/` subfolder where upstream "
        "provides demos, a README (install command, usage, "
        "dependencies) and `metadata.json`.",
        setup, "LICENSE", "LICENSE-coss-ui.md", dry_run)
    return lib, manifest



def main(argv):
    dry_run = "--dry-run" in argv
    cache_dir = None
    if "--cache-dir" in argv:
        cache_dir = argv[argv.index("--cache-dir") + 1]
    report = []
    for repo, builder, cache_name in [
        ("shadcn-ui/ui", build_shadcn, "shadcn.tar.gz"),
        ("cosscom/ui", build_coss, "coss.tar.gz"),
    ]:
        print(f"{repo}:")
        sha = resolve_head(repo)
        print(f"  HEAD {sha or 'unresolved (using main)'}")
        cache_path = os.path.join(cache_dir, cache_name) if cache_dir else None
        files = fetch_tarball(repo, sha, cache_path)
        print(f"  tarball: {len(files)} files")
        lib, manifest = builder(files, sha, report, dry_run)
        cats = ", ".join(f"{k} {v}" for k, v in manifest["categories"].items())
        print(f"  {lib.key}: {manifest['total']} components ({cats}), "
              f"{manifest['total_examples']} examples, "
              f"{lib.file_count} files, {lib.total_bytes / 1e6:.2f} MB, "
              f"{len(lib.excluded)} excluded")
        for path, reason in lib.excluded:
            print(f"    excluded {path} ({reason})")
    for line in report:
        print(f"  note: {line}")
    print("dry run: nothing written" if dry_run else "done")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
