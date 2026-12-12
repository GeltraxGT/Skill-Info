#!/usr/bin/env python3
"""Pull the Inspo archive index into Skill-Info (Inspiration/Inspo/).

Data source (read as data only; nothing third-party is executed):
- The public catalogue JSON the inspo-mcp npm server itself fetches:
  https://0nme3pk5am3urwa9.public.blob.vercel-storage.com/catalogue/static-screens.json
  (default INSPO_CATALOGUE_URL in inspo-mcp@0.2.0, read from the tarball
  as text; the hosted MCP at https://inspomcp.dev/api/mcp serves the
  same archive — see ~/workspace/custom-connectors/custom.inspo/).

Writes (and nothing else):
- docs/inspo-manifest.json          machine-readable index, all sites
- Inspiration/Inspo/README.md       human index grouped by industry
- Inspiration/Inspo/daybridge-com.md detailed entry for the example site
- ~/workspace/Inspo-Local/thumbs/<site>.webp  one 384px preview per site
  (LOCAL ONLY: third-party screenshots never go into the public repo)

Usage: python3 scripts/pull-inspo.py [--no-images] [--local-dir DIR]
"""

import argparse
import collections
import concurrent.futures
import datetime
import json
import re
import sys
from pathlib import Path

import requests

CATALOGUE_URL = (
    "https://0nme3pk5am3urwa9.public.blob.vercel-storage.com"
    "/catalogue/static-screens.json"
)
USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
)
ROOT = Path(__file__).resolve().parent.parent
SECRET_RE = re.compile(
    r"(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}"
    r"|-----BEGIN [A-Z ]*PRIVATE KEY-----|xox[baprs]-[A-Za-z0-9-]{10,})"
)


def clean(text, limit=240):
    text = re.sub(r"\s+", " ", (text or "")).replace("|", "/").strip()
    return text[:limit].rstrip() + ("…" if len(text) > limit else "")


def primary_screen(screens, site_slug):
    for s in screens:
        if s["slug"] == site_slug:
            return s
    return screens[0]


def site_record(site_slug, screens):
    main = primary_screen(screens, site_slug)
    tags = main.get("tags") or {}
    industries = tags.get("industry") or ["untagged"]
    description = clean(main.get("northstar")) or clean(
        (main.get("description") or "").split("·")[0]
    )
    return {
        "slug": site_slug,
        "name": clean(main.get("title") or site_slug, 80),
        "category": industries[0],
        "path": "Inspiration/Inspo/README.md",
        "description": description,
        "dependencies": [],
        "url": main.get("sourceUrl"),
        "inspo_url": f"https://inspomcp.dev/sites/{site_slug}",
        "screens": len(screens),
        "page_types": sorted({s.get("pageType") for s in screens if s.get("pageType")}),
        "mode": main.get("mode"),
        "palette": main.get("palette") or [],
        "fonts": main.get("fonts") or [],
        "tech": main.get("tech") or [],
        "industries": industries,
        "styles": tags.get("style") or [],
        "vibes": tags.get("vibe") or [],
        "macrostructure": tags.get("macrostructure"),
        "captured_at": main.get("capturedAt"),
        "_thumb": thumb_url(main),
        "_main": main,
        "_screens": screens,
    }


def thumb_url(screen):
    variants = (screen.get("thumbVariants") or {}).get("webp") or []
    if variants:
        return variants[0]["url"]
    return screen.get("thumbUrl")


def write_checked(path, text):
    if SECRET_RE.search(text):
        raise SystemExit(f"secret-scan hit in {path}; refusing to write")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    print(f"wrote {path} ({len(text)} chars)")


