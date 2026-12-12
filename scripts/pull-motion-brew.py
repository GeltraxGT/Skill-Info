#!/usr/bin/env python3
"""Pull all Motion Brew components into ~/workspace/skillInfor/Components/Motion-Brew/.

Fetches the catalogue from the public Motion Brew MCP server
(https://motion-brew.com/mcp, no key, read-only) as data:
list_components for the catalogue, then get_component with files="single"
for each component's self-contained .tsx source, usage and props.

Safety: nothing fetched here is executed, and no install command from a
tool result is ever run. Source files are secret-scanned before writing;
a file with a real-looking secret is excluded and reported (values are
never printed).

Layout written:
  Components/Motion-Brew/<Category>/<slug>/<slug>.tsx   exact source as fetched
  Components/Motion-Brew/<Category>/<slug>/README.md    description, props, usage
  Components/Motion-Brew/<Category>/<slug>/metadata.json
  Components/Motion-Brew/README.md                      index + setup
  Components/Motion-Brew/LICENSE-Motion-Brew.md         MIT attribution
  docs/components-motion-brew.json             machine-readable inventory

Categories: the MCP list carries no category field, so the mapping below
mirrors the site's own category lists (motion-brew.com bundle, read
2026-12-12; counts Cards 33, Forms 12, Navigation 9, Buttons 7, Charts 14,
Text 10, Galleries 7, Backgrounds 7, Feedback 2 = 101). An unknown new
slug falls back to Cards, exactly like the site, and is reported.

Usage: python3 scripts/pull-motion-brew.py [--dry-run]
Then:  python3 scripts/build-library.py   (refreshes know.md + README.md)
"""
import datetime
import json
import os
import re
import shutil
import sys
import time

import requests

HOME = os.path.expanduser("~")
OUT = os.path.join(HOME, "workspace", "skillInfor")
COMPONENTS = os.path.join(OUT, "Components", "Motion-Brew")
ENDPOINT = "https://motion-brew.com/mcp"
USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
)

CATEGORIES = {
    "Cards": "testimonial-stack profile-card bill-list recap-card brand-bridge "
             "flux-card aura-card pricing-card liquid-card team-member-card "
             "roadmap-card contour-feature-card gradient-card integration-hub "
             "pixel-feature-card column-card score-card metal-card-stack "
             "contact-card decay-card liquid-metal-card reaction-card "
             "event-card add-card booking-card orbit-card globe-card "
             "avatar-testimonial rolling-card-stack particle-card wallet-card "
             "tilt-card team-morph".split(),
    "Forms": "search-modal message-composer otp-code auth-card file-drop "
             "voice-prompt amount-slider prompt-input payment-form verify-flow "
             "morph-search rolling-stepper".split(),
    "Navigation": "tab-bar account-menu liquid-tabs sidebar-nav context-menu "
                  "profile-menu pill-tabs action-menu blur-accordion".split(),
    "Buttons": "bell-toggle slide-commit download-button receipt-button "
               "fuse-button magnetic-button hold-to-confirm".split(),
    "Charts": "mix-chart activity-grid channel-mix device-traffic range-chart "
              "deploy-streak usage-ring quota-gauge growth-stream metric-split "
              "spending-meter goal-gauge month-calendar calendar-agenda".split(),
    "Text": "blur-text flip-words gradient-text highlight-text rotating-text "
            "shimmer-text annotation-text backspace-text binary-text "
            "wave-text".split(),
    "Galleries": "duo-flip project-index prism-carousel tilt-carousel "
                 "depth-carousel ribbon-gallery infinite-gallery".split(),
    "Backgrounds": "prism-flow spatial-gallery pixel-blast contour-lines "
                   "pixel-scroll magnetic-flow gravity-tag-pile".split(),
    "Feedback": "toast-stack privacy-banner".split(),
}
CATEGORY_OF = {slug: cat for cat, slugs in CATEGORIES.items() for slug in slugs}
CATEGORY_INTRO = {
    "Cards": "Pricing, profile, feature, wallet and testimonial cards that tilt, morph and answer the pointer.",
    "Forms": "Inputs, sliders, OTP codes, file drops, sign in and prompt boxes with feedback on every press, keystroke and drop.",
    "Navigation": "Tab bars, menus, sidebars and accordions that glide between states and guide the eye.",
    "Buttons": "Magnetic, hold to confirm, slide to commit and download buttons with springy presses and states that change in place.",
    "Charts": "Gauges, rings, streams, calendars and metric cards that draw themselves in and answer the pointer.",
    "Text": "Headlines and labels that blur in, flip, shimmer, rotate, type out and wave, word by word or letter by letter.",
    "Galleries": "Carousels and image galleries that slide, tilt, spin and fan out with real physics.",
    "Backgrounds": "WebGL light, pixel fields, contour lines and magnetic flows that move behind your content.",
    "Feedback": "Toast stacks and banners that arrive, stack and leave without getting in the way.",
}

