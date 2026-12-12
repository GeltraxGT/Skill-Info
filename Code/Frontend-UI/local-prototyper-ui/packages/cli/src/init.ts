import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { mergeTokensIntoCSS } from "./css-merge.js";
import { defaultConfig, type PrototyperConfig } from "./config-schema.js";
import { detectProject, getUtilsPath } from "./detect.js";
import { TOKENS_CSS } from "./tokens.js";
import { detectPackageManager, addCommand, banner, VERSION } from "./utils.js";
import { checkForUpdate } from "./version-check.js";
import { PrototyperError, ConfigParseError } from "./errors.js";
import {
  configureAIToolingInteractive,
  updateConfigWithAI,
} from "./ai-setup.js";
import { verbose } from "./verbose.js";
import { preFlightInit } from "./preflights/preflight-init.js";
import { isMonorepoRoot, getMonorepoTargets } from "./monorepo.js";
import { isRichTerminal } from "./ui/renderer.js";
import { renderHeader } from "./ui/widgets/header.js";
import {
  renderProgressSteps,
  type ProgressStep,
} from "./ui/widgets/progress-steps.js";
import {
  renderStatusPanel,
  type StatusCheck,
} from "./ui/widgets/status-panel.js";
import { isBunRuntime } from "./ui/renderer.js";

const UTILS_CONTENT = `import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
`;

const SOURCE_DIRECTIVE = '@source "./components/**/*.tsx";';

interface InitOptions {
  css?: string;
  force?: boolean;
  dryRun?: boolean;
  skills?: boolean;
  compose?: boolean;
  json?: boolean;
  silent?: boolean;
}

