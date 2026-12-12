import { describe, it, expect } from "vitest";

// ---------------------------------------------------------------------------
// Frontmatter parser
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
      if (inLinks) continue;
      frontmatter[currentKey] = kvMatch[2].trim();
    } else if (currentKey && !inLinks && trimmed.startsWith("  ")) {
      const existing = frontmatter[currentKey];
      if (typeof existing === "string") {
        frontmatter[currentKey] = existing + " " + trimmed.trim();
      }
    }
  }

  if (Object.keys(links).length > 0) {
    frontmatter.links = links;
  }

  const content = raw.slice(match[0].length).trim();
  return {
    frontmatter: frontmatter as Frontmatter,
    content,
  };
}

describe("parseFrontmatter", () => {
  it("parses basic frontmatter", () => {
    const raw = `---
title: Button
description: A versatile button component
---

Content here.`;
    const { frontmatter, content } = parseFrontmatter(raw);
    expect(frontmatter.title).toBe("Button");
    expect(frontmatter.description).toBe("A versatile button component");
    expect(content).toBe("Content here.");
  });

  it("returns empty frontmatter when none present", () => {
    const raw = "Just content, no frontmatter.";
    const { frontmatter, content } = parseFrontmatter(raw);
    expect(frontmatter.title).toBe("");
    expect(content).toBe(raw);
  });

  it("parses nested links", () => {
    const raw = `---
title: Button
description: A button
links:
  source: https://github.com/example
  baseui: https://base-ui.com/button
---

Content.`;
    const { frontmatter } = parseFrontmatter(raw);
    expect(frontmatter.links?.source).toBe("https://github.com/example");
    expect(frontmatter.links?.baseui).toBe("https://base-ui.com/button");
  });

  it("handles continuation lines", () => {
    const raw = `---
title: A very long
  title that wraps
description: Test
---

Content.`;
    const { frontmatter } = parseFrontmatter(raw);
    expect(frontmatter.title).toBe("A very long title that wraps");
  });

  it("handles empty frontmatter block", () => {
    // The regex requires at least one char between --- delimiters,
    // so an empty block is treated as no frontmatter
    const raw = `---
---

Content.`;
    const { frontmatter } = parseFrontmatter(raw);
    expect(frontmatter.title).toBe("");
  });

  it("handles Windows line endings", () => {
    const raw = "---\r\ntitle: Test\r\n---\r\nContent.";
    const { frontmatter } = parseFrontmatter(raw);
    expect(frontmatter.title).toBe("Test");
  });
});

// ---------------------------------------------------------------------------
// MDX transformers (unit-tested as pure functions)
// ---------------------------------------------------------------------------

describe("transformPackageManagers", () => {
  function transformPackageManagers(content: string): string {
    return content.replace(
      /<PackageManagers\s*\n?\s*commands=\{\{[\s\S]*?pnpm:\s*"([^"]+)"[\s\S]*?\}\}\s*\/>/g,
      (_match, pnpmCmd: string) => {
        return `\`\`\`bash\n${pnpmCmd}\n\`\`\``;
      },
    );
  }

  it("extracts pnpm command", () => {
    const input = `<PackageManagers commands={{ npm: "npm i thing", pnpm: "pnpm add thing", yarn: "yarn add thing" }} />`;
    const result = transformPackageManagers(input);
    expect(result).toContain("```bash");
    expect(result).toContain("pnpm add thing");
  });

  it("leaves non-matching content unchanged", () => {
    const input = "Just regular text.";
    expect(transformPackageManagers(input)).toBe(input);
  });
});

describe("transformRelatedComponents", () => {
  function transformRelatedComponents(content: string): string {
    return content.replace(/<RelatedComponents\s[^>]*\/>/g, "");
  }

  it("removes RelatedComponents tags", () => {
    const input = `Some text\n<RelatedComponents names={["button", "input"]} />\nMore text`;
    const result = transformRelatedComponents(input);
    expect(result).not.toContain("RelatedComponents");
    expect(result).toContain("Some text");
    expect(result).toContain("More text");
  });

  it("leaves content without tags unchanged", () => {
    const input = "No tags here.";
    expect(transformRelatedComponents(input)).toBe(input);
  });
});