SECRET_PATTERNS = [
    ("private-key", re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----")),
    ("github-token", re.compile(r"\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{30,}\b")),
    ("github-pat", re.compile(r"\bgithub_pat_[A-Za-z0-9_]{30,}\b")),
    ("openai-key", re.compile(r"\bsk-(?:proj-)?[A-Za-z0-9_-]{32,}\b")),
    ("anthropic-key", re.compile(r"\bsk-ant-[A-Za-z0-9_-]{32,}\b")),
    ("aws-access-key", re.compile(r"\b(?:AKIA|ASIA)[0-9A-Z]{16}\b")),
    ("slack-token", re.compile(r"\bxox[baprs]-[A-Za-z0-9-]{20,}\b")),
    ("google-api-key", re.compile(r"\bAIza[0-9A-Za-z_-]{35}\b")),
    ("stripe-key", re.compile(r"\b[rs]k_(?:live|test)_[0-9A-Za-z]{24,}\b")),
    ("jwt", re.compile(r"\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}\b")),
    ("bearer-token", re.compile(r"(?i)\bbearer\s+[A-Za-z0-9._~+/=-]{40,}")),
]
GENERIC_ASSIGN = re.compile(
    r"(?i)\b(api[_-]?key|secret|token|password|passwd|private[_-]?key|"
    r"access[_-]?key|client[_-]?secret)\b\s*[:=]\s*['\"]([^'\"]{16,})['\"]")
PLACEHOLDER_HINTS = (
    "example", "your", "xxx", "placeholder", "<", "${", "process.env",
    "changeme", "change-me", "dummy", "sample", "redacted", "test",
    "fake", "insert", "replace", "todo", "none", "null", "undefined",
    "os.environ", "getenv", "env.", "...", "123456", "abcdef",
)


def secret_scan(text):
    """Return a pattern label if a real-looking secret is present."""
    for label, pattern in SECRET_PATTERNS:
        if pattern.search(text):
            return label
    for match in GENERIC_ASSIGN.finditer(text):
        value = match.group(2)
        low = value.lower()
        if any(hint in low for hint in PLACEHOLDER_HINTS):
            continue
        # Real secrets are single high-entropy tokens. Sentences and error
        # messages assigned to password/token fields (auth-card ships two)
        # are not secrets: require no whitespace, token charset, >=20
        # chars, letters+digits, and decent character variety. Same rule
        # as scripts/build-library.py.
        if len(value) < 20 or re.search(r"\s", value):
            continue
        if not re.fullmatch(r"[A-Za-z0-9_\-+/=.]+", value):
            continue
        if not (re.search(r"[A-Za-z]", value) and re.search(r"[0-9]", value)):
            continue
        if len(set(value)) < 10:
            continue
        return "generic-assignment:" + match.group(1).lower()
    return None


class Mcp:
    """Minimal read-only MCP client. Retries reads only, with backoff."""

    def __init__(self):
        self.session = requests.Session()
        self.session.headers.update({
            "Accept": "application/json, text/event-stream",
            "Content-Type": "application/json",
            "User-Agent": USER_AGENT,
            "MCP-Protocol-Version": "2025-03-26",
        })
        self.sequence = 0

    def rpc(self, method, params):
        last = None
        for attempt in range(5):
            self.sequence += 1
            body = {"jsonrpc": "2.0", "id": self.sequence,
                    "method": method, "params": params}
            try:
                response = self.session.post(
                    ENDPOINT, json=body, timeout=60, allow_redirects=False)
                if response.status_code == 200:
                    payload = response.json()
                    if "error" in payload:
                        raise RuntimeError(f"MCP error on {method}")
                    return payload["result"]
                last = RuntimeError(f"HTTP {response.status_code} on {method}")
            except (requests.RequestException, ValueError) as exc:
                last = exc
            time.sleep(2 * (attempt + 1))
        raise RuntimeError(f"{method} failed after retries: {last}")

    def initialize(self):
        result = self.rpc("initialize", {
            "protocolVersion": "2025-03-26", "capabilities": {},
            "clientInfo": {"name": "skillinfor-pull", "version": "1"}})
        self.server = result.get("serverInfo", {})
        try:
            self.session.post(
                ENDPOINT, timeout=30, allow_redirects=False,
                json={"jsonrpc": "2.0", "method": "notifications/initialized",
                      "params": {}})
        except requests.RequestException:
            pass  # stateless server; notification is best-effort

    def tool(self, name, arguments):
        result = self.rpc("tools/call", {"name": name, "arguments": arguments})
        if result.get("isError"):
            raise RuntimeError(f"tool {name} returned isError")
        return result["content"][0]["text"]


def parse_component(slug, text):
    """Split a get_component Markdown result into metadata + source."""
    header = re.match(r"#\s+(.+?)\s+\(`" + re.escape(slug) + r"`\)\s*\n", text)
    name = header.group(1).strip() if header else slug
    rest = text[header.end():] if header else text
    trigger = re.search(r"^- \*\*Trigger:\*\*\s*(.+)$", rest, re.M)
    description = rest[:trigger.start()].strip() if trigger else ""
    engine = re.search(r"^- \*\*Engine:\*\*\s*(.+)$", rest, re.M)
    packages = re.search(r"^- \*\*npm packages:\*\*\s*(.+)$", rest, re.M)
    install = re.search(r"```bash\n(npm i [^\n]+)\n```", rest)
    source_match = re.search(
        r"### components/" + re.escape(slug) + r"\.tsx\s*\n+```tsx\n(.*?)\n```",
        rest, re.S)
    if not source_match:
        raise RuntimeError(f"{slug}: source block not found in result")
    source = source_match.group(1) + "\n"
    usage = re.search(r"^## Usage\s*\n(.*?)(?=^## |\Z)", rest, re.M | re.S)
    props = re.search(r"^## Props\s*\n(.*?)(?=^## |\Z)", rest, re.M | re.S)
    return {
        "name": name,
        "description": description,
        "trigger": trigger.group(1).strip() if trigger else "",
        "engine": engine.group(1).strip() if engine else "",
        "npm_packages": [p.strip() for p in
                         (packages.group(1).split(",") if packages else [])
                         if p.strip()],
        "install_command": install.group(1).strip() if install else "",
        "usage": usage.group(1).strip() if usage else "",
        "props": props.group(1).strip() if props else "",
        "source": source,
    }


def component_readme(meta):
    lines = [f"# {meta['name']} (`{meta['slug']}`)\n"]
    if meta["description"]:
        lines.append(meta["description"] + "\n")
    lines.append(f"- **Category:** {meta['category']}")
    if meta["trigger"]:
        lines.append(f"- **Trigger:** {meta['trigger']}")
    if meta["engine"]:
        lines.append(f"- **Engine:** {meta['engine']}")
    if meta["npm_packages"]:
        lines.append("- **npm packages:** " + ", ".join(meta["npm_packages"]))
    lines.append(f"- **Source:** {meta['source_url']}")
    lines.append(f"- **Fetched:** {meta['fetched']} via the Motion Brew MCP "
                 "server (`get_component`, files=\"single\")\n")
    lines.append("## Install\n")
    lines.append("Copy `" + meta["slug"] + ".tsx` from this folder into your "
                 "project's components folder. It is one self-contained file: "
                 "its animated icons and the `cn()` helper are inside. "
                 "Needs React 18 or 19 and Tailwind CSS v4.\n")
    if meta["install_command"]:
        lines.append("Install its packages (as documented by Motion Brew):\n")
        lines.append("```bash\n" + meta["install_command"] + "\n```\n")
    if meta["usage"]:
        lines.append("## Usage\n")
        lines.append(meta["usage"] + "\n")
    if meta["props"]:
        lines.append("## Props\n")
        lines.append(meta["props"] + "\n")
    lines.append("## License\n")
    lines.append("MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). "
                 "Keep the license notice at the top of the `.tsx` file. "
                 "Sample images in the file are Unsplash placeholders from "
                 "the demo; replace them with your own through props.\n")
    return "\n".join(lines)


def components_readme(manifest):
    counts = manifest["categories"]
    lines = ["# Motion Brew components\n"]
    lines.append(
        f"**{manifest['total']} animated React components** from "
        "[Motion Brew](https://motion-brew.com), pulled "
        f"{manifest['fetched']} through its public MCP server "
        "(`https://motion-brew.com/mcp`) and arranged by category. Each "
        "component is one self-contained `.tsx` file with its animated "
        "icons and `cn()` helper inside, plus a README (props, usage, "
        "packages) and `metadata.json` beside it.\n")
    lines.append("## Setup\n")
    lines.append(
        "- **React 18 or 19** in any setup (Vite, Next.js, Remix, Astro "
        "islands). Files start with `\"use client\"`, so they work in the "
        "Next.js App Router as-is.\n"
        "- **Tailwind CSS v4** (`tailwindcss` with `@tailwindcss/vite` or "
        "`@tailwindcss/postcss`, plus `@import \"tailwindcss\";` in the main "
        "CSS). If component files live outside the folders Tailwind scans, "
        "add an `@source` line for them.\n"
        "- **Per-component npm packages** are listed in each README, "
        "commonly `motion`, `clsx` and `tailwind-merge`, with some "
        "components adding `gsap` or `three`.\n"
        "- A few components put a `dark` class on themselves; add "
        "`@custom-variant dark (&:where(.dark, .dark *));` to the CSS for "
        "those. Every component honours `prefers-reduced-motion`; keep "
        "those checks when editing.\n")
    lines.append("## Use a component\n")
    lines.append(
        "Copy `Components/Motion-Brew/<Category>/<slug>/<slug>.tsx` into your project's "
        "components folder, install the packages its README names, and wire "
        "it up from the usage example in that README. Sample Unsplash "
        "images in the files are demo placeholders; pass your own images "
        "through props.\n")
    lines.append("## MCP connection\n")
    lines.append(
        "Muse reaches the live catalogue through the `custom.motion-brew` "
        "connector (`~/workspace/custom-connectors/custom.motion-brew/`), a "
        "public read-only MCP endpoint with five tools: `search_components`, "
        "`list_components`, `get_component`, `get_install_plan`, "
        "`get_setup`. Refresh this folder anytime with "
        "`python3 scripts/pull-motion-brew.py`, then "
        "`python3 scripts/build-library.py` to refresh `know.md`.\n")
    lines.append("## Index\n")
    for cat in CATEGORIES:
        items = [c for c in manifest["components"] if c["category"] == cat]
        lines.append(f"### {cat} ({counts[cat]})\n")
        lines.append(CATEGORY_INTRO[cat] + "\n")
        lines.append("| Component | Slug | Engine | Packages | What it does |")
        lines.append("|---|---|---|---|---|")
        for c in items:
            blurb = c["blurb"].replace("|", "\\|")
            lines.append(
                f"| [{c['name']}]({cat}/{c['slug']}/) | `{c['slug']}` | "
                f"{c['engine']} | {', '.join(c['npm_packages'])} | {blurb} |")
        lines.append("")
    lines.append("## License\n")
    lines.append(
        "MIT License, Copyright (c) 2026 Md Eftakher. See "
        "[LICENSE-Motion-Brew.md](LICENSE-Motion-Brew.md). Animated icons "
        "are adapted from lucide-animated (MIT) with Lucide icon shapes "
        "(ISC); each file carries its notices at the top.\n")
    return "\n".join(lines)


LICENSE_TEXT = """# Motion Brew license

The components in this folder come from [Motion Brew](https://motion-brew.com)
by Md Eftakher, fetched through its public MCP server. Each `.tsx` file
carries this notice at the top; keep it in copies.

MIT License

Copyright (c) 2026 Md Eftakher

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

Animated icons inside the files are adapted from
[lucide-animated](https://lucide-animated.com), MIT License, Copyright (c)
2024-2026 pqoqubbw. Icon shapes are from [Lucide](https://lucide.dev), ISC
License. Sample images are Unsplash placeholders from the Motion Brew demo,
not part of the licensed code; replace them with your own.
"""


def main():
    dry = "--dry-run" in sys.argv
    fetched = datetime.date.today().isoformat()
    mcp = Mcp()
    mcp.initialize()
    print(f"server: {mcp.server.get('name')} {mcp.server.get('version')}")
    catalogue = json.loads(mcp.tool("list_components", {}))
    items = catalogue["components"]
    print(f"catalogue: {catalogue.get('count')} components, {len(items)} listed")

    unknown = [c["slug"] for c in items if c["slug"] not in CATEGORY_OF]
    if unknown:
        print(f"WARNING unknown slugs fall back to Cards: {unknown}")

    entries = []
    excluded = []
    for index, item in enumerate(items, 1):
        slug = item["slug"]
        category = CATEGORY_OF.get(slug, "Cards")
        text = mcp.tool("get_component", {"slug": slug, "files": "single"})
        parsed = parse_component(slug, text)
        hit = secret_scan(parsed["source"]) or secret_scan(text)
        if hit:
            excluded.append({"slug": slug, "reason": f"secret-scan:{hit}"})
            print(f"[{index}/{len(items)}] {slug} EXCLUDED secret-scan:{hit}")
            continue
        meta = {
            "slug": slug,
            "name": parsed["name"],
            "category": category,
            "path": f"Components/Motion-Brew/{category}/{slug}",
            "blurb": item.get("blurb", ""),
            "description": parsed["description"],
            "trigger": parsed["trigger"] or item.get("trigger", ""),
            "engine": parsed["engine"] or item.get("engine", ""),
            "npm_packages": parsed["npm_packages"],
            "install_command": parsed["install_command"],
            "source_url": f"https://motion-brew.com/components/{slug}",
            "fetched": fetched,
            "source_bytes": len(parsed["source"].encode()),
            "license": "MIT (Md Eftakher)",
        }
        entries.append((meta, parsed))
        print(f"[{index}/{len(items)}] {category}/{slug} "
              f"{meta['source_bytes']} bytes")

    counts = {cat: sum(1 for m, _ in entries if m["category"] == cat)
              for cat in CATEGORIES}
    manifest = {
        "library": "Motion Brew",
        "license": "MIT",
        "generated": "scripts/pull-motion-brew.py",
        "source": "https://motion-brew.com/mcp",
        "server": mcp.server,
        "fetched": fetched,
        "total": len(entries),
        "categories": counts,
        "total_source_bytes": sum(m["source_bytes"] for m, _ in entries),
        "excluded": excluded,
        "components": [m for m, _ in entries],
    }
    print(json.dumps({k: manifest[k] for k in
                      ("total", "categories", "total_source_bytes",
                       "excluded")}, indent=2))
    if dry:
        print("dry-run: nothing written")
        return

    if os.path.isdir(COMPONENTS):
        shutil.rmtree(COMPONENTS)
    for meta, parsed in entries:
        folder = os.path.join(OUT, meta["path"])
        os.makedirs(folder, exist_ok=True)
        with open(os.path.join(folder, meta["slug"] + ".tsx"), "w") as fh:
            fh.write(parsed["source"])
        with open(os.path.join(folder, "README.md"), "w") as fh:
            fh.write(component_readme({**meta, "usage": parsed["usage"],
                                       "props": parsed["props"]}))
        with open(os.path.join(folder, "metadata.json"), "w") as fh:
            json.dump(meta, fh, indent=1)
            fh.write("\n")
    with open(os.path.join(COMPONENTS, "README.md"), "w") as fh:
        fh.write(components_readme(manifest))
    with open(os.path.join(COMPONENTS, "LICENSE-Motion-Brew.md"), "w") as fh:
        fh.write(LICENSE_TEXT)
    os.makedirs(os.path.join(OUT, "docs"), exist_ok=True)
    with open(os.path.join(OUT, "docs", "components-motion-brew.json"), "w") as fh:
        json.dump(manifest, fh, indent=1)
        fh.write("\n")
    print("wrote Components/Motion-Brew/, docs/components-motion-brew.json")


if __name__ == "__main__":
    main()
