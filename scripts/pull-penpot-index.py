#!/usr/bin/env python3
"""Index Penpot (penpot/penpot) into Components/Penpot/ — index only, no source.

Penpot is a full open-source design platform (a Figma-class, self-hostable
design/prototyping application), not a copy-paste component library. The
monorepo is MPL-2.0 (root LICENSE; frontend/library/mcp package.json agree).
MPL-2.0 is file-level copyleft: vendoring its files into this public repo
would drag MPL obligations (source availability for covered files, notices)
into Skill-Info for no benefit — the components are ClojureScript application
code, not drop-in React components. So, like React-Bits, this tree is an
INDEX: a map of where things live in a local clone, plus official doc URLs.

Local clone (data only, never built/run/installed):
  ~/workspace/penpot-local/
  `git clone --depth 1 https://github.com/penpot/penpot.git` was attempted
  2026-12-12 and died after 600s ("fetch-pack: unexpected disconnect while
  reading sideband packet", ~121 MB fetched, no checkout). Fallback used:
  codeload tarball of the then-HEAD commit (see HEAD_SHA below), extracted
  with --strip-components=1. There is therefore no .git directory; HEAD_SHA
  records exactly which commit the snapshot is. To refresh: re-clone or
  re-download a tarball, update HEAD_SHA, re-run this script.

This script reads ONLY metadata from the local clone (paths, file counts,
sizes, existence). It never executes, builds or installs Penpot code, and
copies no Penpot source into skillInfor. Written text is secret-scanned
before writing; a hit aborts the run (values are never printed).

Layout written:
  Components/Penpot/README.md                 index + licence + self-host
  Components/Penpot/<Category>/README.md      per-area index
  docs/components-penpot.json                 machine-readable inventory

Manifest entries are index areas/resources (not copied components):
  {slug, name, category, path, localPath, description, dependencies: [],
   fileCount, sourceUrl}
`path` is the entry's index location in this repo (Components/Penpot/<cat>);
`localPath` is where the real thing lives in ~/workspace/penpot-local/
(null for purely external resources such as PenpotHub).

Usage: python3 scripts/pull-penpot-index.py [--dry-run]
"""
import datetime
import json
import os
import re
import sys

HOME = os.path.expanduser("~")
OUT = os.path.join(HOME, "workspace", "skillInfor")
CLONE = os.path.join(HOME, "workspace", "penpot-local")
HEAD_SHA = "31c139b49f349699cb838968c8504f0f6813a360"
HEAD_DATE = "2026-12-11"
SOURCE = "https://github.com/penpot/penpot"
LICENSE = "MPL-2.0"