export async function init(
  cwdOrOptions?: string | InitOptions,
  maybeOptions?: InitOptions,
) {
  // Support both init(options) and init(cwd, options) signatures
  let cwd: string;
  let options: InitOptions;
  if (typeof cwdOrOptions === "string") {
    cwd = cwdOrOptions;
    options = maybeOptions ?? {};
  } else {
    cwd = process.cwd();
    options = cwdOrOptions ?? {};
  }

  // --- Monorepo workspace selection ---
  const pkgPath = path.join(cwd, "package.json");
  if (!options.json && fs.existsSync(pkgPath) && isMonorepoRoot(cwd)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
      if (pkg.private) {
        const targets = await getMonorepoTargets(cwd);
        if (targets.length === 1) {
          const confirm = await p.confirm({
            message: `Monorepo detected. Initialize ${pc.cyan(targets[0].name)}?`,
          });
          if (p.isCancel(confirm) || !confirm) {
            p.cancel("Aborted.");
            return;
          }
          cwd = targets[0].path;
        } else if (targets.length > 1) {
          const selected = await p.select({
            message:
              "Monorepo detected. Which workspace should be initialized?",
            options: targets.map((t) => ({
              value: t.path,
              label: t.name,
              hint: t.hasConfig
                ? "already configured"
                : t.hasFrameworkConfig
                  ? "has framework config"
                  : undefined,
            })),
          });
          if (p.isCancel(selected)) {
            p.cancel("Aborted.");
            return;
          }
          cwd = selected;
        }
      }
    } catch {
      // Malformed package.json — proceed with cwd as-is
    }
  }

  // --- JSON mode: silent, force, structured output ---
  if (options.json) {
    return initJson(cwd, options);
  }

  // --- Preflight checks ---
  const preflight = await preFlightInit(cwd, {
    css: options.css,
    force: options.force,
  });
  if (preflight.errors.MISSING_DIR) {
    p.log.error("No package.json found in this directory.");
    p.log.info(
      `Run ${pc.cyan("npm init")} first, or change to a project directory.`,
    );
    return;
  }

  p.intro(banner("Init"));

  // --- Rich progress tracking ---
  const useRich = isRichTerminal();
  const useTUI = useRich && isBunRuntime();
  const initSteps: ProgressStep[] = [
    { label: "Detect project", status: "active" },
    { label: "Merge design tokens", status: "pending" },
    { label: "Create config", status: "pending" },
    { label: "Configure AI tooling", status: "pending" },
  ];
  const showProgress = () => {
    if (useRich) {
      p.log.message(renderProgressSteps(initSteps));
    }
  };
  if (useRich) {
    p.log.message(renderHeader("init", VERSION));
  }
  showProgress();

  verbose("detect", `cwd: ${cwd}`);
  const project = detectProject(cwd, options.css);
  verbose("detect", `CSS path: ${project.cssPath ?? "not found"}`);
  verbose("detect", `Tailwind v4: ${project.hasTailwindV4}`);
  verbose("detect", `Has tokens: ${project.hasTokens}`);
  verbose("detect", `Has utils: ${project.hasUtils}`);

  // --- Check for globals.css ---
  if (!project.cssPath) {
    if (options.css) {
      const cssPath = path.resolve(cwd, options.css);
      if (!options.force) {
        const proceed = await p.confirm({
          message: `${options.css} doesn't exist. Create it?`,
        });
        if (p.isCancel(proceed) || !proceed) {
          p.cancel("Aborted.");
          return;
        }
      }
      project.cssPath = cssPath;
    } else {
      p.log.error("Could not find globals.css. Checked:");
      p.log.message(
        [
          "  app/globals.css",
          "  src/app/globals.css",
          "  styles/globals.css",
          "  src/styles/globals.css",
        ].join("\n"),
      );
      p.log.info(`Use ${pc.cyan("--css <path>")} to specify a custom path.`);
      return;
    }
  }

  const relCssPath = path.relative(cwd, project.cssPath);
  p.log.info(`Found ${pc.dim(relCssPath)}`);

  // Step 1 done
  initSteps[0].status = "done";
  initSteps[1].status = "active";
  showProgress();

  // --- Tailwind v4 check ---
  if (project.hasTailwindV4) {
    p.log.info("Tailwind v4 detected");
  } else if (fs.existsSync(project.cssPath)) {
    p.log.warn(
      `${relCssPath} doesn't contain ${pc.dim('@import "tailwindcss"')}. Prototyper UI requires Tailwind CSS v4.`,
    );
  }

  // --- Merge tokens ---
  if (project.hasTokens && !options.force) {
    const replace = await p.confirm({
      message: "Tokens already exist. Replace with latest?",
    });
    if (p.isCancel(replace) || !replace) {
      p.log.warn("Skipped tokens");
    } else {
      applyTokens(project.cssPath, options.dryRun);
    }
  } else {
    applyTokens(project.cssPath, options.dryRun);
  }

  verbose("tokens", `Applied tokens to ${project.cssPath}`);

  // --- Inject @source directive ---
  injectSource(project.cssPath, options.dryRun);

  // Step 2 done
  initSteps[1].status = "done";
  initSteps[2].status = "active";
  showProgress();

  // --- Create lib/utils.ts ---
  if (!project.hasUtils) {
    const utilsPath = getUtilsPath(cwd);
    const relUtilsPath = path.relative(cwd, utilsPath);

    if (options.dryRun) {
      p.log.info(`[dry-run] Would create ${relUtilsPath}`);
    } else {
      try {
        const dir = path.dirname(utilsPath);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(utilsPath, UTILS_CONTENT, "utf-8");
        p.log.success(`Created ${relUtilsPath}`);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        p.log.error(`Could not write to ${relUtilsPath}: ${msg}`);
        process.exitCode = 1;
        return;
      }
    }
  } else {
    p.log.info(pc.dim("lib/utils.ts already exists — skipped"));
  }

  // --- Detect project type and write prototyper.json ---
  verbose("config", "Writing prototyper.json");
  try {
    const hasShadcn = fs.existsSync(path.join(cwd, "components.json"));
    const hasLegacy = fs.existsSync(path.join(cwd, ".prototyper-ui.json"));
    const hasPrototyperJson = fs.existsSync(path.join(cwd, "prototyper.json"));
    verbose(
      "config",
      `shadcn: ${hasShadcn}, legacy: ${hasLegacy}, existing: ${hasPrototyperJson}`,
    );

    if (hasLegacy && !hasPrototyperJson) {
      // Offer migration from legacy config
      const shouldMigrate =
        options.force ||
        (await (async () => {
          const result = await p.confirm({
            message:
              "Found .prototyper-ui.json (legacy). Migrate to prototyper.json?",
          });
          return !p.isCancel(result) && result;
        })());

      if (shouldMigrate) {
        migrateLegacyConfig(cwd, project.cssPath, options.dryRun);
      } else {
        p.log.info(pc.dim("Keeping .prototyper-ui.json"));
      }
    } else if (hasShadcn && !hasPrototyperJson) {
      // Existing shadcn project — create prototyper.json with shadcn.extends: true
      writePrototyperJson(
        cwd,
        project.cssPath,
        { shadcnExtends: true },
        options.dryRun,
      );
    } else {
      // Fresh project or already has prototyper.json — create/update
      writePrototyperJson(cwd, project.cssPath, {}, options.dryRun);
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    p.log.error(`Could not write config: ${msg}`);
    process.exitCode = 1;
    return;
  }

  // --- Validate tsconfig @ alias ---
  validateTsconfigAlias(cwd);

  // Step 3 done
  initSteps[2].status = "done";
  initSteps[3].status = "active";
  showProgress();

  // --- Configure AI tooling (MCP + skills) ---
  if (options.skills !== false && !options.dryRun) {
    await configureAIToolingInteractive(cwd, {
      skipSkills: false,
    });

    // Update prototyper.json with AI configuration state
    const configPath = path.join(cwd, "prototyper.json");
    updateConfigWithAI(configPath, { mcp: true, skills: true });
  } else if (options.dryRun) {
    p.log.info("[dry-run] Would configure AI tooling (MCP + skills)");
  }

  // Step 4 done
  initSteps[3].status = "done";
  showProgress();

  // --- Compose scaffolding ---
  if (options.compose) {
    await scaffoldCompose(cwd, project, options.dryRun);
  }

  // --- Init validation pass (M2.5) ---
  if (!options.dryRun) {
    runInitValidation(cwd, project.cssPath);
    // Show rich validation summary
    if (useRich) {
      const checks = buildValidationChecks(cwd, project.cssPath);
      if (checks.length > 0) {
        p.log.message(renderStatusPanel("Validation", checks));
      }
    }
  }

  // --- PM-aware next steps ---
  const pm = detectPackageManager(cwd);
  const installCmd = addCommand(pm);

  p.note(
    [
      `1. ${pc.cyan(`${installCmd} @base-ui/react class-variance-authority clsx tailwind-merge`)}`,
      `2. ${pc.cyan("prototyper-ui add button")}`,
      `3. ${pc.cyan("https://prototyper-ui.com/docs")}`,
    ].join("\n"),
    "Next steps",
  );

  if (options.compose) {
    const composeImportPath = fs.existsSync(path.join(cwd, "src"))
      ? "@/compose/renderer"
      : "./compose/renderer";
    p.note(
      [
        `1. Import ${pc.cyan("<Compose />")} in your pages: ${pc.cyan(`import { Compose } from "${composeImportPath}"`)}`,
        `2. Pass ${pc.cyan("getSystemPrompt()")} to your AI model`,
        `3. Stream the response and pass the spec to ${pc.cyan("<Compose />")}`,
        `4. Docs: ${pc.cyan("https://prototyper-ui.com/docs/compose")}`,
      ].join("\n"),
      "Compose next steps",
    );
  }

  // --- Version check ---
  const vc = await checkForUpdate();
  if (vc?.needsUpdate) {
    p.log.message(
      pc.dim(`Update available: ${vc.current} → ${pc.cyan(vc.latest)}`),
    );
  }

  p.outro("Done!");
}

