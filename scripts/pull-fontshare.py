#!/usr/bin/env python3
"""Pull all Fontshare families as data (never executed).

Downloads every family zip from the Fontshare API into a LOCAL-ONLY mirror
(~/workspace/Fonts-Local/Fontshare/<slug>/), then renders the public index
(Inspiration/Fonts/README.md) and manifest (docs/fonts-fontshare.json) in
this repo. 64/100 families are under the ITF Free Font License, which forbids
redistribution (including via a repository) — their binaries stay local-only.
The 36 SIL OFL 1.1 families ARE published into Inspiration/Fonts/<slug>/
(user decision 2026-12-12), licence file included per OFL terms.

Usage: python3 scripts/pull-fontshare.py [--force] [--workers N]
       [--local DIR]   (default ~/workspace/Fonts-Local/Fontshare,
                        or $FONTSHARE_LOCAL)
Re-runs skip families whose metadata.json + files are already present
(unless --force). Nothing downloaded is ever executed.
"""
import argparse
import collections
import concurrent.futures
import datetime
import gzip
import hashlib
import io
import json
import os
import re
import shutil
import sys
import time
import urllib.request
import zipfile
from pathlib import Path

API = "https://api.fontshare.com/v2/fonts"
DOWNLOAD = "https://api.fontshare.com/v2/fonts/download/{slug}"
CSS = "https://api.fontshare.com/v2/css?f[]={slug}@{codes}&display=swap"
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                    "Chrome/120 Safari/537.36"}
REPO = Path(__file__).resolve().parent.parent
LICENSE_NAMES = {"itf_ffl": "ITF Free Font License (FFL) v2.0",
                 "sil_ofl": "SIL Open Font License (OFL) 1.1"}
LICENSE_SUMMARY = (
    "Mixed per family: 64 families ITF Free Font License (FFL) v2.0 — free "
    "personal/commercial use incl. self-hosting, but font files may NOT be "
    "modified or redistributed (repository explicitly named), so binaries "
    "stay local-only; 36 families SIL OFL 1.1 — redistribution allowed with "
    "licence, published in Inspiration/Fonts/<slug>/ with License/OFL.txt. "
    "ITF families: index/metadata only here; download your own copy from "
    "Fontshare.")
MAGIC = {".woff2": [b"wOF2"], ".woff": [b"wOFF"],
         ".ttf": [b"\x00\x01\x00\x00", b"true", b"typ1"],
         ".otf": [b"OTTO", b"\x00\x01\x00\x00"]}


def fetch(url, tries=6):
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=90) as r:
                body = r.read()
            if body[:2] == b"\x1f\x8b":
                body = gzip.decompress(body)
            return body
        except Exception as e:  # flaky CDN: remote-closed etc.
            last = e
            time.sleep(min(2 ** i, 20))
    raise RuntimeError(f"fetch failed after {tries} tries: {url}: {last}")


def css_codes(fam):
    codes = sorted({s["weight"]["number"] for s in fam.get("styles") or []
                    if (s.get("weight") or {}).get("number")})
    return ",".join(str(c) for c in codes) or "400"


def description(fam):
    story = re.sub(r"\s+", " ", fam.get("story") or "").strip()
    if story:
        first = re.split(r"(?<=[.!?])\s", story)[0].strip()
        if 20 <= len(first) <= 240:
            return first
        return (story[:237].rsplit(" ", 1)[0] + "…") if len(story) > 240 else story
    tags = ", ".join(t["name"] for t in fam.get("font_tags") or [])
    return f"{fam['name']} — {fam.get('category') or 'font'} family" + (
        f" for {tags.lower()}." if tags else " from Fontshare.")


def verify_magic(path, data):
    ext = path.suffix.lower()
    if not data:
        return "empty file"
    if ext in MAGIC and data[:4] not in MAGIC[ext]:
        return f"bad magic {data[:4]!r} for {ext}"
    if ext == ".eot" and data[34:36] != b"LP":
        return "bad EOT magic"
    return None