# (slug, name, category, localPath-or-None, sourceUrl, description)
ENTRIES = [
    # ---- Frontend-UI -----------------------------------------------------
    ("ds-design-system", "DS design system (root)", "Frontend-UI",
     "frontend/src/app/main/ui/ds",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds",
     "Penpot's own design system for its app UI: ClojureScript + SCSS pairs, "
     "many with .stories.jsx and .mdx docs. Root holds colors.scss, "
     "typography.scss, spacing.scss, elevations.scss, borders/sizes/z-index "
     "and mixins. This is application code, not a drop-in component kit."),
    ("ds-buttons", "DS buttons", "Frontend-UI",
     "frontend/src/app/main/ui/ds/buttons",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds/buttons",
     "Button and icon-button components (cljs + scss + stories + mdx)."),
    ("ds-controls", "DS controls", "Frontend-UI",
     "frontend/src/app/main/ui/ds/controls",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds/controls",
     "Form controls: checkbox, combobox, input, numeric input, radio "
     "buttons, select, switch (each cljs + scss + stories + mdx), plus "
     "shared/ and utilities/ helpers."),
    ("ds-foundations", "DS foundations", "Frontend-UI",
     "frontend/src/app/main/ui/ds/foundations",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds/foundations",
     "Foundations: assets (icons), typography, and utilities incl. the "
     "token utility used to reference design tokens from DS styles."),
    ("ds-layout", "DS layout (menu/modal/tabs)", "Frontend-UI",
     "frontend/src/app/main/ui/ds/layout",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds/layout",
     "Context menu, menu, modal and tab switcher components with stories/mdx."),
    ("ds-product", "DS product components", "Frontend-UI",
     "frontend/src/app/main/ui/ds/product",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds/product",
     "Product-level pieces: avatar, CTA, empty placeholder/state, "
     "input-with-meta, loader, milestone(s), panel title."),
    ("ds-notifications-layers-tooltip", "DS notifications, layers, tooltip",
     "Frontend-UI", "frontend/src/app/main/ui/ds/notifications",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds/notifications",
     "Toast, actionable and context notifications; sibling dirs ds/layers "
     "(layer button), ds/tooltip and ds/utilities (date, swatch)."),
    ("legacy-ui-components", "Legacy UI components", "Frontend-UI",
     "frontend/src/app/main/ui/components",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/components",
     "Older shared components not yet in DS: dropdown, select, search bar, "
     "color input/bullet, numeric input, editable label/select, file "
     "uploader, progress, portal, title bar, etc."),
    ("workspace-ui", "Workspace (editor) UI", "Frontend-UI",
     "frontend/src/app/main/ui/workspace",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/workspace",
     "The design editor itself: viewport (incl. WASM/WebGL), sidebar "
     "(layers, assets, history, options), top/right/left headers, toolbar, "
     "color picker/palette, libraries panel, comments, presence, shapes, "
     "and the tokens panel (see Design-Tokens). Largest UI area."),
    ("dashboard-ui", "Dashboard UI", "Frontend-UI",
     "frontend/src/app/main/ui/dashboard",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/dashboard",
     "Project/file dashboard: grids, search, team and file management UI."),
    ("inspect-ui", "Inspect / dev-mode UI", "Frontend-UI",
     "frontend/src/app/main/ui/inspect",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/inspect",
     "Inspect tab that exposes SVG/CSS/HTML code for selected shapes — the "
     "design-to-code handoff surface."),
    ("viewer-ui", "Viewer / prototype UI", "Frontend-UI",
     "frontend/src/app/main/ui/viewer",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/viewer",
     "Prototype viewer and presentation UI."),
    ("auth-and-settings-ui", "Auth and settings UI", "Frontend-UI",
     "frontend/src/app/main/ui/auth",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/auth",
     "Login/register flows; sibling ui/settings holds account/team settings."),
    ("storybook", "Storybook setup", "Frontend-UI",
     "frontend/.storybook",
     "https://github.com/penpot/penpot/tree/develop/frontend/.storybook",
     "Storybook config for the DS components (stories live beside the "
     "components in ui/ds; there is also docker/images/Dockerfile.storybook). "
     "Indexed only — not built or run here."),
    ("packages-ui", "frontend/packages/ui (TS)", "Frontend-UI",
     "frontend/packages/ui",
     "https://github.com/penpot/penpot/tree/develop/frontend/packages/ui",
     "Small TypeScript/React package (menu + modal) alongside the "
     "ClojureScript app; sibling packages are draft-js and mousetrap forks."),
    ("styles-and-assets", "Global styles and assets", "Frontend-UI",
     "frontend/resources/styles",
     "https://github.com/penpot/penpot/tree/develop/frontend/resources/styles",
     "Global SCSS (common/ + main/); sibling frontend/resources holds "
     "fonts, images/icons, cursors and mustache templates; "
     "frontend/translations holds the i18n catalogues."),
    # ---- Design-Tokens ---------------------------------------------------
    ("tokens-panel-ui", "Tokens panel UI", "Design-Tokens",
     "frontend/src/app/main/ui/workspace/tokens",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/workspace/tokens",
     "Workspace tokens panel: sets, themes, management, import/export, "
     "remapping, settings and tokens-source (using a shared library as the "
     "token source for a file)."),
    ("tokens-data-layer", "Tokens data layer", "Design-Tokens",
     "frontend/src/app/main/data/workspace/tokens",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/data/workspace/tokens",
     "Token logic: application, color, typography, format, "
     "import/export (W3C DTCG JSON), propagation, remapping, selected-set, "
     "library edit, errors/warnings."),
    ("tokens-docs", "Design tokens documentation", "Design-Tokens",
     "docs/user-guide/design-systems/design-tokens.njk",
     "https://help.penpot.app/user-guide/design-systems/design-tokens/",
     "User guide: native design tokens in W3C DTCG format — sets, themes, "
     "aliases ({token.name} references), math equations, JSON import/export. "
     "Tokens live in a file; share via a shared library."),
    ("ds-token-foundations", "DS token foundations (app styling)",
     "Design-Tokens",
     "frontend/src/app/main/ui/ds/foundations/utilities/token",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds/foundations/utilities/token",
     "How Penpot's own DS styles consume tokens, with the app-level token "
     "values in ui/ds/colors.scss, typography.scss and spacing.scss."),
    ("tokens-tests", "Token tests and specs", "Design-Tokens",
     "frontend/test/frontend_tests/tokens",
     "https://github.com/penpot/penpot/tree/develop/frontend/test/frontend_tests/tokens",
     "Unit tests for token logic; Playwright specs in "
     "frontend/playwright/ui/specs/tokens. Indexed only — not run here."),
    ("tokens-plugin-examples", "Token plugin examples", "Design-Tokens",
     "plugins/apps/colors-to-tokens-plugin",
     "https://github.com/penpot/penpot/tree/develop/plugins/apps/colors-to-tokens-plugin",
     "Sample plugins that work with tokens: colors-to-tokens-plugin and "
     "poc-tokens-plugin (see Plugins)."),
    # ---- Templates -------------------------------------------------------
    ("libraries-docs", "Libraries documentation", "Templates",
     "docs/user-guide/design-systems/libraries.njk",
     "https://help.penpot.app/user-guide/design-systems/libraries/",
     "File libraries and shared libraries: publish a file as a shared "
     "library so its components, colors, typographies (and tokens) can be "
     "connected into other files in the team."),
    ("components-variants-docs", "Components and variants documentation",
     "Templates", "docs/user-guide/design-systems/components.njk",
     "https://help.penpot.app/user-guide/design-systems/components/",
     "Design-system components and variants inside Penpot files; sibling "
     "pages cover assets and variants (variants.njk). These are assets you "
     "author in Penpot, not code shipped in this repo."),
    ("penpothub-libraries-templates", "PenpotHub libraries & templates",
     "Templates", None,
     "https://penpot.app/libraries-templates",
     "Official downloadable libraries/templates and plugins hub "
     "(https://penpot.app/penpothub/plugins). External resource — no "
     "template files are vendored in the monorepo or here; import .penpot "
     "files through Penpot itself."),
    ("penpot-library-package", "@penpot/library (build .penpot files)",
     "Templates", "library",
     "https://github.com/penpot/penpot/tree/develop/library",
     "Programmatic library (MPL-2.0, v1.3.0 at snapshot) to build Penpot "
     "files in memory and export .penpot archives (ZIP) for import. "
     "Indexed only — not installed or run here."),
    ("sample-media-and-fixtures", "Sample media and .penpot fixtures",
     "Templates", "sample_media",
     "https://github.com/penpot/penpot/tree/develop/sample_media",
     "Sample icons/images shipped with the repo; .penpot files in the tree "
     "are test fixtures only (backend/test/.../template.penpot, "
     "common/test/cases/*.penpot), not starter templates."),
    # ---- Plugins ---------------------------------------------------------
    ("plugin-api-types", "Plugin API types", "Plugins",
     "plugins/libs/plugin-types",
     "https://help.penpot.app/plugins/api/",
     "TypeScript type definitions for the Penpot plugin API (the `penpot` "
     "global: file, page, shapes, library, tokens, UI, etc.)."),
    ("plugins-runtime", "Plugins runtime", "Plugins",
     "plugins/libs/plugins-runtime",
     "https://github.com/penpot/penpot/tree/develop/plugins/libs/plugins-runtime",
     "Runtime that initialises a plugin and listens for page/file/selection "
     "changes; has its own README in the clone."),
    ("plugins-styles", "Plugins styles", "Plugins",
     "plugins/libs/plugins-styles",
     "https://github.com/penpot/penpot/tree/develop/plugins/libs/plugins-styles",
     "Basic CSS library with Penpot styles for styling plugin UIs so they "
     "match the host app."),
    ("sample-plugins", "Sample plugins (apps)", "Plugins",
     "plugins/apps",
     "https://github.com/penpot/penpot/tree/develop/plugins/apps",
     "Example plugins: contrast, create-palette, colors-to-tokens, icons, "
     "lorem-ipsum, rename-layers, table, poc-state, poc-tokens, "
     "example-styles, plus composable/plugin-api test suites and e2e."),
    ("plugin-docs", "Plugin documentation", "Plugins",
     "docs/plugins",
     "https://help.penpot.app/plugins/",
     "Getting started, create-a-plugin, API reference, deployment, "
     "examples/templates and FAQ; developer notes also in plugins/docs/."),
    ("frontend-plugin-host", "Frontend plugin host API", "Plugins",
     "frontend/src/app/plugins",
     "https://github.com/penpot/penpot/tree/develop/frontend/src/app/plugins",
     "Host-side implementation of the plugin API in ClojureScript "
     "(api, file, page, shape, library, tokens, flex/grid, exports, "
     "fonts, history, local-storage, ...)."),
    ("mcp-server", "Penpot MCP server", "Plugins",
     "mcp",
     "https://help.penpot.app/mcp/",
     "Official MCP server + MCP plugin: lets LLM clients query/transform/"
     "create design elements via the Plugin API. Indexed only — not run."),
    # ---- Platform --------------------------------------------------------
    ("self-hosting-docs", "Self-hosting guide", "Platform",
     "docs/technical-guide/getting-started",
     "https://help.penpot.app/technical-guide/getting-started/",
     "Deploy your own instance: Docker Compose (docker/images/"
     "docker-compose.yaml in the clone, listens on :9001), Kubernetes/Helm, "
     "Elestio, plus configuration and troubleshooting guides."),
    ("user-guide", "User guide", "Platform",
     "docs/user-guide",
     "https://help.penpot.app/user-guide/",
     "End-user docs: first steps, designing (flex/grid layouts), "
     "design systems, prototyping, dev tools, export/import, "
     "plugins/integrations, account/teams."),
    ("technical-guide", "Technical / developer guide", "Platform",
     "docs/technical-guide",
     "https://help.penpot.app/technical-guide/",
     "Architecture, developer environment, frontend/backend/common guides, "
     "data model and the Penpot file format, integration (webhooks/API "
     "access tokens) and configuration."),
    ("backend-common-exporter", "Backend, common, exporter, render-wasm",
     "Platform", "backend",
     "https://github.com/penpot/penpot/tree/develop/backend",
     "Server side (Clojure backend, PostgreSQL/Redis in deployment), "
     "shared common/ model code, exporter/ service and render-wasm/ "
     "(WebGL/WASM renderer). Indexed for orientation only."),
]

