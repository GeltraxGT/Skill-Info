import fs from "node:fs";
import path from "node:path";

const CSS_CANDIDATES = [
  "app/globals.css",
  "src/app/globals.css",
  "styles/globals.css",
  "src/styles/globals.css",
];

export interface PreflightInitResult {
  errors: Record<string, boolean>;
  projectInfo: {
    cssPath: string;
    hasTailwindV4: boolean;
    hasUtils: boolean;
  } | null;
}

/**
 * Pre-command validation for `init`.
 * Returns detected errors and project info (if directory is valid).
 */
export async function preFlightInit(
  cwd: string,
  options: { css?: string; force?: boolean },
): Promise<PreflightInitResult> {
  const errors: Record<string, boolean> = {};

  // 1. Directory exists + has package.json
  if (!fs.existsSync(cwd) || !fs.existsSync(path.join(cwd, "package.json"))) {
    errors.MISSING_DIR = true;
    return { errors, projectInfo: null };
  }

  // 2. CSS file findable
  let cssPath: string | null = null;

  if (options.css) {
    const abs = path.resolve(cwd, options.css);
    if (fs.existsSync(abs)) {
      cssPath = abs;
    }
    // When --css is provided, we accept the override path even if it doesn't
    // exist yet (init will create it). Only flag CSS_NOT_FOUND when no
    // --css override is given and none of the candidates exist.
    if (!cssPath) {
      // The file doesn't exist yet, but the user explicitly chose this path.
      // Treat it as found so init can create it.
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

    if (!cssPath) {
      errors.CSS_NOT_FOUND = true;
    }
  }

  // 3. Tailwind CSS v4 detected
  let hasTailwindV4 = false;

  // Check CSS file for @import "tailwindcss"
  if (cssPath && fs.existsSync(cssPath)) {
    const content = fs.readFileSync(cssPath, "utf-8");
    hasTailwindV4 = content.includes('@import "tailwindcss"');
  }

  // Also check for @tailwindcss/postcss in package.json deps or postcss config
  if (!hasTailwindV4) {
    try {
      const pkgRaw = fs.readFileSync(path.join(cwd, "package.json"), "utf-8");
      const pkg = JSON.parse(pkgRaw);
      const allDeps = {
        ...(pkg.dependencies ?? {}),
        ...(pkg.devDependencies ?? {}),
      };
      if (allDeps["@tailwindcss/postcss"]) {
        hasTailwindV4 = true;
      }
    } catch {
      // ignore
    }
  }

  if (!hasTailwindV4) {
    // Check for postcss.config that references @tailwindcss/postcss
    const postcssConfigs = [
      "postcss.config.js",
      "postcss.config.mjs",
      "postcss.config.cjs",
    ];
    for (const configFile of postcssConfigs) {
      const configPath = path.join(cwd, configFile);
      if (fs.existsSync(configPath)) {
        try {
          const content = fs.readFileSync(configPath, "utf-8");
          if (content.includes("@tailwindcss/postcss")) {
            hasTailwindV4 = true;
            break;
          }
        } catch {
          // ignore
        }
      }
    }
  }

  if (!hasTailwindV4) {
    errors.TAILWIND_NOT_CONFIGURED = true;
  }

  // 4. No existing prototyper.json (unless --force)
  if (!options.force && fs.existsSync(path.join(cwd, "prototyper.json"))) {
    errors.EXISTING_CONFIG = true;
  }

  // Check for utils
  const utilsPaths = [
    path.join(cwd, "lib/utils.ts"),
    path.join(cwd, "src/lib/utils.ts"),
  ];
  const hasUtils = utilsPaths.some((p) => fs.existsSync(p));

  return {
    errors,
    projectInfo: cssPath ? { cssPath, hasTailwindV4, hasUtils } : null,
  };
}
