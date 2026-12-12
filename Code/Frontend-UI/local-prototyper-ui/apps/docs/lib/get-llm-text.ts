import fs from "node:fs";
import path from "node:path";
import { registry } from "@/registry/registry";

const DOCS_DIR = path.join(process.cwd(), "content/docs");
const REGISTRY_DIR = path.join(process.cwd(), "registry");
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://prototyper-ui.com";
export const BASE_URL = `${SITE_URL}/docs`;

function resolveDocsFilePath(slug: string): string | null {
  for (const candidate of [
    path.join(DOCS_DIR, `${slug}.mdx`),
    path.join(DOCS_DIR, slug, "index.mdx"),
  ]) {
    if (fs.existsSync(candidate)) return candidate;
  }

  return null;
}

// ---------------------------------------------------------------------------
// Frontmatter parser (no gray-matter dependency)
// ---------------------------------------------------------------------------

interface Frontmatter {
  title: string;
  description: string;
  links?: { source?: string; baseui?: string };
  [key: string]: string | { source?: string; baseui?: string } | undefined;
}

function parseFrontmatter(raw: string): {
  frontmatter: Frontmatter;
  content: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    return {
      frontmatter: { title: "", description: "" },
      content: raw,
    };
  }

  const frontmatter: Record<
    string,
    string | { source?: string; baseui?: string }
  > = {};
  let currentKey = "";
  let inLinks = false;
  const links: { source?: string; baseui?: string } = {};

  for (const line of match[1].split("\n")) {
    const trimmed = line.trimEnd();

    // Handle nested keys under "links:"
    if (inLinks && /^\s+\w+:/.test(trimmed)) {
      const nestedMatch = trimmed.match(/^\s+(\w[\w-]*)\s*:\s*(.*)$/);
      if (nestedMatch) {
        const nestedKey = nestedMatch[1] as keyof typeof links;
        links[nestedKey] = nestedMatch[2].trim();
      }
      continue;
    }

    const kvMatch = trimmed.match(/^(\w[\w-]*)\s*:\s*(.*)$/);
    if (kvMatch) {
      currentKey = kvMatch[1];
      inLinks = currentKey === "links";
      if (inLinks) {
        // Don't store anything yet — children will populate links
        continue;
      }
      frontmatter[currentKey] = kvMatch[2].trim();
    } else if (currentKey && !inLinks && trimmed.startsWith("  ")) {
      // continuation line
      const existing = frontmatter[currentKey];
      if (typeof existing === "string") {
        frontmatter[currentKey] = existing + " " + trimmed.trim();
      }
    }
  }

  // Attach parsed links if any were found
  if (Object.keys(links).length > 0) {
    frontmatter.links = links;
  }

  const content = raw.slice(match[0].length).trim();
  return {
    frontmatter: frontmatter as Frontmatter,
    content,
  };
}

// ---------------------------------------------------------------------------
// Example directory lookup
// ---------------------------------------------------------------------------

const EXAMPLE_DIRS = fs.existsSync(path.join(REGISTRY_DIR, "example"))
  ? fs
      .readdirSync(path.join(REGISTRY_DIR, "example"))
      .filter((d) =>
        fs.statSync(path.join(REGISTRY_DIR, "example", d)).isDirectory(),
      )
  : [];

function findExampleDir(exampleName: string): string | null {
  // Try longest matching prefix against known example directories
  // e.g. "radio-group-demo" → "radio-group", "button-demo" → "button"
  const sorted = [...EXAMPLE_DIRS].sort((a, b) => b.length - a.length);
  for (const dir of sorted) {
    if (exampleName.startsWith(dir + "-") || exampleName === dir) {
      return dir;
    }
  }
  return null;
}

function readExampleFile(exampleName: string): string | null {
  const dir = findExampleDir(exampleName);
  if (!dir) return null;
  const filePath = path.join(
    REGISTRY_DIR,
    "example",
    dir,
    `${exampleName}.tsx`,
  );
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, "utf-8");
}

// ---------------------------------------------------------------------------
// MDX component transformers
// ---------------------------------------------------------------------------

function transformComponentPreview(content: string): string {
  return content.replace(
    /<ComponentPreview\s+[^>]*name="([^"]+)"[^>]*\/>/g,
    (_match, name: string) => {
      const source = readExampleFile(name);
      if (!source) return `<!-- Example: ${name} (source not found) -->`;
      return `\`\`\`tsx\n${source.trim()}\n\`\`\``;
    },
  );
}

function transformComponentSource(content: string): string {
  return content.replace(
    /<ComponentSource\s+[^>]*name="([^"]+)"[^>]*\/>/g,
    (_match, name: string) => {
      const filePath = path.join(REGISTRY_DIR, "ui", `${name}.tsx`);
      if (!fs.existsSync(filePath))
        return `<!-- Source: ${name} (not found) -->`;
      const source = fs.readFileSync(filePath, "utf-8");
      return `\`\`\`tsx\n${source.trim()}\n\`\`\``;
    },
  );
}