// --- JSON mode ---

function handleInitJsonError(
  options: InitOptions,
  payload: Record<string, unknown> | PrototyperError,
): never | void {
  if (options.silent) {
    if (payload instanceof PrototyperError) {
      throw payload;
    }
    const message =
      typeof payload.error === "string" ? payload.error : "Init failed";
    throw new Error(message);
  }

  if (payload instanceof PrototyperError) {
    console.log(JSON.stringify(payload.toJSON()));
    return;
  }

  console.log(JSON.stringify(payload));
}

async function initJson(cwd: string, options: InitOptions) {
  const project = detectProject(cwd, options.css);

  if (!project.cssPath) {
    if (options.css) {
      project.cssPath = path.resolve(cwd, options.css);
    } else {
      const err = new PrototyperError(
        "Could not find globals.css",
        "CSS_NOT_FOUND",
        {
          searchedPaths: [
            "app/globals.css",
            "src/app/globals.css",
            "styles/globals.css",
            "src/styles/globals.css",
          ],
          cwd,
        },
        "Create app/globals.css or set --css <path>",
      );
      return handleInitJsonError(options, err);
    }
  }

  const relCssPath = path.relative(cwd, project.cssPath);
  const result: Record<string, unknown> = {};

  // Tokens
  if (!options.dryRun) {
    applyTokensSilent(project.cssPath);
    injectSourceSilent(project.cssPath);
    result.tokens = relCssPath;
  }

  // Utils
  const utilsPath = getUtilsPath(cwd);
  const relUtilsPath = path.relative(cwd, utilsPath);
  if (!project.hasUtils && !options.dryRun) {
    try {
      const dir = path.dirname(utilsPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(utilsPath, UTILS_CONTENT, "utf-8");
      result.utils = relUtilsPath;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      process.exitCode = 1;
      return handleInitJsonError(options, {
        error: `Could not write to ${relUtilsPath}: ${msg}`,
      });
    }
  }

  // Config file
  if (!options.dryRun) {
    try {
      const hasShadcn = fs.existsSync(path.join(cwd, "components.json"));
      const hasLegacy = fs.existsSync(path.join(cwd, ".prototyper-ui.json"));
      const hasPrototyperJson = fs.existsSync(
        path.join(cwd, "prototyper.json"),
      );

      if (hasLegacy && !hasPrototyperJson) {
        migrateLegacyConfigSilent(cwd, project.cssPath);
        result.migrated = true;
      }

      const shadcnExtends = hasShadcn && !hasPrototyperJson;
      writePrototyperJsonSilent(cwd, project.cssPath, { shadcnExtends });

      const componentsDir = fs.existsSync(path.join(cwd, "src"))
        ? "src/components"
        : "components";
      result.manifest = "prototyper.json";
      result.css = relCssPath;
      result.componentsDir = componentsDir;
      if (shadcnExtends) {
        result.shadcnExtends = true;
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      process.exitCode = 1;
      return handleInitJsonError(options, {
        error: `Could not write config: ${msg}`,
      });
    }
  }

  result.packageManager = detectPackageManager(cwd);
  result.dependencies = [
    "@base-ui/react",
    "class-variance-authority",
    "clsx",
    "tailwind-merge",
  ];

  if (options.compose) {
    const hasSrc = fs.existsSync(path.join(cwd, "src"));
    const composeDir = path.join(cwd, hasSrc ? "src/compose" : "compose");

    const prefix = hasSrc ? "src/compose" : "compose";
    const writtenFiles: string[] = [];
    if (!options.dryRun) {
      try {
        fs.mkdirSync(composeDir, { recursive: true });
        for (const file of COMPOSE_FILES) {
          const filePath = path.join(composeDir, file.filename);
          if (!fs.existsSync(filePath)) {
            fs.writeFileSync(filePath, file.content, "utf-8");
            writtenFiles.push(`${prefix}/${file.filename}`);
          }
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        process.exitCode = 1;
        return handleInitJsonError(options, {
          error: `Could not write to ${prefix}: ${msg}`,
        });
      }
    }

    result.compose = {
      files: writtenFiles,
    };
    result.dependencies = [
      ...(result.dependencies as string[]),
      "@prototyperco/compose",
      "zod",
    ];
  }

  if (!options.silent) {
    console.log(JSON.stringify(result, null, 2));
  }

  return result;
}

// --- Compose scaffolding ---

const COMPOSE_CATALOG = `import { defineCatalog, defineAction } from "@prototyperco/compose/catalog";
import { z } from "zod";

/**
 * Your Compose catalog.
 * Add custom actions here — components come from the Prototyper UI registry.
 */
export const catalog = defineCatalog({
  components: {},  // Components are auto-provided by prototyperComponents registry
  actions: {
    // Example: custom action for your app
    // submitForm: defineAction({
    //   description: "Submit form data to your API",
    //   params: z.object({ formId: z.string() }),
    // }),
  },
});
`;

const COMPOSE_RENDERER = `"use client";

import { Renderer } from "@prototyperco/compose/react";
import { prototyperComponents } from "@prototyperco/compose/components";
import type { Spec, StateModel } from "@prototyperco/compose/core";

interface ComposeRendererProps {
  spec: Spec;
  onStateChange?: (state: StateModel) => void;
}

export function ComposeRenderer({ spec, onStateChange }: ComposeRendererProps) {
  return (
    <Renderer
      spec={spec}
      registry={prototyperComponents}
      onStateChange={onStateChange}
    />
  );
}
`;

const COMPOSE_AI = `import { buildSystemPrompt, buildUserPrompt } from "@prototyperco/compose/catalog";
import { createStreamCompiler } from "@prototyperco/compose/core";
import type { Spec } from "@prototyperco/compose/core";

/**
 * Get the system prompt for your AI model.
 * @param mode - "generate" for JSONL only, "chat" for conversational + fenced specs
 */
export function getSystemPrompt(mode: "generate" | "chat" = "generate") {
  // Uses the built-in Prototyper UI catalog
  // To use a custom catalog, import yours and pass it to buildSystemPrompt
  return fetch("/compose/prompt.txt?mode=" + mode).then(r => r.text());
}

/**
 * Get the JSON Schema for structured output mode.
 */
export function getJsonSchema() {
  return fetch("/compose/schema.json").then(r => r.json());
}

/**
 * Create a stream compiler for processing JSONL patches.
 */
export { createStreamCompiler };

/**
 * Build a user prompt with optional refinement context.
 */
export function getUserPrompt(
  prompt: string,
  currentSpec?: Spec | null,
) {
  return buildUserPrompt(prompt, {
    currentSpec,
  });
}
`;

interface ComposeFile {
  name: string;
  filename: string;
  content: string;
  description: string;
}

const COMPOSE_FILES: ComposeFile[] = [
  {
    name: "catalog",
    filename: "catalog.ts",
    content: COMPOSE_CATALOG,
    description: "Component & action definitions",
  },
  {
    name: "renderer",
    filename: "renderer.tsx",
    content: COMPOSE_RENDERER,
    description: "Ready-to-use <ComposeRenderer> component",
  },
  {
    name: "ai",
    filename: "ai.ts",
    content: COMPOSE_AI,
    description: "AI integration helpers",
  },
];

async function scaffoldCompose(
  cwd: string,
  _project: { cssPath: string | null },
  dryRun?: boolean,
) {
  const s = p.spinner();
  s.start("Scaffolding Compose integration");

  const hasSrc = fs.existsSync(path.join(cwd, "src"));
  const composeDir = path.join(cwd, hasSrc ? "src/compose" : "compose");

  if (dryRun) {
    s.stop("Compose scaffolding (dry run)");
    for (const file of COMPOSE_FILES) {
      p.log.info(
        `[dry-run] Would create ${path.relative(cwd, path.join(composeDir, file.filename))}`,
      );
    }
    return;
  }

  // Create directory and write files (skip if they exist)
  let created = 0;
  const createdFiles: string[] = [];

  try {
    fs.mkdirSync(composeDir, { recursive: true });

    for (const file of COMPOSE_FILES) {
      const filePath = path.join(composeDir, file.filename);
      const relPath = path.relative(cwd, filePath);

      if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, file.content, "utf-8");
        created++;
        createdFiles.push(relPath);
      } else {
        p.log.info(pc.dim(`${relPath} already exists — skipped`));
      }
    }
  } catch (err) {
    s.stop(pc.red("Failed"));
    const msg = err instanceof Error ? err.message : String(err);
    p.log.error(`Could not write to ${path.relative(cwd, composeDir)}: ${msg}`);
    process.exitCode = 1;
    return;
  }

  s.stop(`Compose scaffolded (${created} file${created !== 1 ? "s" : ""})`);

  // Print summary
  if (created > 0) {
    const prefix = hasSrc ? "src/compose" : "compose";
    const lines = COMPOSE_FILES.map(
      (f) => `    ${prefix}/${f.filename.padEnd(16)} → ${f.description}`,
    );
    p.note([pc.green("Created:"), ...lines].join("\n"), "Compose scaffolded!");
  }
}

// --- Helpers ---

function applyTokens(cssPath: string, dryRun?: boolean) {
  const relPath = path.relative(process.cwd(), cssPath);

  if (dryRun) {
    // Enhanced dry-run: show summary of what would change
    const existing = fs.existsSync(cssPath)
      ? fs.readFileSync(cssPath, "utf-8")
      : "";
    const merged = mergeTokensIntoCSS(existing, TOKENS_CSS);
    const lines = TOKENS_CSS.split("\n").length;
    const hasTokens = existing.includes("PROTOTYPER UI TOKENS START");

    if (existing === merged) {
      p.log.info("Tokens already up to date");
    } else {
      const verb = hasTokens ? "Replace" : "Insert";
      p.note(
        pc.dim(`${verb} ${lines}-line token block in ${relPath}`),
        "Dry run",
      );
    }
    return;
  }

  applyTokensSilent(cssPath);
  p.log.success(`Merged tokens into ${relPath}`);
}

function applyTokensSilent(cssPath: string) {
  const existing = fs.existsSync(cssPath)
    ? fs.readFileSync(cssPath, "utf-8")
    : "";
  const merged = mergeTokensIntoCSS(existing, TOKENS_CSS);

  const dir = path.dirname(cssPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(cssPath, merged, "utf-8");
}

/**
 * Inject @source directive into CSS for Tailwind component scanning.
 * Only adds if not already present.
 */
function injectSource(cssPath: string, dryRun?: boolean) {
  if (!fs.existsSync(cssPath)) return;

  const content = fs.readFileSync(cssPath, "utf-8");
  if (content.includes("@source")) return; // Already has a @source directive

  if (dryRun) {
    p.log.info(
      `[dry-run] Would inject ${pc.dim(SOURCE_DIRECTIVE)} into ${path.relative(process.cwd(), cssPath)}`,
    );
    return;
  }

  injectSourceSilent(cssPath);
  p.log.success(
    `Injected ${pc.dim("@source")} directive for component scanning`,
  );
}

function injectSourceSilent(cssPath: string) {
  if (!fs.existsSync(cssPath)) return;

  const content = fs.readFileSync(cssPath, "utf-8");
  if (content.includes("@source")) return;

  // Insert after the last @import line
  const lines = content.split("\n");
  let insertAfter = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim().startsWith("@import ")) {
      insertAfter = i;
    }
  }

  if (insertAfter === -1) {
    // No imports — prepend
    fs.writeFileSync(cssPath, SOURCE_DIRECTIVE + "\n\n" + content, "utf-8");
  } else {
    const before = lines.slice(0, insertAfter + 1).join("\n");
    const after = lines.slice(insertAfter + 1).join("\n");
    fs.writeFileSync(
      cssPath,
      before + "\n" + SOURCE_DIRECTIVE + "\n" + after,
      "utf-8",
    );
  }
}