def build_readme(records, categories, fetched, total_screens):
    lines = [
        "# Inspo — production-site design archive index",
        "",
        f"Index of the [Inspo](https://inspomcp.dev) archive: **{len(records)} "
        f"production sites / {total_screens} captured screens**, fetched "
        f"{fetched} from Inspo's public catalogue (the same data its MCP "
        "server serves at `https://inspomcp.dev/api/mcp`; connector: "
        "`custom.inspo`). Grouped by each site's primary industry tag. "
        "Palette = frequency-ranked colours from the capture; macro = named "
        "macrostructure of the landing screen.",
        "",
        "Screenshots are **not** in this repo (third-party work, reference "
        "only): each site links to its Inspo page, and local previews live "
        "outside the repo. Take composition and structure as inspiration; "
        "never lift assets, logos or copy. Refresh with "
        "`scripts/pull-inspo.py`. Machine-readable index: "
        "`docs/inspo-manifest.json`.",
        "",
        "## Categories",
        "",
        "| Industry | Sites |",
        "|---|---:|",
    ]
    for cat, count in sorted(categories.items(), key=lambda kv: -kv[1]):
        lines.append(f"| [{cat}](#{cat}) | {count} |")
    by_cat = collections.defaultdict(list)
    for r in records:
        by_cat[r["category"]].append(r)
    for cat in sorted(by_cat, key=lambda c: -len(by_cat[c])):
        lines += [
            "",
            f"## {cat}",
            "",
            "| Site | URL | Mode | Macro | Palette | Fonts | Screens |",
            "|---|---|---|---|---|---|---:|",
        ]
        for r in sorted(by_cat[cat], key=lambda r: r["slug"]):
            palette = " ".join(f"`{c}`" for c in r["palette"][:5])
            fonts = ", ".join(r["fonts"][:3])
            lines.append(
                f"| [{r['name']}]({r['inspo_url']}) | {r['url']} | "
                f"{r['mode'] or ''} | {r['macrostructure'] or ''} | "
                f"{palette} | {clean(fonts, 60)} | {r['screens']} |"
            )
    lines.append("")
    return "\n".join(lines)


def build_daybridge(record):
    main, screens = record["_main"], record["_screens"]
    ds = main.get("designSystem") or {}
    lines = [
        "# Daybridge — Inspo archive entry",
        "",
        f"- Site: {record['url']} · Inspo page: {record['inspo_url']} · "
        f"captured {record['captured_at']}",
        f"- Category: {record['category']} · mode: {record['mode']} · "
        f"macrostructure (landing): {record['macrostructure']}",
        f"- Styles: {', '.join(record['styles'])} · vibes: "
        f"{', '.join(record['vibes'])}",
        f"- Fonts: {', '.join(record['fonts'])} · tech: "
        f"{', '.join(record['tech']) or 'not detected'}",
        f"- Palette (landing, frequency-ranked): "
        + " ".join(f"`{c}`" for c in record["palette"]),
        "",
        "## What it is",
        "",
        "Daybridge is a calendar / day-planning SaaS product; its landing "
        "page sells bringing work and life together in one calendar. Inspo "
        f"captured {len(screens)} screens of it:",
        "",
        "| Screen | Page type | URL | Macro | Palette |",
        "|---|---|---|---|---|",
    ]
    for s in screens:
        tags = s.get("tags") or {}
        lines.append(
            f"| {clean(s.get('title'), 60)} | {s.get('pageType')} | "
            f"{s.get('sourceUrl')} | {tags.get('macrostructure') or ''} | "
            + " ".join(f"`{c}`" for c in (s.get("palette") or [])[:5])
            + " |"
        )
    lines += ["", "## Design notes (from Inspo's capture data)", ""]
    if main.get("northstar"):
        lines.append(f"- Northstar: {clean(main['northstar'], 300)}")
    if main.get("description"):
        lines.append(
            "- Description: "
            + clean((main["description"]).split("·")[0], 500)
        )
    if main.get("autopsy"):
        lines.append("- Fold autopsy: " + clean(main["autopsy"], 1200))
    ramp = ds.get("typeRamp") or []
    if ramp:
        lines += ["", "Type ramp (captured):", ""]
        for t in ramp:
            lines.append(
                f"- {t.get('role')}: {t.get('family')} {t.get('sizePx')}px "
                f"weight {t.get('weight')}, line-height {t.get('lineHeight')}"
            )
    if ds.get("spacingScale"):
        lines.append(
            f"\nSpacing scale (px): {ds['spacingScale']} · radius scale: "
            f"{ds.get('radiusScale')}"
        )
    lines += [
        "",
        "Soft pastel calendar tiles float on a muted grid canvas around a "
        "centered headline and a blue pill CTA — friendly, low-stress "
        "productivity positioning carried entirely by whitespace, rounded "
        "corners and the pastel-on-white palette, with InterVariable doing "
        "all the typographic work. Screenshot previews are local-only "
        "(`~/workspace/Inspo-Local/thumbs/daybridge-com.webp`); the design "
        "belongs to Daybridge — reference/inspiration only.",
        "",
    ]
    return "\n".join(lines)