CATEGORY_INTRO = {
    "Frontend-UI": (
        "Where Penpot's own application UI lives in the local clone. "
        "Almost everything is ClojureScript (`.cljs`) paired with SCSS, "
        "rendered with Rum/React; DS components also carry Storybook "
        "stories (`.stories.jsx`) and `.mdx` docs. Read these as reference "
        "for how a large design tool structures its UI — they are not "
        "copy-paste components for a React app (contrast shadcn-ui / "
        "coss-ui / Motion Brew elsewhere in Components/)."
    ),
    "Design-Tokens": (
        "Penpot has native design tokens in the W3C DTCG format: sets, "
        "themes, aliases and equations, with JSON import/export, shared "
        "between files through shared libraries. This category maps the "
        "panel UI, the data layer, the docs and the tests. The token "
        "*values* of your own design system live in your Penpot files, "
        "not in this repo."
    ),
    "Templates": (
        "There is no folder of starter templates in the monorepo. "
        "Templates/libraries are .penpot files: get official ones from "
        "PenpotHub, publish your own files as shared libraries, or build "
        ".penpot files programmatically with @penpot/library. The only "
        ".penpot files in the clone are test fixtures."
    ),
    "Plugins": (
        "Penpot is programmable: a TypeScript plugin API (types + runtime "
        "+ styles), sample plugins, and an official MCP server built on "
        "the same API. Note a metadata quirk at this snapshot: "
        "plugins/package.json declares \"license\": \"MIT\" while "
        "plugins/LICENSE contains the MPL-2.0 text — treat the tree as "
        "MPL-2.0 unless upstream clarifies."
    ),
    "Platform": (
        "Running Penpot itself: SaaS at https://design.penpot.app or "
        "self-hosted (Docker Compose / Kubernetes / Elestio). Nothing "
        "here was built or run for this index; follow the official "
        "technical guide to deploy."
    ),
}