describe("rewriteImportPaths", () => {
  function rewriteImportPaths(content: string): string {
    const parts = content.split(/(```[\s\S]*?```)/g);
    return parts
      .map((part, i) => {
        if (i % 2 === 1) {
          let code = part;
          code = code.replace(/@\/registry\/ui\//g, "@/components/ui/");
          code = code.replace(
            /^import\s+.*?from\s+["']@\/registry\/example\/[^"']*["'];?\s*\n?/gm,
            "",
          );
          code = code.replace(/@\/registry\/hooks\//g, "@/hooks/");
          return code;
        }
        return part;
      })
      .join("");
  }

  it("rewrites @/registry/ui/ in code blocks", () => {
    const input =
      'Text\n```tsx\nimport { Button } from "@/registry/ui/button"\n```\nMore text';
    const result = rewriteImportPaths(input);
    expect(result).toContain("@/components/ui/button");
    expect(result).not.toContain("@/registry/ui/");
  });

  it("removes example imports from code blocks", () => {
    const input =
      '```tsx\nimport Demo from "@/registry/example/button/button-demo"\nimport { Button } from "@/registry/ui/button"\n```';
    const result = rewriteImportPaths(input);
    expect(result).not.toContain("@/registry/example/");
    expect(result).toContain("@/components/ui/button");
  });

  it("rewrites @/registry/hooks/ in code blocks", () => {
    const input = '```tsx\nimport { useX } from "@/registry/hooks/use-x"\n```';
    const result = rewriteImportPaths(input);
    expect(result).toContain("@/hooks/use-x");
  });

  it("does not rewrite paths outside code blocks", () => {
    const input = "Use @/registry/ui/button in your project.";
    const result = rewriteImportPaths(input);
    expect(result).toContain("@/registry/ui/button");
  });
});

describe("stripRemainingMDXTags", () => {
  function stripRemainingMDXTags(content: string): string {
    const parts = content.split(/(```[\s\S]*?```)/g);
    return parts
      .map((part, i) => {
        if (i % 2 === 1) return part;

        const inlineCode: string[] = [];
        let protected_ = part.replace(/`[^`]+`/g, (m) => {
          inlineCode.push(m);
          return `__INLINE_CODE_${inlineCode.length - 1}__`;
        });

        protected_ = protected_.replace(
          /^\s*<[A-Z]\w+(?:\s[^>]*)?\s*\/>\ *$/gm,
          "",
        );
        protected_ = protected_.replace(/<\/?[A-Z]\w+(?:\s[^>]*)?>/g, "");

        protected_ = protected_.replace(
          /__INLINE_CODE_(\d+)__/g,
          (_, idx) => inlineCode[Number(idx)],
        );

        return protected_;
      })
      .join("");
  }

  it("removes self-closing JSX tags", () => {
    const input = "Text\n<MyComponent prop='x' />\nMore text";
    const result = stripRemainingMDXTags(input);
    expect(result).not.toContain("MyComponent");
    expect(result).toContain("Text");
    expect(result).toContain("More text");
  });

  it("removes opening and closing JSX tags", () => {
    const input = "<Wrapper>\nContent inside\n</Wrapper>";
    const result = stripRemainingMDXTags(input);
    expect(result).not.toContain("Wrapper");
    expect(result).toContain("Content inside");
  });

  it("preserves code blocks", () => {
    const input = "```tsx\n<MyComponent />\n```";
    const result = stripRemainingMDXTags(input);
    expect(result).toContain("<MyComponent />");
  });

  it("preserves inline code", () => {
    const input = "Use `<Button />` for actions.";
    const result = stripRemainingMDXTags(input);
    expect(result).toContain("`<Button />`");
  });

  it("leaves lowercase HTML tags alone", () => {
    const input = "<div>Hello</div>";
    const result = stripRemainingMDXTags(input);
    expect(result).toContain("<div>Hello</div>");
  });
});

describe("transformTypeTable", () => {
  function transformTypeTable(content: string): string {
    return content.replace(
      /<TypeTable\s*\n?\s*type=\{\{([\s\S]*?)\}\}\s*\/>/g,
      (_match, propsBlock: string) => {
        const rows: string[] = [];
        rows.push("| Prop | Type | Default | Description |");
        rows.push("| --- | --- | --- | --- |");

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

  it("transforms TypeTable to markdown table", () => {
    const input = `<TypeTable type={{
  variant: {
    type: "'default' | 'outline'",
    default: "'default'",
    description: "The visual style",
  },
  size: {
    type: "'sm' | 'md' | 'lg'",
    default: "'md'",
    description: "The size",
  },
}} />`;
    const result = transformTypeTable(input);
    expect(result).toContain("| Prop | Type | Default | Description |");
    expect(result).toContain("`variant`");
    expect(result).toContain("`size`");
    expect(result).toContain("The visual style");
  });

  it("escapes pipe characters in types", () => {
    const input = `<TypeTable type={{
  variant: {
    type: "'a' | 'b'",
    description: "test",
  },
}} />`;
    const result = transformTypeTable(input);
    expect(result).toContain("\\|");
  });

  it("uses - for missing defaults", () => {
    const input = `<TypeTable type={{
  children: {
    type: "'ReactNode'",
    description: "Content",
  },
}} />`;
    const result = transformTypeTable(input);
    expect(result).toContain("| - |");
  });
});