def pull_family(fam, local, force):
    slug = fam["slug"]
    dest = local / slug
    meta_path = dest / "metadata.json"
    if not force and meta_path.exists():
        try:
            old = json.loads(meta_path.read_text())
            if old.get("files") and all(
                    (dest / f["path"]).exists() and (dest / f["path"]).stat().st_size == f["size"]
                    for f in old["files"]):
                return {"slug": slug, "skipped": True, "files": old["files"],
                        "formats": old.get("formats", {})}
        except Exception:
            pass
    blob = fetch(DOWNLOAD.format(slug=slug))
    if blob[:2] != b"PK":
        raise RuntimeError(f"{slug}: download is not a zip ({blob[:8]!r})")
    zf = zipfile.ZipFile(io.BytesIO(blob))
    dest.mkdir(parents=True, exist_ok=True)
    files, problems = [], []
    for info in zf.infolist():
        if info.is_dir():
            continue
        parts = Path(info.filename).parts
        rel = Path(*parts[1:]) if len(parts) > 1 and parts[0].endswith("_Complete") \
            else Path(info.filename)
        if rel.is_absolute() or ".." in rel.parts:
            problems.append(f"unsafe path skipped: {info.filename}")
            continue
        data = zf.read(info.filename)
        err = verify_magic(rel, data)
        if err:
            problems.append(f"{rel}: {err}")
            continue
        out = dest / rel
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(data)
        files.append({"path": str(rel), "size": len(data),
                      "sha256": hashlib.sha256(data).hexdigest()})
    if not any(f["path"].lower().endswith(".woff2") for f in files):
        problems.append("no woff2 in package")
    if not any("licen" in f["path"].lower() for f in files):
        problems.append("no licence file in package")
    formats = dict(sorted(collections.Counter(
        Path(f["path"]).suffix.lower().lstrip(".") for f in files).items()))
    meta = {
        "slug": slug, "name": fam["name"], "category": fam.get("category"),
        "version": fam.get("version"), "script": fam.get("script"),
        "license_type": fam.get("license_type"),
        "license": LICENSE_NAMES.get(fam.get("license_type"), fam.get("license_type")),
        "designers": [d.get("name") for d in fam.get("designers") or []],
        "publisher": (fam.get("publisher") or {}).get("name"),
        "tags": [t.get("name") for t in fam.get("font_tags") or []],
        "axes": fam.get("axes") or [],
        "styles": [{"label": (s.get("weight") or {}).get("label"),
                    "number": (s.get("weight") or {}).get("number"),
                    "weight": (s.get("weight") or {}).get("weight"),
                    "italic": s.get("is_italic"), "variable": s.get("is_variable"),
                    "cdn_file": ("https:" + s["file"]) if s.get("file", "").startswith("//")
                                else s.get("file")}
                   for s in fam.get("styles") or []],
        "description": description(fam),
        "css_import": f"@import url('{CSS.format(slug=slug, codes=css_codes(fam))}');",
        "download_url": DOWNLOAD.format(slug=slug),
        "page_url": f"https://www.fontshare.com/fonts/{slug}",
        "local_mirror": f"~/workspace/Fonts-Local/Fontshare/{slug}/",
        "zip_size": len(blob), "formats": formats, "files": files,
        "problems": problems,
        "fetched": datetime.date.today().isoformat(),
        "note": "LOCAL ONLY — do not publish/commit font binaries (ITF FFL "
                "forbids redistribution; see License/ in this folder).",
    }
    meta_path.write_text(json.dumps(meta, indent=1, ensure_ascii=False) + "\n")
    return {"slug": slug, "skipped": False, "files": files,
            "formats": formats, "problems": problems, "zip_size": len(blob)}


def publish_ofl(families, local, index_dir):
    """Copy SIL OFL families into the repo; prune anything else there."""
    published = {}
    keep = set()
    for fam in families:
        if fam.get("license_type") != "sil_ofl":
            continue
        slug = fam["slug"]; keep.add(slug)
        src, dest = local / slug, index_dir / slug
        if dest.exists():
            shutil.rmtree(dest)
        shutil.copytree(src, dest)
        meta_path = dest / "metadata.json"
        meta = json.loads(meta_path.read_text())
        meta["local_mirror"] = f"~/workspace/Fonts-Local/Fontshare/{slug}/"
        meta["repo_path"] = f"Inspiration/Fonts/{slug}/"
        meta["note"] = ("SIL OFL 1.1 — redistribution allowed with licence; "
                        "published in Skill-Info with License/OFL.txt.")
        meta_path.write_text(json.dumps(meta, indent=1, ensure_ascii=False) + "\n")
        n = sum(1 for _ in dest.rglob("*") if _.is_file())
        b = sum(_.stat().st_size for _ in dest.rglob("*") if _.is_file())
        published[slug] = {"files": n, "bytes": b}
    for child in index_dir.iterdir():
        if child.is_dir() and child.name not in keep:
            shutil.rmtree(child)
    return published


