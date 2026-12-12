import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { detectPackageManager, addCommand, banner, VERSION } from "./utils.js";
import { isRichTerminal } from "./ui/renderer.js";
import { isBunRuntime } from "./ui/renderer.js";
import { color, theme } from "./ui/theme.js";
import { renderHeader } from "./ui/widgets/header.js";
import {
  renderStatusPanel,
  type StatusCheck,
} from "./ui/widgets/status-panel.js";
import { renderSummaryBar } from "./ui/widgets/summary-bar.js";
import { detectProject } from "./detect.js";
import { loadConfig } from "./config.js";
import { TOKENS_CSS } from "./tokens.js";
import { mergeTokensIntoCSS } from "./css-merge.js";
import { preFlightInit } from "./preflights/preflight-init.js";
import { preFlightAdd } from "./preflights/preflight-add.js";
import {
  findInstalledSkills,
  isOutdated as isSkillOutdated,
} from "./skills-manage.js";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type CheckCategory =
  | "Environment"
  | "Configuration"
  | "Components"
  | "AI Tooling"
  | "Compose";

/** All check categories in display order. */
export const CATEGORIES: CheckCategory[] = [
  "Environment",
  "Configuration",
  "Components",
  "AI Tooling",
  "Compose",
];

export interface Check {
  name: string;
  category: CheckCategory;
  status: "pass" | "warn" | "fail" | "info";
  message: string;
  fix?: string;
  fixable?: boolean;
  fixFn?: (cwd: string) => void;
}

export interface DoctorOptions {
  json?: boolean;
  fix?: boolean;
}

