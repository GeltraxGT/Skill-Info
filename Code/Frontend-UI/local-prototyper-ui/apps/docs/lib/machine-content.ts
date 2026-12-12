import fs from "node:fs";
import path from "node:path";
import type { MachineDoc } from "@prototyperco/machine-mode/server";
import {
  getComponentNames,
  getLLMComponentText,
  getLLMText,
  SITE_URL,
} from "@/lib/get-llm-text";
import {
  normalizeWebsitePathname,
  toMachineEndpointPath,
} from "@/lib/machine-paths";

const MACHINE_CONTENT_DIR = path.join(process.cwd(), "content/machine");

type MachineContentType = "docs" | "curated" | "fallback";

interface ParsedFrontmatter {
  title?: string;
  description?: string;
}

function parseFrontmatter(raw: string): {
  frontmatter: ParsedFrontmatter;
  content: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { frontmatter: {}, content: raw.trim() };

  const frontmatter: ParsedFrontmatter = {};
  for (const line of match[1].split("\n")) {
    const kvMatch = line.trim().match(/^(\w[\w-]*)\s*:\s*(.*)$/);
    if (!kvMatch) continue;

    const key = kvMatch[1];
    const value = kvMatch[2].trim();
    if (key === "title") frontmatter.title = value;
    if (key === "description") frontmatter.description = value;
  }

  return { frontmatter, content: raw.slice(match[0].length).trim() };
}

function extractTitleFromMarkdown(content: string): string | undefined {
  const match = content.match(/^#\s+(.+)$/m);
  return match?.[1]?.trim();
}

function toAbsoluteUrl(pathname: string): string {
  const normalized = normalizeWebsitePathname(pathname);
  return `${SITE_URL}${normalized}`;
}

function resolveDocsMachineDoc(pathname: string): MachineDoc | null {
  if (pathname !== "/docs" && !pathname.startsWith("/docs/")) {
    return null;
  }

  const componentNames = new Set(getComponentNames());
  const docsSlug = pathname.replace(/^\/docs\/?/, "") || "index";
  const docsParts = docsSlug.split("/").filter(Boolean);

  let content: string;
  if (
    docsParts.length === 2 &&
    docsParts[0] === "components" &&
    componentNames.has(docsParts[1])
  ) {
    content = getLLMComponentText(docsParts[1]);
  } else {
    content = getLLMText(docsSlug);
  }

  const title = extractTitleFromMarkdown(content) ?? `Docs: ${docsSlug}`;

  return {
    pathname,
    title,
    sourceUrl: toAbsoluteUrl(pathname),
    content,
    contentType: "docs",
    generatedAt: new Date().toISOString(),
  };
}

function resolveCuratedRelativePath(pathname: string): string | null {
  if (pathname === "/") return "home.md";
  if (pathname === "/gallery") return "gallery.md";
  if (pathname === "/design") return "design.md";
  if (pathname === "/skills") return "skills.md";
  if (pathname === "/compose") return "compose.md";

  if (pathname.startsWith("/skills/")) {
    const parts = pathname.split("/").filter(Boolean);
    if (parts.length === 2) {
      return `skills/${parts[1]}.md`;
    }
  }

  return null;
}

function resolveCuratedMachineDoc(pathname: string): MachineDoc | null {
  const relativePath = resolveCuratedRelativePath(pathname);
  if (!relativePath) return null;

  const fullPath = path.join(MACHINE_CONTENT_DIR, relativePath);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf-8");
  const { frontmatter, content } = parseFrontmatter(raw);

  const title =
    frontmatter.title ??
    extractTitleFromMarkdown(content) ??
    `Machine View ${pathname}`;

  return {
    pathname,
    title,
    sourceUrl: toAbsoluteUrl(pathname),
    content,
    contentType: "curated",
    generatedAt: new Date().toISOString(),
  };
}

function buildFallbackMachineDoc(pathname: string): MachineDoc {
  const content = [
    `# Machine Content Not Available`,
    ``,
    `No curated machine content is available for \`${pathname}\`.`,
    ``,
    `## Next Steps`,
    `- Human page: ${toAbsoluteUrl(pathname)}`,
    `- Machine index: ${SITE_URL}/machine.txt`,
    `- Docs LLM index: ${SITE_URL}/llms.txt`,
  ].join("\n");

  return {
    pathname,
    title: "Machine Content Not Available",
    sourceUrl: toAbsoluteUrl(pathname),
    content,
    contentType: "fallback",
    generatedAt: new Date().toISOString(),
  };
}

export function resolveMachineDocByPathname(pathname: string): MachineDoc {
  const normalized = normalizeWebsitePathname(pathname);

  return (
    resolveDocsMachineDoc(normalized) ??
    resolveCuratedMachineDoc(normalized) ??
    buildFallbackMachineDoc(normalized)
  );
}

function getSkillMachineRoutes(): string[] {
  const skillsDir = path.join(MACHINE_CONTENT_DIR, "skills");
  if (!fs.existsSync(skillsDir)) return [];

  return fs
    .readdirSync(skillsDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => `/skills/${file.replace(/\.md$/, "")}`)
    .sort();
}

export function getKnownMachineRoutes(): string[] {
  return [
    "/",
    "/gallery",
    "/design",
    "/skills",
    "/compose",
    ...getSkillMachineRoutes(),
  ];
}

export function buildMachineIndexText(): string {
  const curatedRoutes = getKnownMachineRoutes();

  const lines = [
    "# Prototyper UI — Machine Index",
    "",
    "> Full-page machine mode endpoint index.",
    "",
    "## URL Contract",
    `- Human mode: ${SITE_URL}/<path>`,
    `- Machine mode: ${SITE_URL}/<path>?view=machine`,
    `- Rendered mode: ${SITE_URL}/<path>?view=machine&format=rendered`,
    `- Raw mode: ${SITE_URL}/<path>?view=machine&format=raw`,
    "",
    "## Raw Machine Endpoint",
    `- Format: ${SITE_URL}/machine/<pathname>`,
    `- Root path: ${SITE_URL}/machine/index`,
    "",
    "## Curated Site Routes",
  ];

  for (const route of curatedRoutes) {
    lines.push(`- ${route} -> ${SITE_URL}${toMachineEndpointPath(route)}`);
  }

  lines.push(
    "",
    "## Docs Coverage",
    `- Docs index: ${SITE_URL}/machine/docs`,
    `- Any docs page: ${SITE_URL}/machine/docs/components/button`,
    "",
    "## Existing LLM Endpoints",
    `- ${SITE_URL}/llms.txt`,
    `- ${SITE_URL}/llms-full.txt`,
    `- ${SITE_URL}/llms-components.txt`,
    `- ${SITE_URL}/llms/{slug}`,
  );

  return lines.join("\n");
}
