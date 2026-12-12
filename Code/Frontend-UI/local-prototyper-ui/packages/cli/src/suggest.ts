import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { banner } from "./utils.js";
import { isRichTerminal } from "./ui/index.js";
import { isBunRuntime } from "./ui/renderer.js";

interface PatternMatch {
  component: string;
  reason: string;
  files: string[];
}

interface SuggestOptions {
  json?: boolean;
}

/** Pattern definitions: regex to match in .tsx files → component suggestion. */
const PATTERNS: Array<{
  regex: RegExp;
  component: string;
  reason: string;
}> = [
  {
    regex: /<form[\s>]/,
    component: "form",
    reason:
      "You use raw <form> elements — use our Form component for validation and accessibility",
  },
  {
    regex: /<input[\s/>]/,
    component: "input",
    reason:
      "You use raw <input> elements — use the Input component for consistent styling and focus rings",
  },
  {
    regex:
      /useState.*(?:modal|isOpen|showDialog)|(?:modal|isOpen|showDialog).*useState/,
    component: "dialog",
    reason:
      "You have modal state patterns — use the Dialog component for accessible overlays",
  },
  {
    regex: /from\s+["']sonner["']/,
    component: "toast",
    reason:
      "You import sonner directly — use our Toast wrapper for themed notifications",
  },
  {
    regex: /<select[\s>]/,
    component: "select",
    reason:
      "You use raw <select> elements — use the Select component for styled dropdowns",
  },
  {
    regex: /<textarea[\s>]/,
    component: "textarea",
    reason:
      "You use raw <textarea> elements — use the Textarea component for consistent styling",
  },
  {
    regex: /type=["']checkbox["']/,
    component: "checkbox",
    reason:
      "You use raw checkbox inputs — use the Checkbox component for animated, accessible checkboxes",
  },
  {
    regex: /type=["']radio["']/,
    component: "radio-group",
    reason:
      "You use raw radio inputs — use the RadioGroup component for accessible option groups",
  },
];

/** Recursively find all .tsx files under a directory. */
function findTsxFiles(dir: string): string[] {
  const results: string[] = [];

  if (!fs.existsSync(dir)) return results;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      // Skip node_modules, .next, dist, etc.
      if (
        entry.name === "node_modules" ||
        entry.name === ".next" ||
        entry.name === "dist" ||
        entry.name === ".git" ||
        entry.name === "build"
      ) {
        continue;
      }
      results.push(...findTsxFiles(fullPath));
    } else if (entry.name.endsWith(".tsx")) {
      results.push(fullPath);
    }
  }

  return results;
}

/** Scan source files for patterns and return suggestions. */
export function scanForPatterns(srcDir: string, cwd: string): PatternMatch[] {
  const files = findTsxFiles(srcDir);
  const matches = new Map<string, PatternMatch>();

  for (const file of files) {
    let content: string;
    try {
      content = fs.readFileSync(file, "utf-8");
    } catch {
      continue;
    }

    const relPath = path.relative(cwd, file);

    for (const pattern of PATTERNS) {
      if (pattern.regex.test(content)) {
        const existing = matches.get(pattern.component);
        if (existing) {
          existing.files.push(relPath);
        } else {
          matches.set(pattern.component, {
            component: pattern.component,
            reason: pattern.reason,
            files: [relPath],
          });
        }
      }
    }
  }

  return [...matches.values()];
}

export async function suggest(
  cwdOrOptions?: string | SuggestOptions,
  maybeOptions?: SuggestOptions,
): Promise<void> {
  let cwd: string;
  let options: SuggestOptions;
  if (typeof cwdOrOptions === "string") {
    cwd = cwdOrOptions;
    options = maybeOptions ?? {};
  } else {
    cwd = process.cwd();
    options = cwdOrOptions ?? {};
  }

  // Determine source directory to scan
  const srcDir = fs.existsSync(path.join(cwd, "src"))
    ? path.join(cwd, "src")
    : cwd;

  const suggestions = scanForPatterns(srcDir, cwd);

  // JSON mode
  if (options.json) {
    console.log(JSON.stringify({ suggestions }, null, 2));
    return;
  }

  p.intro(banner("Suggest"));

  if (suggestions.length === 0) {
    p.log.info("No component suggestions found. Your code looks good!");
    p.outro("Done!");
    return;
  }

  // Use full TUI when running under Bun with rich terminal
  if (isRichTerminal() && isBunRuntime()) {
    const { launchTUI } = await import("./tui/app.js");
    const result = await launchTUI<{ selected?: string[] }>({
      initialRoute: { type: "suggest", items: suggestions },
      standalone: true,
    });
    if (result?.selected && result.selected.length > 0) {
      p.log.info(`Installing: ${result.selected.join(", ")}`);
      p.note(`bunx @prototyperco/cli add ${result.selected.join(" ")}`, "Run");
    }
    p.outro("Done!");
    return;
  }

  p.log.info(
    `Scanned ${pc.cyan(path.relative(cwd, srcDir) || ".")} and found ${suggestions.length} suggestion${suggestions.length === 1 ? "" : "s"}:\n`,
  );

  for (const match of suggestions) {
    const fileCount = `(${match.files.length} file${match.files.length === 1 ? "" : "s"})`;
    p.log.message(
      `  ${pc.cyan(match.component.padEnd(16))} ${match.reason} ${pc.dim(fileCount)}`,
    );
  }

  const componentNames = suggestions.map((s) => s.component).join(" ");
  p.log.message("");
  p.note(
    `bunx @prototyperco/cli add ${componentNames}`,
    "Install all suggested",
  );

  p.outro("Done!");
}
