import fs from "node:fs";
import path from "node:path";

const CSS_CANDIDATES = [
  "app/globals.css",
  "src/app/globals.css",
  "styles/globals.css",
  "src/styles/globals.css",
];

export interface ProjectInfo {
  cssPath: string | null;
  hasTailwindV4: boolean;
  hasTokens: boolean;
  hasUtils: boolean;
}

export function detectProject(cwd: string, cssOverride?: string): ProjectInfo {
  let cssPath: string | null = null;

  if (cssOverride) {
    const abs = path.resolve(cwd, cssOverride);
    if (fs.existsSync(abs)) {
      cssPath = abs;
    }
  } else {
    for (const candidate of CSS_CANDIDATES) {
      const abs = path.join(cwd, candidate);
      if (fs.existsSync(abs)) {
        cssPath = abs;
        break;
      }
    }
  }

  let hasTailwindV4 = false;
  let hasTokens = false;

  if (cssPath && fs.existsSync(cssPath)) {
    const content = fs.readFileSync(cssPath, "utf-8");
    hasTailwindV4 = content.includes('@import "tailwindcss"');
    hasTokens = content.includes("PROTOTYPER UI TOKENS START");
  }

  // Check for lib/utils.ts
  const utilsPaths = [
    path.join(cwd, "lib/utils.ts"),
    path.join(cwd, "src/lib/utils.ts"),
  ];
  const hasUtils = utilsPaths.some((p) => fs.existsSync(p));

  return { cssPath, hasTailwindV4, hasTokens, hasUtils };
}

export function getUtilsPath(cwd: string): string {
  // Prefer src/lib if src/ exists
  if (fs.existsSync(path.join(cwd, "src"))) {
    return path.join(cwd, "src/lib/utils.ts");
  }
  return path.join(cwd, "lib/utils.ts");
}