SECRET_PATTERNS = [
    re.compile(r"(?i)(api[_-]?key|secret|password|passwd|access[_-]?token|"
               r"auth[_-]?token)\s*[:=]\s*['\"][^'\"]{8,}['\"]"),
    re.compile(r"-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----"),
    re.compile(r"\bgh[pousr]_[A-Za-z0-9]{20,}\b"),
    re.compile(r"\bAKIA[0-9A-Z]{16}\b"),
    re.compile(r"\bsk-[A-Za-z0-9]{20,}\b"),
]


def clone_stats():
    total_bytes = 0
    total_files = 0
    for root, _dirs, files in os.walk(CLONE):
        for name in files:
            if os.path.islink(os.path.join(root, name)):
                continue
            total_files += 1
            try:
                total_bytes += os.path.getsize(os.path.join(root, name))
            except OSError:
                pass
    return total_files, total_bytes


def count_files(local_path):
    if not local_path:
        return None
    full = os.path.join(CLONE, local_path)
    if os.path.isfile(full):
        return 1
    if not os.path.isdir(full):
        return None
    n = 0
    for root, _dirs, files in os.walk(full):
        n += sum(1 for f in files
                 if not os.path.islink(os.path.join(root, f)))
    return n


def human(nbytes):
    return f"{nbytes / (1024 * 1024):.0f} MiB"