function transformPackageManagers(content: string): string {
  // Extract pnpm command from the JSX object literal
  return content.replace(
    /<PackageManagers\s*\n?\s*commands=\{\{[\s\S]*?pnpm:\s*"([^"]+)"[\s\S]*?\}\}\s*\/>/g,
    (_match, pnpmCmd: string) => {
      return `\`\`\`bash\n${pnpmCmd}\n\`\`\``;
    },
  );
}

function transformTypeTable(content: string): string {
  // Match <TypeTable type={{ ... }} /> blocks
  return content.replace(
    /<TypeTable\s*\n?\s*type=\{\{([\s\S]*?)\}\}\s*\/>/g,
    (_match, propsBlock: string) => {
      const rows: string[] = [];
      rows.push("| Prop | Type | Default | Description |");
      rows.push("| --- | --- | --- | --- |");

      // Parse each property block
      const propRegex = /(\w+):\s*\{([\s\S]*?)(?:\},|\}$)/g;
      let propMatch;
      while ((propMatch = propRegex.exec(propsBlock)) !== null) {
        const propName = propMatch[1];
        const propBody = propMatch[2];

        const typeMatch = propBody.match(/type:\s*(?:'([^']*)'|"([^"]*)")/);
        const defaultMatch = propBody.match(
          /default:\s*(?:'([^']*)'|"([^"]*)")/,
        );
        const descMatch = propBody.match(
          /description:\s*(?:'([^']*)'|"([^"]*)")/,
        );

        const type = (typeMatch?.[1] ?? typeMatch?.[2] ?? "").replace(
          /\|/g,
          "\\|",
        );
        const defaultVal = defaultMatch?.[1] ?? defaultMatch?.[2] ?? "-";
        const desc = descMatch?.[1] ?? descMatch?.[2] ?? "";

        rows.push(
          `| \`${propName}\` | \`${type}\` | ${defaultVal === "-" ? "-" : `\`${defaultVal}\``} | ${desc} |`,
        );
      }

      return rows.join("\n");
    },
  );
}

function transformRelatedComponents(content: string): string {
  return content.replace(/<RelatedComponents\s[^>]*\/>/g, "");
}

function stripRemainingMDXTags(content: string): string {
  const parts = content.split(/(```[\s\S]*?```)/g);
  return parts
    .map((part, i) => {
      if (i % 2 === 1) return part; // code blocks untouched

      // Protect inline code (backtick-wrapped content)
      const inlineCode: string[] = [];
      let protected_ = part.replace(/`[^`]+`/g, (m) => {
        inlineCode.push(m);
        return `__INLINE_CODE_${inlineCode.length - 1}__`;
      });

      // Strip standalone self-closing JSX tags on their own line
      protected_ = protected_.replace(
        /^\s*<[A-Z]\w+(?:\s[^>]*)?\s*\/>\ *$/gm,
        "",
      );
      // Strip opening/closing wrapper JSX tags, keep children
      protected_ = protected_.replace(/<\/?[A-Z]\w+(?:\s[^>]*)?>/g, "");

      // Restore inline code
      protected_ = protected_.replace(
        /__INLINE_CODE_(\d+)__/g,
        (_, idx) => inlineCode[Number(idx)],
      );

      return protected_;
    })
    .join("");
}

// ---------------------------------------------------------------------------
// Import path rewriter — operates only inside code fences
// ---------------------------------------------------------------------------