/**
 * Validate that tsconfig.json has a @/* path alias configured.
 */
function validateTsconfigAlias(cwd: string) {
  const tsconfigPath = path.join(cwd, "tsconfig.json");
  if (!fs.existsSync(tsconfigPath)) return;

  try {
    const content = fs.readFileSync(tsconfigPath, "utf-8");
    // Strip single-line comments for basic JSON parsing
    const stripped = content.replace(/\/\/.*$/gm, "");
    const tsconfig = JSON.parse(stripped);
    const paths = tsconfig?.compilerOptions?.paths;

    if (!paths || !paths["@/*"]) {
      p.log.warn(
        `tsconfig.json is missing ${pc.cyan('"@/*"')} path alias. Components use ${pc.dim("@/components/proto/...")} imports.`,
      );
      p.log.message(
        `  Add to compilerOptions.paths: ${pc.cyan('"@/*": ["./*"]')} or ${pc.cyan('"@/*": ["./src/*"]')}`,
      );
    }
  } catch {
    // Can't parse tsconfig — skip silently
  }
}

/**
 * Run a quick validation pass after init and show a summary.
 * Checks that all expected artifacts were created successfully.
 */
export function runInitValidation(cwd: string, cssPath: string | null): void {
  const checks: Array<{ label: string; ok: boolean; hint?: string }> = [];

  // 1. prototyper.json created
  const hasConfig = fs.existsSync(path.join(cwd, "prototyper.json"));
  checks.push({ label: "prototyper.json created", ok: hasConfig });

  // 2. Tokens merged
  let hasTokens = false;
  if (cssPath && fs.existsSync(cssPath)) {
    const css = fs.readFileSync(cssPath, "utf-8");
    hasTokens = css.includes("PROTOTYPER UI TOKENS START");
  }
  checks.push({ label: "Tokens merged", ok: hasTokens });

  // 3. @source added
  let hasSource = false;
  if (cssPath && fs.existsSync(cssPath)) {
    const css = fs.readFileSync(cssPath, "utf-8");
    hasSource = css.includes("@source");
  }
  checks.push({
    label: "@source added",
    ok: hasSource,
    hint: 'Add @source "./components/**/*.tsx"; to your CSS for Tailwind scanning',
  });

  // 4. tsconfig alias
  let hasTsconfigAlias = false;
  const tsconfigPath = path.join(cwd, "tsconfig.json");
  if (fs.existsSync(tsconfigPath)) {
    try {
      const content = fs
        .readFileSync(tsconfigPath, "utf-8")
        .replace(/\/\/.*$/gm, "");
      const tsconfig = JSON.parse(content);
      hasTsconfigAlias = !!tsconfig?.compilerOptions?.paths?.["@/*"];
    } catch {
      // Can't parse — treat as unknown
    }
  }
  checks.push({
    label: "tsconfig alias",
    ok: hasTsconfigAlias,
    hint: 'Add "paths": { "@/*": ["./src/*"] } to tsconfig.json compilerOptions',
  });

  // 5. MCP configured (check for .claude or .vscode MCP settings)
  const hasMcp =
    fs.existsSync(path.join(cwd, ".claude", "settings.local.json")) ||
    fs.existsSync(path.join(cwd, ".vscode", "mcp.json"));
  checks.push({ label: "MCP configured", ok: hasMcp });

  // Only show the summary if there are any warnings
  const hasWarnings = checks.some((c) => !c.ok);
  if (!hasWarnings) return;

  // Show validation summary
  const lines = checks.map((c) => {
    const icon = c.ok ? pc.green("\u2713") : pc.yellow("\u26A0");
    const label = c.ok ? c.label : pc.yellow(c.label);
    return `${icon} ${label}`;
  });

  const warnings = checks.filter((c) => !c.ok && c.hint);
  if (warnings.length > 0) {
    lines.push("");
    for (const w of warnings) {
      lines.push(pc.dim(`  Fix: ${w.hint}`));
    }
  }

  p.note(lines.join("\n"), "Validation");
}