def build(fetched):
    if not os.path.isdir(CLONE):
        sys.exit(f"local clone not found: {CLONE} "
                 "(clone or untar penpot/penpot there first; see docstring)")
    total_files, total_bytes = clone_stats()
    components = []
    categories = {}
    for slug, name, category, local_path, url, desc in ENTRIES:
        categories[category] = categories.get(category, 0) + 1
        components.append({
            "slug": slug,
            "name": name,
            "category": category,
            "path": f"Components/Penpot/{category}",
            "localPath": local_path,
            "description": desc,
            "dependencies": [],
            "fileCount": count_files(local_path),
            "sourceUrl": url,
        })
    missing = [c["slug"] for c in components
               if c["localPath"] and c["fileCount"] is None]
    if missing:
        sys.exit(f"local paths missing in clone (snapshot drift?): {missing}")
    manifest = {
        "library": "Penpot",
        "source": SOURCE,
        "license": LICENSE,
        "fetched": fetched,
        "total": len(components),
        "categories": categories,
        "headSha": HEAD_SHA,
        "headDate": HEAD_DATE,
        "localClone": "~/workspace/penpot-local",
        "cloneMethod": ("codeload tarball of HEAD_SHA (git clone --depth 1 "
                        "failed: fetch-pack disconnect after 600s); "
                        "index only, no source copied, nothing built/run"),
        "cloneFiles": total_files,
        "cloneSizeBytes": total_bytes,
        "components": components,
    }
    return manifest, total_files, total_bytes


def entry_line(c):
    where = (f"`~/workspace/penpot-local/{c['localPath']}`"
             if c["localPath"] else "external resource (not in the clone)")
    count = (f" — {c['fileCount']} files" if c["fileCount"] is not None
             else "")
    return (f"- **{c['name']}** (`{c['slug']}`) — {where}{count}\n"
            f"  {c['description']}\n"
            f"  <{c['sourceUrl']}>")