export interface DoctorResult {
  status: "pass" | "warning" | "failure";
  checks: Array<Omit<Check, "fixFn">>;
  fixable: string[];
  fixed?: string[];
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function readPkg(cwd: string): Record<string, unknown> | null {
  const pkgPath = path.join(cwd, "package.json");
  if (!fs.existsSync(pkgPath)) return null;
  try {
    return JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
  } catch {
    return null;
  }
}

function getAllDeps(pkg: Record<string, unknown>): Record<string, string> {
  return {
    ...(pkg.dependencies as Record<string, string> | undefined),
    ...(pkg.devDependencies as Record<string, string> | undefined),
  };
}

function readTsconfig(cwd: string): Record<string, unknown> | null {
  const tsconfigPath = path.join(cwd, "tsconfig.json");
  if (!fs.existsSync(tsconfigPath)) return null;
  try {
    const raw = fs.readFileSync(tsconfigPath, "utf-8").replace(/\/\/.*$/gm, "");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function getComponentsDir(cwd: string): string {
  const config = loadConfig(cwd);
  if (config) return config.protoDir;
  return fs.existsSync(path.join(cwd, "src"))
    ? path.join(cwd, "src", "components", "ui")
    : path.join(cwd, "components", "ui");
}

function countComponents(dir: string): number {
  if (!fs.existsSync(dir)) return 0;
  try {
    return fs.readdirSync(dir).filter((f) => f.endsWith(".tsx")).length;
  } catch {
    return 0;
  }
}

function hashTokens(css: string): string {
  // Simple content-based hash: extract the token block and compare
  const start = css.indexOf("PROTOTYPER UI TOKENS START");
  const end = css.indexOf("PROTOTYPER UI TOKENS END");
  if (start === -1 || end === -1) return "";
  return css.slice(start, end).trim();
}

// ---------------------------------------------------------------------------
// Check runners
// ---------------------------------------------------------------------------

function runEnvironmentChecks(cwd: string): Check[] {
  const checks: Check[] = [];
  const pkg = readPkg(cwd);
  const allDeps = pkg ? getAllDeps(pkg) : {};

  // 1. Node.js >= 18
  const nodeVersion = process.versions.node;
  const nodeMajor = parseInt(nodeVersion.split(".")[0], 10);
  checks.push(
    nodeMajor >= 18
      ? {
          name: "node-version",
          category: "Environment",
          status: "pass",
          message: `Node.js v${nodeVersion}`,
        }
      : {
          name: "node-version",
          category: "Environment",
          status: "fail",
          message: `Node.js v${nodeVersion} — requires >= 18`,
          fix: "Upgrade Node.js to v18 or later: https://nodejs.org",
        },
  );

  // 2. React >= 19
  const reactVersion = allDeps.react;
  if (reactVersion) {
    const match = reactVersion.match(/(\d+)/);
    const major = match ? parseInt(match[1], 10) : 0;
    checks.push(
      major >= 19
        ? {
            name: "react-version",
            category: "Environment",
            status: "pass",
            message: `React ${reactVersion}`,
          }
        : {
            name: "react-version",
            category: "Environment",
            status: "warn",
            message: `React ${reactVersion} — Prototyper UI requires React 19+`,
            fix: "Upgrade React: npm install react@latest react-dom@latest",
          },
    );
  } else if (pkg) {
    checks.push({
      name: "react-version",
      category: "Environment",
      status: "warn",
      message: "React not found in dependencies",
    });
  }

  // 3. Next.js detected
  const nextVersion = allDeps.next;
  if (nextVersion) {
    checks.push({
      name: "nextjs-version",
      category: "Environment",
      status: "pass",
      message: `Next.js ${nextVersion}`,
    });
  } else if (pkg) {
    checks.push({
      name: "nextjs-version",
      category: "Environment",
      status: "info",
      message: "Next.js not detected",
    });
  }

  // 4. Tailwind CSS v4 detected
  const project = detectProject(cwd);
  if (project.hasTailwindV4) {
    checks.push({
      name: "tailwind-v4",
      category: "Environment",
      status: "pass",
      message: "Tailwind CSS v4 detected",
    });
  } else if (project.cssPath) {
    checks.push({
      name: "tailwind-v4",
      category: "Environment",
      status: "warn",
      message: 'Missing @import "tailwindcss" in globals.css',
      fix: "Install Tailwind CSS v4: https://tailwindcss.com/docs/installation",
    });
  } else {
    checks.push({
      name: "tailwind-v4",
      category: "Environment",
      status: "warn",
      message: "Cannot check Tailwind — no globals.css found",
    });
  }

  return checks;
}

function runConfigurationChecks(cwd: string): Check[] {
  const checks: Check[] = [];
  const project = detectProject(cwd);
  const config = loadConfig(cwd);

  // 5. prototyper.json exists and valid
  if (config) {
    checks.push({
      name: "config-valid",
      category: "Configuration",
      status: "pass",
      message: `prototyper.json found (v${config.raw.$version})`,
    });
  } else {
    const hasConfigFile = fs.existsSync(path.join(cwd, "prototyper.json"));
    checks.push(
      hasConfigFile
        ? {
            name: "config-valid",
            category: "Configuration",
            status: "fail",
            message: "prototyper.json exists but is invalid",
            fix: "Run: bunx @prototyperco/cli init --force",
          }
        : {
            name: "config-valid",
            category: "Configuration",
            status: "warn",
            message: "No prototyper.json found",
            fix: "Run: bunx @prototyperco/cli init",
          },
    );
  }

  // 6. tsconfig.json @/* alias
  const tsconfig = readTsconfig(cwd);
  if (tsconfig) {
    const compilerOptions = tsconfig.compilerOptions as
      | Record<string, unknown>
      | undefined;
    const paths = compilerOptions?.paths as Record<string, unknown> | undefined;
    if (paths && paths["@/*"]) {
      checks.push({
        name: "tsconfig-alias",
        category: "Configuration",
        status: "pass",
        message: "tsconfig.json has @/* path alias",
      });
    } else {
      checks.push({
        name: "tsconfig-alias",
        category: "Configuration",
        status: "warn",
        message: "tsconfig.json missing @/* path alias",
        fix: 'Add "paths": { "@/*": ["./src/*"] } to compilerOptions in tsconfig.json',
        fixable: true,
        fixFn: (cwd: string) => {
          const tsconfigPath = path.join(cwd, "tsconfig.json");
          const raw = fs
            .readFileSync(tsconfigPath, "utf-8")
            .replace(/\/\/.*$/gm, "");
          const parsed = JSON.parse(raw);
          if (!parsed.compilerOptions) parsed.compilerOptions = {};
          if (!parsed.compilerOptions.paths) parsed.compilerOptions.paths = {};
          parsed.compilerOptions.paths["@/*"] = ["./src/*"];
          fs.writeFileSync(
            tsconfigPath,
            JSON.stringify(parsed, null, 2) + "\n",
            "utf-8",
          );
        },
      });
    }
  } else {
    checks.push({
      name: "tsconfig-alias",
      category: "Configuration",
      status: "warn",
      message: "No tsconfig.json found",
    });
  }

  // 7. @source directive in globals.css
  if (project.cssPath) {
    const cssContent = fs.readFileSync(project.cssPath, "utf-8");
    if (cssContent.includes("@source")) {
      checks.push({
        name: "source-directive",
        category: "Configuration",
        status: "pass",
        message: "CSS has @source directive for component scanning",
      });
    } else {
      checks.push({
        name: "source-directive",
        category: "Configuration",
        status: "warn",
        message:
          "CSS missing @source directive — Tailwind may not scan component files",
        fix: "Add @source directive pointing to your components directory",
        fixable: true,
        fixFn: (cwd: string) => {
          const cssPath = project.cssPath!;
          const content = fs.readFileSync(cssPath, "utf-8");
          // Insert @source after last @import line
          const lines = content.split("\n");
          let insertIdx = -1;
          for (let i = 0; i < lines.length; i++) {
            if (lines[i].trim().startsWith("@import ")) insertIdx = i;
          }
          const directive = '@source "../node_modules/@prototyperco/ui";';
          if (insertIdx >= 0) {
            lines.splice(insertIdx + 1, 0, directive);
          } else {
            lines.unshift(directive);
          }
          fs.writeFileSync(cssPath, lines.join("\n"), "utf-8");
        },
      });
    }
  }

  // 8. Tokens up to date
  if (project.hasTokens && project.cssPath) {
    const cssContent = fs.readFileSync(project.cssPath, "utf-8");
    const localHash = hashTokens(cssContent);
    const registryHash = hashTokens(TOKENS_CSS);
    if (localHash === registryHash) {
      checks.push({
        name: "tokens-current",
        category: "Configuration",
        status: "pass",
        message: "Tokens up to date",
      });
    } else {
      checks.push({
        name: "tokens-current",
        category: "Configuration",
        status: "warn",
        message: "Tokens are outdated — registry has newer version",
        fix: "Run: bunx @prototyperco/cli init --force to update tokens",
        fixable: true,
        fixFn: (cwd: string) => {
          const cssPath = project.cssPath!;
          const content = fs.readFileSync(cssPath, "utf-8");
          const updated = mergeTokensIntoCSS(content, TOKENS_CSS);
          fs.writeFileSync(cssPath, updated, "utf-8");
        },
      });
    }
  } else if (!project.hasTokens) {
    checks.push({
      name: "tokens-current",
      category: "Configuration",
      status: "fail",
      message: "Prototyper UI tokens not found",
      fix: "Run: bunx @prototyperco/cli init",
    });
  }

  return checks;
}

function runComponentChecks(cwd: string): Check[] {
  const checks: Check[] = [];
  const config = loadConfig(cwd);
  const componentsDir = getComponentsDir(cwd);
  const componentCount = countComponents(componentsDir);

  // 9. Component count
  checks.push({
    name: "component-count",
    category: "Components",
    status: "info",
    message: `${componentCount} component${componentCount === 1 ? "" : "s"} installed`,
  });

  // 10. Customized components count
  if (config && componentCount > 0) {
    // Read prototyper.json for installed hash tracking if available
    const manifestPath = path.join(cwd, "prototyper-manifest.json");
    if (fs.existsSync(manifestPath)) {
      try {
        const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
        const installed = manifest.installed ?? {};
        const customized = Object.entries(installed).filter(
          ([, val]) => (val as Record<string, unknown>).customized === true,
        );
        if (customized.length > 0) {
          const names = customized.map(([name]) => name).join(", ");
          checks.push({
            name: "customized-components",
            category: "Components",
            status: "info",
            message: `${customized.length} component${customized.length === 1 ? "" : "s"} customized (${names})`,
          });
        } else {
          checks.push({
            name: "customized-components",
            category: "Components",
            status: "pass",
            message: "No customized components",
          });
        }
      } catch {
        checks.push({
          name: "customized-components",
          category: "Components",
          status: "info",
          message: "Cannot read manifest — customization tracking unavailable",
        });
      }
    } else {
      checks.push({
        name: "customized-components",
        category: "Components",
        status: "info",
        message: "No manifest — customization tracking unavailable",
      });
    }
  }

  // 11. All registryDependencies resolved
  if (config && componentCount > 0 && fs.existsSync(componentsDir)) {
    try {
      const files = fs
        .readdirSync(componentsDir)
        .filter((f) => f.endsWith(".tsx"));
      const componentNames = new Set(files.map((f) => f.replace(/\.tsx$/, "")));
      const unresolvedDeps: string[] = [];

      for (const file of files) {
        const content = fs.readFileSync(
          path.join(componentsDir, file),
          "utf-8",
        );
        // Check for imports from sibling components
        const importMatches = content.matchAll(/from\s+["']\.\/([^"']+)["']/g);
        for (const match of importMatches) {
          const depName = match[1].replace(/\.tsx$/, "");
          if (!componentNames.has(depName)) {
            unresolvedDeps.push(`${file} → ${depName}`);
          }
        }
      }

      if (unresolvedDeps.length === 0) {
        checks.push({
          name: "registry-deps",
          category: "Components",
          status: "pass",
          message: "All local component dependencies resolved",
        });
      } else {
        checks.push({
          name: "registry-deps",
          category: "Components",
          status: "warn",
          message: `Unresolved component dependencies: ${unresolvedDeps.join(", ")}`,
        });
      }
    } catch {
      // skip
    }
  }

  // 12. No orphaned dependencies (components not imported anywhere)
  if (config && componentCount > 0 && fs.existsSync(componentsDir)) {
    try {
      const files = fs
        .readdirSync(componentsDir)
        .filter((f) => f.endsWith(".tsx"));
      const allImports = new Set<string>();

      for (const file of files) {
        const content = fs.readFileSync(
          path.join(componentsDir, file),
          "utf-8",
        );
        const importMatches = content.matchAll(/from\s+["']\.\/([^"']+)["']/g);
        for (const match of importMatches) {
          allImports.add(match[1].replace(/\.tsx$/, ""));
        }
      }

      // A component is "orphaned" only if it's not imported by any other component
      // and it's not a "leaf" component (button, input, etc. are expected to be leaves)
      // This is informational, not a failure
      const componentNames = files.map((f) => f.replace(/\.tsx$/, ""));
      const orphaned = componentNames.filter((name) => !allImports.has(name));
      checks.push({
        name: "orphaned-deps",
        category: "Components",
        status: "pass",
        message:
          orphaned.length > 0
            ? `${orphaned.length} standalone component${orphaned.length === 1 ? "" : "s"} (no local dependents)`
            : "All components are interconnected",
      });
    } catch {
      // skip
    }
  }

  // Peer dependencies check
  const pkg = readPkg(cwd);
  const requiredDeps = [
    "@base-ui/react",
    "clsx",
    "tailwind-merge",
    "class-variance-authority",
  ];

  if (pkg) {
    const allDeps = getAllDeps(pkg);
    const missing = requiredDeps.filter((d) => !allDeps[d]);
    if (missing.length === 0) {
      checks.push({
        name: "peer-deps",
        category: "Components",
        status: "pass",
        message: "All peer dependencies installed",
      });
    } else {
      const pm = detectPackageManager(cwd);
      checks.push({
        name: "peer-deps",
        category: "Components",
        status: "fail",
        message: `Missing dependencies: ${missing.join(", ")}`,
        fix: `${addCommand(pm)} ${missing.join(" ")}`,
      });
    }
  } else {
    checks.push({
      name: "peer-deps",
      category: "Components",
      status: "warn",
      message: "No package.json found",
    });
  }

  // lib/utils.ts
  const project = detectProject(cwd);
  if (project.hasUtils) {
    checks.push({
      name: "lib-utils",
      category: "Components",
      status: "pass",
      message: "lib/utils.ts exists",
    });
  } else {
    checks.push({
      name: "lib-utils",
      category: "Components",
      status: "fail",
      message: "lib/utils.ts not found",
      fix: "Run: bunx @prototyperco/cli init",
    });
  }

  return checks;
}

function runAIToolingChecks(cwd: string): Check[] {
  const checks: Check[] = [];

  // 13. MCP configured (Claude Code / Cursor)
  const claudeSettingsPath = path.join(cwd, ".claude", "settings.local.json");
  const cursorMcpPath = path.join(cwd, ".cursor", "mcp.json");

  let mcpConfigured = false;
  const mcpTargets: string[] = [];

  if (fs.existsSync(claudeSettingsPath)) {
    try {
      const settings = JSON.parse(fs.readFileSync(claudeSettingsPath, "utf-8"));
      if (settings.mcpServers?.["prototyper-ui"]) {
        mcpConfigured = true;
        mcpTargets.push("Claude Code");
      }
    } catch {
      /* skip */
    }
  }

  if (fs.existsSync(cursorMcpPath)) {
    try {
      const config = JSON.parse(fs.readFileSync(cursorMcpPath, "utf-8"));
      if (config.mcpServers?.["prototyper-ui"]) {
        mcpConfigured = true;
        mcpTargets.push("Cursor");
      }
    } catch {
      /* skip */
    }
  }

  if (mcpConfigured) {
    checks.push({
      name: "mcp-configured",
      category: "AI Tooling",
      status: "pass",
      message: `MCP configured (${mcpTargets.join(", ")})`,
    });
  } else {
    checks.push({
      name: "mcp-configured",
      category: "AI Tooling",
      status: "warn",
      message: "MCP not configured for any AI tool",
      fix: "Run: bunx @prototyperco/cli setup",
    });
  }

  // 14. Skills installed + version + freshness
  const installedSkillsList = findInstalledSkills();

  if (installedSkillsList.length > 0) {
    const names = installedSkillsList.map((s) => s.name).join(", ");
    const version = installedSkillsList[0].version;
    const outdated = installedSkillsList.some((s) =>
      isSkillOutdated(s.version),
    );

    if (outdated) {
      checks.push({
        name: "skills-installed",
        category: "AI Tooling",
        status: "warn",
        message: `Skills installed (${names}) v${version} — outdated`,
        fix: "Run: bunx @prototyperco/cli skills update",
      });
    } else {
      checks.push({
        name: "skills-installed",
        category: "AI Tooling",
        status: "pass",
        message: `Skills installed (${names}) v${version}`,
      });
    }
  } else {
    checks.push({
      name: "skills-installed",
      category: "AI Tooling",
      status: "info",
      message: "Skills not installed",
      fix: "Run: bunx @prototyperco/cli setup",
    });
  }

  // 15. Cursor detected
  const cursorDetected = fs.existsSync(path.join(os.homedir(), ".cursor"));
  checks.push(
    cursorDetected
      ? {
          name: "cursor-detected",
          category: "AI Tooling",
          status: "pass",
          message: "Cursor detected",
        }
      : {
          name: "cursor-detected",
          category: "AI Tooling",
          status: "info",
          message: "Cursor not detected",
        },
  );

  return checks;
}

function runComposeChecks(cwd: string): Check[] {
  const checks: Check[] = [];
  const config = loadConfig(cwd);

  if (!config?.compose) {
    checks.push({
      name: "compose-scaffolded",
      category: "Compose",
      status: "info",
      message: "Compose not configured",
    });
    return checks;
  }

  // 16. Compose scaffolded (route + page exist)
  const endpoint = config.compose.endpoint;
  const hasSrc = fs.existsSync(path.join(cwd, "src"));
  const appDir = hasSrc ? "src/app" : "app";
  const routeSegment = endpoint.replace(/^\//, "");
  const routePath = path.join(cwd, appDir, routeSegment, "route.ts");
  const pageSegment = routeSegment.replace(/^api\//, "");
  const pagePath = path.join(cwd, appDir, pageSegment, "page.tsx");

  const hasRoute = fs.existsSync(routePath);
  const hasPage = fs.existsSync(pagePath);

  if (hasRoute && hasPage) {
    checks.push({
      name: "compose-scaffolded",
      category: "Compose",
      status: "pass",
      message: "Compose route and page exist",
    });
  } else {
    const missing = [];
    if (!hasRoute) missing.push("route.ts");
    if (!hasPage) missing.push("page.tsx");
    checks.push({
      name: "compose-scaffolded",
      category: "Compose",
      status: "warn",
      message: `Compose missing: ${missing.join(", ")}`,
      fix: "Run: bunx @prototyperco/cli add compose",
    });
  }

  // 17. API key set in .env.local
  const envVarName =
    config.compose.provider === "openai"
      ? "OPENAI_API_KEY"
      : "ANTHROPIC_API_KEY";
  const envPath = path.join(cwd, ".env.local");
  let apiKeySet = false;

  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, "utf-8");
    // Check if the key exists and has a value (not just "KEY=")
    const keyPattern = new RegExp(`^${envVarName}=.+`, "m");
    apiKeySet = keyPattern.test(envContent);

    if (apiKeySet) {
      checks.push({
        name: "api-key",
        category: "Compose",
        status: "pass",
        message: `${envVarName} set in .env.local`,
      });
    } else {
      const hasPlaceholder = envContent.includes(envVarName);
      checks.push({
        name: "api-key",
        category: "Compose",
        status: "warn",
        message: hasPlaceholder
          ? `${envVarName} placeholder exists but has no value`
          : `${envVarName} not set in .env.local`,
        fix: `Add ${envVarName}=sk-your-key to .env.local`,
        fixable: !hasPlaceholder,
        fixFn: !hasPlaceholder
          ? (cwd: string) => {
              const envPath = path.join(cwd, ".env.local");
              const content = fs.existsSync(envPath)
                ? fs.readFileSync(envPath, "utf-8")
                : "";
              const prefix =
                content.length > 0 && !content.endsWith("\n") ? "\n" : "";
              fs.writeFileSync(
                envPath,
                content + prefix + `${envVarName}=\n`,
                "utf-8",
              );
            }
          : undefined,
      });
    }
  } else {
    checks.push({
      name: "api-key",
      category: "Compose",
      status: "warn",
      message: `${envVarName} not set — no .env.local found`,
      fix: `Create .env.local with ${envVarName}=sk-your-key`,
      fixable: true,
      fixFn: (cwd: string) => {
        fs.writeFileSync(
          path.join(cwd, ".env.local"),
          `${envVarName}=\n`,
          "utf-8",
        );
      },
    });
  }

  // 18. Catalog component count
  if (config) {
    const catalogPath = config.catalogPath;
    if (fs.existsSync(catalogPath)) {
      try {
        const catalogContent = fs.readFileSync(catalogPath, "utf-8");
        // Count exported component entries
        const matches = catalogContent.match(/^\s*\w+:\s*\{/gm);
        const catalogCount = matches?.length ?? 0;
        checks.push({
          name: "catalog-count",
          category: "Compose",
          status: "pass",
          message: `Catalog has ${catalogCount} component${catalogCount === 1 ? "" : "s"}`,
        });
      } catch {
        checks.push({
          name: "catalog-count",
          category: "Compose",
          status: "warn",
          message: "Could not read catalog file",
        });
      }
    } else {
      checks.push({
        name: "catalog-count",
        category: "Compose",
        status: "warn",
        message: "Catalog file not found",
        fix: "Run: bunx @prototyperco/cli add compose to generate catalog",
      });
    }
  }

  return checks;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

/**
 * Run preflight checks and convert them to Doctor Check entries.
 * This provides a "meta" view: would init/add succeed right now?
 */
async function runPreflightChecks(cwd: string): Promise<Check[]> {
  const checks: Check[] = [];

  const initResult = await preFlightInit(cwd, {});
  const addResult = await preFlightAdd(cwd);

  // Init preflight: CSS findable
  if (initResult.errors.CSS_NOT_FOUND) {
    checks.push({
      name: "preflight-css",
      category: "Configuration",
      status: "warn",
      message: "No globals.css found (init would fail)",
      fix: "Create app/globals.css or use --css <path> during init",
    });
  }

  // Init preflight: Tailwind v4
  if (initResult.errors.TAILWIND_NOT_CONFIGURED) {
    checks.push({
      name: "preflight-tailwind",
      category: "Configuration",
      status: "warn",
      message: "Tailwind CSS v4 not detected (init would warn)",
      fix: 'Install @tailwindcss/postcss and add @import "tailwindcss" to your CSS',
    });
  }

  // Add preflight: config exists and valid
  if (addResult.errors.MISSING_CONFIG) {
    checks.push({
      name: "preflight-add-config",
      category: "Configuration",
      status: "warn",
      message: "No prototyper.json found (add would fail)",
      fix: "Run: bunx @prototyperco/cli init",
    });
  } else if (addResult.errors.INVALID_CONFIG) {
    checks.push({
      name: "preflight-add-config",
      category: "Configuration",
      status: "fail",
      message: "prototyper.json is invalid (add would fail)",
      fix: "Run: bunx @prototyperco/cli init --force",
    });
  }

  return checks;
}

export function runAllChecks(cwd: string): Check[] {
  return [
    ...runEnvironmentChecks(cwd),
    ...runConfigurationChecks(cwd),
    ...runComponentChecks(cwd),
    ...runAIToolingChecks(cwd),
    ...runComposeChecks(cwd),
  ];
}

/**
 * Run all checks including async preflight checks.
 */
export async function runAllChecksAsync(cwd: string): Promise<Check[]> {
  const syncChecks = runAllChecks(cwd);
  const preflightChecks = await runPreflightChecks(cwd);
  // Insert preflight checks after Configuration section
  const configEnd = syncChecks.findLastIndex(
    (c: Check) => c.category === "Configuration",
  );
  const insertAt = configEnd >= 0 ? configEnd + 1 : syncChecks.length;
  syncChecks.splice(insertAt, 0, ...preflightChecks);
  return syncChecks;
}

export async function doctor(
  cwdOrOptions?: string | DoctorOptions,
  maybeOptions?: DoctorOptions,
) {
  let cwd: string;
  let options: DoctorOptions;
  if (typeof cwdOrOptions === "string") {
    cwd = cwdOrOptions;
    options = maybeOptions ?? {};
  } else {
    cwd = process.cwd();
    options = cwdOrOptions ?? {};
  }

  const checks = await runAllChecksAsync(cwd);

  // --fix: run fixable checks
  const fixed: string[] = [];
  if (options.fix) {
    for (const check of checks) {
      if (check.fixable && check.fixFn && check.status !== "pass") {
        try {
          check.fixFn(cwd);
          check.status = "pass";
          check.message = `[FIXED] ${check.message}`;
          fixed.push(check.name);
        } catch {
          // Fix failed — leave status as-is
        }
      }
    }
  }

  // Compute overall status
  const hasFail = checks.some((c) => c.status === "fail");
  const hasWarn = checks.some((c) => c.status === "warn");
  const overallStatus: DoctorResult["status"] = hasFail
    ? "failure"
    : hasWarn
      ? "warning"
      : "pass";

  const fixable = checks
    .filter((c) => c.fixable && c.status !== "pass")
    .map((c) => c.name);

  // --json output
  if (options.json) {
    const result: DoctorResult = {
      status: overallStatus,
      checks: checks.map(({ fixFn, ...rest }) => rest),
      fixable,
    };
    if (options.fix) result.fixed = fixed;
    console.log(JSON.stringify(result, null, 2));

    // Set exit code
    if (overallStatus === "failure") process.exitCode = 2;
    else if (overallStatus === "warning") process.exitCode = 1;
    return;
  }

  // Interactive TUI mode (Bun + TTY + not --json)
  if (isRichTerminal() && isBunRuntime()) {
    const { launchTUI } = await import("./tui/app.js");
    await launchTUI({
      initialRoute: { type: "health" },
      standalone: true,
    });

    const finalChecks = await runAllChecksAsync(cwd);
    const finalHasFail = finalChecks.some((c) => c.status === "fail");
    const finalHasWarn = finalChecks.some((c) => c.status === "warn");
    if (finalHasFail) process.exitCode = 2;
    else if (finalHasWarn) process.exitCode = 1;
    return;
  }

  const checkable = checks.filter((c) => c.status !== "info").length;
  const passed = checks.filter((c) => c.status === "pass").length;
  const warnCount = checks.filter((c) => c.status === "warn").length;
  const failCount = checks.filter((c) => c.status === "fail").length;

  if (isRichTerminal()) {
    // Rich terminal output with branded widgets
    console.log();
    console.log(renderHeader("doctor", VERSION));
    console.log();

    for (const category of CATEGORIES) {
      const categoryChecks = checks.filter((c) => c.category === category);
      if (categoryChecks.length === 0) continue;

      const statusChecks: StatusCheck[] = categoryChecks.map((c) => ({
        name: c.name,
        status: c.status,
        message: c.message,
        fix: c.fix,
      }));

      console.log(renderStatusPanel(category, statusChecks));
      console.log();
    }

    if (fixed.length > 0) {
      console.log(
        color(
          `  ${theme.icons.pass} Fixed ${fixed.length} issue${fixed.length === 1 ? "" : "s"}: ${fixed.join(", ")}`,
          theme.success,
        ),
      );
    }

    if (fixable.length > 0 && !options.fix) {
      console.log(
        color(
          `  Run with --fix to auto-resolve ${fixable.length} fixable issue${fixable.length === 1 ? "" : "s"}.`,
          theme.dim,
        ),
      );
    }

    console.log();
    console.log(
      `  ${renderSummaryBar(passed, warnCount, failCount)}  ${color(`(${passed}/${checkable})`, theme.dim)}`,
    );
    console.log();
  } else {
    // Plain text fallback (non-TTY, CI, piped)
    p.intro(banner("Doctor"));

    for (const category of CATEGORIES) {
      const categoryChecks = checks.filter((c) => c.category === category);
      if (categoryChecks.length === 0) continue;

      p.log.message(pc.bold(pc.underline(category)));

      for (const check of categoryChecks) {
        const icon =
          check.status === "pass"
            ? pc.green("✓")
            : check.status === "warn"
              ? pc.yellow("⚠")
              : check.status === "fail"
                ? pc.red("✗")
                : pc.blue("ℹ");

        p.log.message(`  ${icon} ${check.message}`);

        if (check.status === "fail" && check.fix) {
          p.log.message(`    Fix: ${pc.cyan(check.fix)}`);
        }
      }
    }

    const summary: string[] = [];
    if (failCount > 0) summary.push(pc.red(`${failCount} failed`));
    if (warnCount > 0)
      summary.push(
        pc.yellow(`${warnCount} warning${warnCount === 1 ? "" : "s"}`),
      );
    summary.push(pc.green(`${passed} passed`));

    if (fixed.length > 0) {
      p.log.success(
        `Fixed ${fixed.length} issue${fixed.length === 1 ? "" : "s"}: ${fixed.join(", ")}`,
      );
    }

    if (fixable.length > 0 && !options.fix) {
      p.log.message(
        pc.dim(
          `Run with ${pc.cyan("--fix")} to auto-resolve ${fixable.length} fixable issue${fixable.length === 1 ? "" : "s"}.`,
        ),
      );
    }

    p.outro(`${summary.join(", ")} (${passed}/${checkable})`);
  }

  // Exit code
  if (overallStatus === "failure") process.exitCode = 2;
  else if (overallStatus === "warning") process.exitCode = 1;
}