/**
 * Build StatusCheck entries for the rich validation panel.
 */
function buildValidationChecks(
  cwd: string,
  cssPath: string | null,
): StatusCheck[] {
  const checks: StatusCheck[] = [];

  const hasConfig = fs.existsSync(path.join(cwd, "prototyper.json"));
  checks.push({
    name: "config",
    status: hasConfig ? "pass" : "fail",
    message: hasConfig ? "prototyper.json created" : "prototyper.json missing",
    fix: hasConfig ? undefined : "Run init again",
  });

  let hasTokens = false;
  if (cssPath && fs.existsSync(cssPath)) {
    hasTokens = fs
      .readFileSync(cssPath, "utf-8")
      .includes("PROTOTYPER UI TOKENS START");
  }
  checks.push({
    name: "tokens",
    status: hasTokens ? "pass" : "warn",
    message: hasTokens ? "Tokens merged" : "Tokens not found in CSS",
  });

  let hasSource = false;
  if (cssPath && fs.existsSync(cssPath)) {
    hasSource = fs.readFileSync(cssPath, "utf-8").includes("@source");
  }
  checks.push({
    name: "source",
    status: hasSource ? "pass" : "warn",
    message: hasSource
      ? "@source directive added"
      : "@source directive missing",
    fix: hasSource
      ? undefined
      : 'Add @source "./components/**/*.tsx"; to your CSS',
  });

  const hasMcp =
    fs.existsSync(path.join(cwd, ".claude", "settings.local.json")) ||
    fs.existsSync(path.join(cwd, ".vscode", "mcp.json"));
  checks.push({
    name: "mcp",
    status: hasMcp ? "pass" : "info",
    message: hasMcp ? "MCP configured" : "MCP not configured (optional)",
  });

  return checks;
}