def download_thumbs(records, local_dir):
    thumbs = local_dir / "thumbs"
    thumbs.mkdir(parents=True, exist_ok=True)
    session = requests.Session()
    session.headers["User-Agent"] = USER_AGENT
    todo = [
        r for r in records
        if r["_thumb"] and not (thumbs / f"{r['slug']}.webp").exists()
    ]

    def fetch(record):
        resp = session.get(record["_thumb"], timeout=60)
        resp.raise_for_status()
        (thumbs / f"{record['slug']}.webp").write_bytes(resp.content)
        return len(resp.content)

    done = failed = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        for fut in concurrent.futures.as_completed(
            pool.submit(fetch, r) for r in todo
        ):
            try:
                fut.result()
                done += 1
            except Exception as exc:  # keep going; report at the end
                failed += 1
                print(f"thumb failed: {exc}", file=sys.stderr)
    files = list(thumbs.glob("*.webp"))
    total = sum(f.stat().st_size for f in files)
    print(f"thumbs: {len(files)} files, {total} bytes "
          f"({done} new, {failed} failed) in {thumbs}")
    return len(files), total


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--no-images", action="store_true")
    parser.add_argument(
        "--local-dir", type=Path,
        default=Path.home() / "workspace" / "Inspo-Local",
    )
    args = parser.parse_args()

    resp = requests.get(
        CATALOGUE_URL, headers={"User-Agent": USER_AGENT}, timeout=180
    )
    resp.raise_for_status()
    screens = resp.json()
    by_site = collections.defaultdict(list)
    for s in screens:
        by_site[s["siteSlug"]].append(s)
    records = [site_record(slug, ss) for slug, ss in sorted(by_site.items())]
    categories = dict(
        sorted(
            collections.Counter(r["category"] for r in records).items(),
            key=lambda kv: -kv[1],
        )
    )
    fetched = datetime.date.today().isoformat()
    print(f"catalogue: {len(screens)} screens, {len(records)} sites")

    manifest = {
        "library": "Inspo",
        "source": "https://inspomcp.dev (catalogue: " + CATALOGUE_URL + ")",
        "license": (
            "Index/metadata only. Inspo's server code (inspo-mcp) is MIT; "
            "the archived sites, screenshots and copy belong to their "
            "respective owners and are reference/inspiration only — no "
            "screenshots are stored in this repo."
        ),
        "fetched": fetched,
        "total": len(records),
        "total_screens": len(screens),
        "categories": categories,
        "components": [
            {k: v for k, v in r.items() if not k.startswith("_")}
            for r in records
        ],
    }
    write_checked(
        ROOT / "docs" / "inspo-manifest.json",
        json.dumps(manifest, indent=1, ensure_ascii=False) + "\n",
    )
    write_checked(
        ROOT / "Inspiration" / "Inspo" / "README.md",
        build_readme(records, categories, fetched, len(screens)),
    )
    daybridge = next(r for r in records if r["slug"] == "daybridge-com")
    write_checked(
        ROOT / "Inspiration" / "Inspo" / "daybridge-com.md",
        build_daybridge(daybridge),
    )
    if not args.no_images:
        download_thumbs(records, args.local_dir)


if __name__ == "__main__":
    main()