def render_index(families, results, fetched, published=None):
    total_styles = sum(len(f.get("styles") or []) for f in families)
    lines = [
        "# Fontshare fonts — index + 36 OFL families in repo", "",
        f"All {len(families)} families / {total_styles} styles from "
        "[Fontshare](https://www.fontshare.com) (Indian Type Foundry), "
        f"indexed {fetched} via `scripts/pull-fontshare.py`.", "",
        "> **64 families are index-only here.** They are under the "
        "**ITF Free Font License (FFL) v2.0**: free for personal/commercial "
        "use including self-hosting on your own site/app, but the font files "
        "may not be modified or redistributed — the licence explicitly names "
        "distribution \"through another font website, font library, "
        "marketplace, **repository**, download service…\". 36 families are "
        "**SIL OFL 1.1** (redistribution allowed with the licence) and are "
        "published in this folder as `Inspiration/Fonts/<slug>/` — complete "
        "package (OTF, variable TTF, WEB woff2/woff/eot/ttf + css, "
        "`License/OFL.txt`, `metadata.json`). For ITF families use the CSS "
        "import below (served by Fontshare's CDN) or download your own copy "
        "from the family page.", "",
        "Local mirror (this machine only, never publish): "
        "`~/workspace/Fonts-Local/Fontshare/<slug>/` — complete package per "
        "family (OTF, variable TTF, WEB woff2/woff/eot/ttf + css, "
        "`License/FFL.txt` or `License/OFL.txt`, `metadata.json`).", "",
        "CSS codes: weight number per style (400 regular, 401 italic, "
        "1/2 variable roman/italic where offered). "
        "`@import` must precede other CSS rules except `@charset`.", "",
    ]
    for fam in families:
        slug = fam["slug"]
        res = results.get(slug, {})
        styles = fam.get("styles") or []
        labels = ", ".join((s.get("weight") or {}).get("label") or "?" for s in styles)
        designers = ", ".join(d.get("name") for d in fam.get("designers") or []) or "—"
        publisher = (fam.get("publisher") or {}).get("name") or "—"
        axes = ", ".join(f"{a['name']} {a['range_left']:g}–{a['range_right']:g}"
                         for a in fam.get("axes") or []) or "none (static only)"
        lic = LICENSE_NAMES.get(fam.get("license_type"), fam.get("license_type"))
        lic_note = ("use freely, do not redistribute files" if fam.get("license_type") == "itf_ffl"
                    else "redistribution allowed with licence + copyright notice")
        lines += [
            f'<a id="{slug}"></a>', "",
            f"## {fam['name']}", "",
            description(fam), "",
            f"- **Category:** {fam.get('category') or '—'} · **Styles:** {len(styles)} ({labels})",
            f"- **Variable axes:** {axes}",
            f"- **Designer(s):** {designers} · **Publisher:** {publisher}",
            f"- **Licence:** {lic} — {lic_note}",
            f"- **Page:** https://www.fontshare.com/fonts/{slug} · "
            f"**Download (zip):** {DOWNLOAD.format(slug=slug)}",
            (f"- **In this repo:** `Inspiration/Fonts/{slug}/` "
             f"({(published or {}).get(slug, {}).get('files', '?')} files, OFL)"
             if fam.get("license_type") == "sil_ofl" else
             f"- **Local mirror only:** `~/workspace/Fonts-Local/Fontshare/{slug}/`"
             + (f" ({len(res.get('files', []))} files)" if res.get("files") else "")),
            "", "```css",
            f"@import url('{CSS.format(slug=slug, codes=css_codes(fam))}');",
            "```", "",
        ]
    return "\n".join(lines).rstrip() + "\n"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--workers", type=int, default=6)
    ap.add_argument("--local", default=os.environ.get(
        "FONTSHARE_LOCAL", str(Path.home() / "workspace/Fonts-Local/Fontshare")))
    args = ap.parse_args()
    local = Path(args.local).expanduser()
    local.mkdir(parents=True, exist_ok=True)

    data = json.loads(fetch(API))
    families = sorted(data["fonts"], key=lambda f: f["name"].lower())
    print(f"API: {data.get('count')} families (count_total={data.get('count_total')})")

    results, failed = {}, []
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as ex:
        futs = {ex.submit(pull_family, fam, local, args.force): fam["slug"]
                for fam in families}
        for fut in concurrent.futures.as_completed(futs):
            slug = futs[fut]
            try:
                results[slug] = fut.result()
                r = results[slug]
                print(f"{'skip' if r['skipped'] else 'ok  '} {slug}: "
                      f"{len(r['files'])} files {r['formats']}"
                      + (f" PROBLEMS {r['problems']}" if r.get("problems") else ""))
            except Exception as e:
                failed.append({"slug": slug, "error": str(e)})
                print(f"FAIL {slug}: {e}", file=sys.stderr)

    fetched = datetime.date.today().isoformat()
    (local / "README.md").write_text(
        "# Fontshare local mirror — DO NOT PUBLISH\n\n"
        "Complete Fontshare packages for local use only. ITF Free Font "
        "License families (64/100) forbid redistribution of the font files, "
        "including via a public repository. Public index: "
        "`skillInfor/Inspiration/Fonts/README.md`. Refresh: "
        "`skillInfor/scripts/pull-fontshare.py`.\n")

    index_dir = REPO / "Inspiration/Fonts"
    index_dir.mkdir(parents=True, exist_ok=True)
    published = publish_ofl(families, local, index_dir)
    print(f"published OFL families: {len(published)} "
          f"({sum(v['files'] for v in published.values())} files, "
          f"{sum(v['bytes'] for v in published.values())/1e6:.1f} MB)")
    (index_dir / "README.md").write_text(
        render_index(families, results, fetched, published))

    total_files = sum(len(r["files"]) for r in results.values())
    total_bytes = sum(f["size"] for r in results.values() for f in r["files"])
    manifest = {
        "library": "Fontshare",
        "source": "https://www.fontshare.com (API https://api.fontshare.com/v2/fonts)",
        "license": LICENSE_SUMMARY,
        "fetched": fetched,
        "total": len(families),
        "total_families": len(families),
        "total_styles": sum(len(f.get("styles") or []) for f in families),
        "counts": {
            "families": len(families),
            "styles": sum(len(f.get("styles") or []) for f in families),
            "variable_styles": sum(1 for f in families for s in f.get("styles") or []
                                   if s.get("is_variable")),
            "local_files": total_files,
            "local_bytes": total_bytes,
            "published_ofl_families": len(published),
            "published_ofl_files": sum(v["files"] for v in published.values()),
            "published_ofl_bytes": sum(v["bytes"] for v in published.values()),
        },
        "categories": dict(sorted(collections.Counter(
            f.get("category") for f in families).items())),
        "licenses": dict(sorted(collections.Counter(
            f.get("license_type") for f in families).items())),
        "local_mirror": "~/workspace/Fonts-Local/Fontshare/ (all 100 families; ITF FFL binaries local-only, 36 OFL families also published in Inspiration/Fonts/<slug>/)",
        "failed": failed,
        "components": [{
            "slug": f["slug"], "name": f["name"],
            "category": f.get("category"),
            "path": (f"Inspiration/Fonts/{f['slug']}/"
                     if f.get("license_type") == "sil_ofl"
                     else f"Inspiration/Fonts/README.md#{f['slug']}"),
            "description": description(f),
            "dependencies": [],
        } for f in families],
    }
    (REPO / "docs/fonts-fontshare.json").write_text(
        json.dumps(manifest, indent=1, ensure_ascii=False) + "\n")
    print(json.dumps({k: manifest[k] for k in
                      ("total_families", "total_styles", "counts", "licenses", "failed")},
                     indent=1))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