/**
 * Build the prototyper.json config object for a project.
 */
function buildPrototyperConfig(
  cwd: string,
  cssPath: string,
  opts: { shadcnExtends?: boolean },
): PrototyperConfig {
  const relCss = path.relative(cwd, cssPath);

  const overrides: Record<string, unknown> = {
    $schema: "https://prototyper-ui.com/schema.json",
    tailwind: { css: relCss },
  };

  // If shadcn project, read aliases from components.json
  if (opts.shadcnExtends) {
    overrides.shadcn = { extends: true };

    const componentsJsonPath = path.join(cwd, "components.json");
    if (fs.existsSync(componentsJsonPath)) {
      try {
        const shadcnConfig = JSON.parse(
          fs.readFileSync(componentsJsonPath, "utf-8"),
        );
        const aliases = shadcnConfig.aliases;
        if (aliases) {
          overrides.aliases = {
            // Derive proto path from shadcn's ui alias
            proto: aliases.ui
              ? aliases.ui.replace(/\/ui$/, "/proto")
              : "@/components/proto",
            utils: aliases.utils ?? "@/lib/utils",
            lib: aliases.lib ?? "@/lib",
            hooks: aliases.hooks ?? "@/hooks",
          };
        }
      } catch {
        // Malformed components.json — use defaults
      }
    }
  }

  return defaultConfig(overrides as Partial<PrototyperConfig>);
}