function rewriteImportPaths(content: string): string {
  const parts = content.split(/(```[\s\S]*?```)/g);
  return parts
    .map((part, i) => {
      // Odd indices are code blocks — rewrite imports inside them
      if (i % 2 === 1) {
        let code = part;
        // @/registry/ui/ → @/components/ui/
        code = code.replace(/@\/registry\/ui\//g, "@/components/ui/");
        // Remove entire import lines referencing @/registry/example/
        code = code.replace(
          /^import\s+.*?from\s+["']@\/registry\/example\/[^"']*["'];?\s*\n?/gm,
          "",
        );
        // @/registry/hooks/ → @/hooks/
        code = code.replace(/@\/registry\/hooks\//g, "@/hooks/");
        return code;
      }
      return part;
    })
    .join("");
}

// ---------------------------------------------------------------------------
// Apply all transforms
// ---------------------------------------------------------------------------

function transformMDX(content: string): string {
  let result = content;
  result = transformComponentPreview(result);
  result = transformComponentSource(result);
  result = transformPackageManagers(result);
  result = transformTypeTable(result);
  result = transformRelatedComponents(result);
  // Remove empty ## Related headings left after RelatedComponents removal
  // Handles: trailing whitespace, \r\n, blank line after, and EOF
  result = result.replace(
    /\n## Related[^\S\n]*(?:\r?\n|$)(?=[\s]*(?:\n|$))/g,
    "",
  );
  result = result.replace(/## Related[^\S\n]*(?:\r?\n|$)[\s]*$/gm, "");
  // Rewrite import paths inside code blocks
  result = rewriteImportPaths(result);
  result = stripRemainingMDXTags(result);
  // Clean up excessive blank lines
  result = result.replace(/\n{3,}/g, "\n\n");
  return result.trim();
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Get processed LLM-friendly text for a docs page.
 * @param slug — e.g. "components/button" or "introduction"
 */
export function getLLMText(slug: string): string {
  const filePath = resolveDocsFilePath(slug);
  if (!filePath) {
    throw new Error(`Page not found: ${slug}`);
  }

  const raw = fs.readFileSync(filePath, "utf-8");
  const { frontmatter, content } = parseFrontmatter(raw);

  const links =
    typeof frontmatter.links === "object" ? frontmatter.links : undefined;
  const header = [
    `# ${frontmatter.title}`,
    frontmatter.description ? `> ${frontmatter.description}` : "",
    `URL: ${BASE_URL}/${slug}`,
    links?.baseui ? `Base UI reference: ${links.baseui}` : "",
    "",
  ]
    .filter(Boolean)
    .join("\n");

  return header + "\n" + transformMDX(content);
}

/**
 * Get LLM text for a component, including full source and all examples.
 */
export function getLLMComponentText(componentName: string): string {
  const slug = `components/${componentName}`;
  let text = getLLMText(slug);

  // Append full component source
  const sourcePath = path.join(REGISTRY_DIR, "ui", `${componentName}.tsx`);
  if (fs.existsSync(sourcePath)) {
    const source = fs.readFileSync(sourcePath, "utf-8");
    text += `\n\n## Full Component Source\n\n\`\`\`tsx\n${source.trim()}\n\`\`\``;
  }

  // Find which examples were already inlined via ComponentPreview
  const rawMDX = fs.readFileSync(path.join(DOCS_DIR, `${slug}.mdx`), "utf-8");
  const usedExamples = new Set<string>();
  const previewRegex = /<ComponentPreview\s+[^>]*name="([^"]+)"[^>]*\/>/g;
  let m;
  while ((m = previewRegex.exec(rawMDX)) !== null) {
    usedExamples.add(m[1]);
  }

  // Append only examples that weren't already inlined
  const examplesDir = path.join(REGISTRY_DIR, "example", componentName);
  if (fs.existsSync(examplesDir)) {
    const examples = fs
      .readdirSync(examplesDir)
      .filter((f) => f.endsWith(".tsx"))
      .sort();
    const remaining = examples.filter(
      (f) => !usedExamples.has(f.replace(".tsx", "")),
    );
    if (remaining.length > 0) {
      text += "\n\n## All Examples\n";
      for (const example of remaining) {
        const exampleSource = fs.readFileSync(
          path.join(examplesDir, example),
          "utf-8",
        );
        const name = example.replace(".tsx", "");
        text += `\n### ${name}\n\n\`\`\`tsx\n${exampleSource.trim()}\n\`\`\`\n`;
      }
    }
  }

  text = rewriteImportPaths(text);
  return text;
}

/**
 * Get all page slugs from the docs directory.
 */
export function getAllPageSlugs(): string[] {
  const slugs: string[] = [];

  function walk(dir: string, prefix: string) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        walk(path.join(dir, entry.name), `${prefix}${entry.name}/`);
      } else if (entry.name.endsWith(".mdx")) {
        const name = entry.name.replace(".mdx", "");
        // Skip index files — they map to the parent slug
        if (name === "index") {
          slugs.push(prefix.replace(/\/$/, "") || "index");
        } else {
          slugs.push(`${prefix}${name}`);
        }
      }
    }
  }

  walk(DOCS_DIR, "");
  return slugs.sort();
}

/**
 * Get registered UI component names.
 */
export function getComponentNames(): string[] {
  return registry
    .filter((item) => item.type === "registry:ui")
    .map((item) => item.name)
    .sort();
}

/**
 * Get frontmatter for a page.
 */
export function getPageFrontmatter(slug: string): {
  title: string;
  description: string;
} {
  const filePath = resolveDocsFilePath(slug);
  if (!filePath) {
    return { title: slug, description: "" };
  }

  const raw = fs.readFileSync(filePath, "utf-8");
  const { frontmatter } = parseFrontmatter(raw);
  return {
    title: frontmatter.title || slug,
    description: frontmatter.description || "",
  };
}