def render(manifest, total_files, total_bytes):
    fetched = manifest["fetched"]
    by_cat = {}
    for c in manifest["components"]:
        by_cat.setdefault(c["category"], []).append(c)

    lines = [
        "# Penpot — platform index (metadata only)",
        "",
        f"{manifest['total']} index entries across "
        f"{len(by_cat)} areas, indexed {fetched} from a local snapshot of "
        f"<{SOURCE}>. **No Penpot source code is copied into this "
        "repository** — this is a map to a local clone plus official docs.",
        "",
        "## What Penpot is",
        "",
        "Penpot is the open-source design platform for teams that build "
        "digital products: a browser-based, real-time collaborative "
        "design/prototyping tool (the open-source counterpart to Figma), "
        "built on open standards (SVG, CSS, HTML, JSON), with CSS "
        "Grid/Flex layout, native W3C DTCG design tokens, components and "
        "variants, an inspect mode that emits SVG/CSS/HTML, a plugin API, "
        "an MCP server, and full self-hosting. Use it in the cloud at "
        "<https://design.penpot.app> or deploy it on your own servers. "
        "Upstream: <https://penpot.app> · user guide "
        "<https://help.penpot.app/user-guide/> · technical guide "
        "<https://help.penpot.app/technical-guide/>.",
        "",
        "## Licence — MPL-2.0, and why this is index-only",
        "",
        "The monorepo is **Mozilla Public License 2.0** (root `LICENSE` in "
        "the clone; `frontend`, `library` and `mcp` package.json agree). "
        "Summary (not legal advice): you may use, modify and distribute "
        "the code, including commercially; MPL-2.0 is file-level "
        "copyleft, so modified MPL-covered files must stay MPL-2.0 with "
        "source available and notices kept, while a larger work combining "
        "them with other code can be under other terms; it includes a "
        "patent grant and no warranty. Full text: "
        "<https://www.mozilla.org/en-US/MPL/2.0/>.",
        "",
        "Vendoring the monorepo (or slices of it) into this public "
        "Skill-Info repo would import those obligations for no practical "
        "gain: Penpot's UI is ClojureScript application code for a whole "
        "design tool, not components you paste into your app. So this "
        "tree indexes areas/resources and points at the local clone, the "
        "same treatment as React-Bits (different licence, same shape).",
        "",
        "Quirk at this snapshot: `plugins/package.json` declares "
        "`\"license\": \"MIT\"` while `plugins/LICENSE` contains the "
        "MPL-2.0 text. Treat the plugins tree as MPL-2.0 unless upstream "
        "clarifies.",
        "",
        "## Local clone (data only)",
        "",
        f"- Path: `~/workspace/penpot-local/` (outside this repo; never "
        "publish it as part of Skill-Info)",
        f"- Snapshot HEAD: `{HEAD_SHA}` (commit date {HEAD_DATE}; "
        "CHANGELOG top section 2.21.0)",
        f"- Size: {human(total_bytes)} of file content "
        f"(du reports ~334M with block rounding), {total_files} files",
        "- How it got there: `git clone --depth 1 "
        "https://github.com/penpot/penpot.git` was attempted and failed "
        "after 600s (`fetch-pack: unexpected disconnect while reading "
        "sideband packet`, ~121 MB fetched, no checkout). The snapshot is "
        "the codeload tarball of the HEAD commit above, extracted with "
        "`--strip-components=1`, so there is no `.git` directory.",
        "- Nothing from the clone was built, run or installed for this "
        "index; it was only read as data (paths, counts, docs).",
        "- Refresh: re-clone/re-download into `~/workspace/penpot-local/`, "
        "update `HEAD_SHA` in `scripts/pull-penpot-index.py`, re-run it.",
        "",
        "Top-level structure of the snapshot: `frontend/` (164M, "
        "ClojureScript app + Storybook + Playwright), `docs/` (99M, "
        "help.penpot.app source), `backend/` (Clojure server), `common/` "
        "(shared model), `plugins/` (plugin API, runtime, samples), "
        "`library/` (@penpot/library), `mcp/` (MCP server), `exporter/`, "
        "`render-wasm/` (WebGL/WASM renderer), `media-processor/`, "
        "`docker/` (images + compose), `sample_media/`, `experiments/`, "
        "`scripts/`, `operations/`.",
        "",
        "## How this differs from the component libraries in this repo",
        "",
        "shadcn-ui, coss-ui, Velora, Motion Brew and Keyline Icons are "
        "libraries of components/icons you copy or install **into your "
        "app**; React-Bits is indexed because its licence forbids "
        "redistribution. Penpot is different in kind: it is the **tool "
        "you design in** — a whole platform you run (or use hosted), "
        "whose outputs are design files, tokens and inspect code. The "
        "useful things to take from it here are: where a mature design "
        "system lives in a real product (`ui/ds`), how native DTCG "
        "tokens are modelled, and the plugin/MCP API surface for "
        "automating design work. If you want components for an app, use "
        "the neighbouring libraries; if you want to design the app, run "
        "Penpot.",
        "",
        "## Run / self-host (official pointers)",
        "",
        "- Hosted: <https://design.penpot.app>",
        "- Self-hosting guide: "
        "<https://help.penpot.app/technical-guide/getting-started/>",
        "- Docker: <https://help.penpot.app/technical-guide/getting-started/docker/> "
        "(compose file: `docker/images/docker-compose.yaml` in the clone, "
        "or raw from upstream; serves on http://localhost:9001)",
        "- Kubernetes/Helm: "
        "<https://help.penpot.app/technical-guide/getting-started/kubernetes/>",
        "- Elestio: "
        "<https://help.penpot.app/technical-guide/getting-started/elestio/>",
        "- Configuration: <https://help.penpot.app/technical-guide/configuration/>",
        "- Developer environment (contributing): "
        "<https://help.penpot.app/technical-guide/developer/devenv/>",
        "- Plugins: <https://help.penpot.app/plugins/> · API "
        "<https://help.penpot.app/plugins/api/>",
        "- MCP: <https://help.penpot.app/mcp/>",
        "- Libraries & templates: <https://penpot.app/libraries-templates> "
        "· plugins hub <https://penpot.app/penpothub/plugins>",
        "",
    ]
    for category, items in by_cat.items():
        lines += [f"## {category} ({len(items)})", "",
                  CATEGORY_INTRO[category], "",
                  f"Detail: [{category}/README.md]({category}/README.md)",
                  ""]
        lines += [entry_line(c) for c in items]
        lines.append("")
    files = {"Components/Penpot/README.md": "\n".join(lines)}

    for category, items in by_cat.items():
        sub = [f"# Penpot — {category}", "",
               CATEGORY_INTRO[category], "",
               f"Snapshot `{HEAD_SHA}` ({HEAD_DATE}) in "
               "`~/workspace/penpot-local/`; index only, no source copied. "
               "Back to [../README.md](../README.md).", ""]
        sub += [entry_line(c) for c in items]
        sub.append("")
        files[f"Components/Penpot/{category}/README.md"] = "\n".join(sub)
    return files


def main():
    dry = "--dry-run" in sys.argv
    fetched = datetime.date.today().isoformat()
    manifest, total_files, total_bytes = build(fetched)
    files = render(manifest, total_files, total_bytes)
    files["docs/components-penpot.json"] = (
        json.dumps(manifest, indent=2, ensure_ascii=False) + "\n")
    for rel, text in files.items():
        for pat in SECRET_PATTERNS:
            if pat.search(text):
                sys.exit(f"secret-scan hit in {rel} "
                         f"(pattern {pat.pattern[:40]}...); aborting, "
                         "nothing written")
    print(f"Penpot index: {manifest['total']} entries, "
          f"categories={manifest['categories']}, clone {total_files} "
          f"files / {human(total_bytes)}, HEAD {HEAD_SHA}")
    for rel, text in files.items():
        print(f"  {'would write' if dry else 'write'} {rel} "
              f"({len(text)} chars)")
        if not dry:
            dest = os.path.join(OUT, rel)
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            with open(dest, "w", encoding="utf-8") as fh:
                fh.write(text)


if __name__ == "__main__":
    main()