function writePrototyperJson(
  cwd: string,
  cssPath: string,
  opts: { shadcnExtends?: boolean },
  dryRun?: boolean,
) {
  const configPath = path.join(cwd, "prototyper.json");
  const relConfig = path.relative(cwd, configPath);

  if (dryRun) {
    p.log.info(`[dry-run] Would create ${relConfig}`);
    return;
  }

  writePrototyperJsonSilent(cwd, cssPath, opts);

  if (opts.shadcnExtends) {
    p.log.success(`Created ${relConfig} ${pc.dim("(shadcn.extends: true)")}`);
  } else {
    p.log.success(`Created ${relConfig}`);
  }
}

function writePrototyperJsonSilent(
  cwd: string,
  cssPath: string,
  opts: { shadcnExtends?: boolean },
) {
  const config = buildPrototyperConfig(cwd, cssPath, opts);
  const configPath = path.join(cwd, "prototyper.json");

  // Serialize with clean output (remove internal defaults that match schema defaults)
  const output: Record<string, unknown> = {
    $schema: "https://prototyper-ui.com/schema.json",
    $version: config.$version,
    aliases: config.aliases,
    tailwind: config.tailwind,
  };

  if (config.ai.mcp || config.ai.skills) {
    output.ai = config.ai;
  }

  if (config.shadcn.extends) {
    output.shadcn = config.shadcn;
  }

  fs.writeFileSync(configPath, JSON.stringify(output, null, 2) + "\n", "utf-8");
}

function migrateLegacyConfig(cwd: string, cssPath: string, dryRun?: boolean) {
  const legacyPath = path.join(cwd, ".prototyper-ui.json");

  if (dryRun) {
    p.log.info("[dry-run] Would migrate .prototyper-ui.json → prototyper.json");
    return;
  }

  migrateLegacyConfigSilent(cwd, cssPath);
  p.log.success("Migrated .prototyper-ui.json → prototyper.json");
}

function migrateLegacyConfigSilent(cwd: string, cssPath: string) {
  const legacyPath = path.join(cwd, ".prototyper-ui.json");

  // Write the new config
  writePrototyperJsonSilent(cwd, cssPath, {});

  // Remove the legacy file
  if (fs.existsSync(legacyPath)) {
    fs.unlinkSync(legacyPath);
  }
}
