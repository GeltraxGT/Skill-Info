import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { source } from "@/lib/source";

const BASE_URL = "https://prototyper-ui.com";
const APP_DIR = path.join(process.cwd(), "app");
const DOCS_DIR = path.join(process.cwd(), "content", "docs");
const SITEMAP_FILE = path.join(APP_DIR, "sitemap.ts");
const REDIRECTED_DOCS = new Set(["introduction"]);

function getFileLastModified(filePath: string): Date | null {
  try {
    return fs.statSync(filePath).mtime;
  } catch {
    return null;
  }
}

function getLatestLastModified(filePaths: Array<string | null>): Date {
  const dates = filePaths
    .filter((filePath): filePath is string => Boolean(filePath))
    .map((filePath) => getFileLastModified(filePath))
    .filter((date): date is Date => date instanceof Date);

  return (
    dates.sort((a, b) => b.getTime() - a.getTime())[0] ??
    getFileLastModified(SITEMAP_FILE) ??
    new Date("2026-03-17T00:00:00.000Z")
  );
}

function resolveDocsFilePath(slugs: string[]): string | null {
  const slugPath = slugs.join("/");

  for (const candidate of [
    path.join(DOCS_DIR, `${slugPath}.mdx`),
    path.join(DOCS_DIR, slugPath, "index.mdx"),
  ]) {
    if (fs.existsSync(candidate)) return candidate;
  }

  return null;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = source.getPages();
  const sitemapPages = pages.filter(
    (page) => !REDIRECTED_DOCS.has(page.slugs.join("/")),
  );

  const componentPages = sitemapPages
    .filter((page) => page.slugs[0] === "components")
    .map((page) => ({
      url: `${BASE_URL}${page.url}`,
      lastModified: getLatestLastModified([resolveDocsFilePath(page.slugs)]),
      priority: 0.9 as const,
    }));

  const otherDocPages = sitemapPages
    .filter((page) => page.slugs[0] !== "components")
    .map((page) => ({
      url: `${BASE_URL}${page.url}`,
      lastModified: getLatestLastModified([resolveDocsFilePath(page.slugs)]),
      priority: 0.7 as const,
    }));

  const skillIds = [
    "prototyper-ui",
    "animate-ui",
    "create-component",
    "build-primitive",
  ];

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: getLatestLastModified([
        path.join(APP_DIR, "page.tsx"),
        path.join(APP_DIR, "layout.tsx"),
      ]),
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/gallery`,
      lastModified: getLatestLastModified([
        path.join(APP_DIR, "gallery", "page.tsx"),
        path.join(APP_DIR, "gallery", "layout.tsx"),
      ]),
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/design`,
      lastModified: getLatestLastModified([
        path.join(APP_DIR, "design", "page.tsx"),
        path.join(APP_DIR, "design", "layout.tsx"),
      ]),
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/skills`,
      lastModified: getLatestLastModified([
        path.join(APP_DIR, "skills", "page.tsx"),
      ]),
      priority: 0.7,
    },
    ...skillIds.map((id) => ({
      url: `${BASE_URL}/skills/${id}`,
      lastModified: getLatestLastModified([
        path.join(APP_DIR, "skills", "[id]", "page.tsx"),
      ]),
      priority: 0.6 as const,
    })),
    {
      url: `${BASE_URL}/compose/catalog`,
      lastModified: getLatestLastModified([
        path.join(APP_DIR, "compose", "catalog", "page.tsx"),
      ]),
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/compose/playground`,
      lastModified: getLatestLastModified([
        path.join(APP_DIR, "compose", "playground", "page.tsx"),
      ]),
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/compose/chat`,
      lastModified: getLatestLastModified([
        path.join(APP_DIR, "compose", "chat", "page.tsx"),
      ]),
      priority: 0.6,
    },
  ];

  return [...staticPages, ...componentPages, ...otherDocPages];
}
