import fs from "node:fs";
import path from "node:path";
import { Command } from "commander";

const pkg = JSON.parse(
  fs.readFileSync(new URL("../package.json", import.meta.url), "utf-8"),
);
import { init } from "./init.js";
import { add } from "./add.js";
import { update } from "./update.js";
import { diff } from "./diff.js";
import { doctor } from "./doctor.js";
import { inspect } from "./inspect.js";
import { initMachineMode } from "./machine-mode-init.js";
import { mcpServe, mcpInit } from "./mcp.js";
import { skillsList, skillsUpdate, skillsRemove } from "./skills-manage.js";
import { mcpStatus, mcpUpdate } from "./mcp-manage.js";
import {
  bridgeStart,
  bridgeStatus,
  bridgeStop,
  bridgeSessions,
} from "./bridge.js";
import { create } from "./create.js";
import { suggest } from "./suggest.js";
import { scaffold } from "./scaffold.js";
import { auditPage } from "./audit.js";
import { propsLookup } from "./props.js";
import { themeExport } from "./theme.js";
import { exportContext } from "./context-export.js";
import { browse } from "./browse.js";
import {
  registryAdd,
  registryRemove,
  registryList,
} from "./registry-manage.js";
import { search } from "./search.js";
import { setupPlatform } from "./setup.js";
import { setVerbose, verbose } from "./verbose.js";
import { PrototyperError } from "./errors.js";
import { logger } from "./logger.js";
import { z } from "zod";

function withExitCode(fn: (...args: any[]) => Promise<unknown>) {
  return async (...args: any[]) => {
    try {
      await fn(...args);
    } catch (error) {
      // Check if parent command has --json flag set
      const opts = program.opts();
      const isJson = opts.json || process.argv.includes("--json");

      if (error instanceof PrototyperError) {
        if (isJson) {
          console.log(JSON.stringify(error.toJSON()));
        } else {
          logger.error(error.message);
          if (error.cause) {
            const causeMsg =
              error.cause instanceof Error
                ? error.cause.message
                : String(error.cause);
            logger.warn(`Cause: ${causeMsg}`);
          }
          if (error.suggestion) {
            logger.info(`Suggestion: ${error.suggestion}`);
          }
        }
      } else if (error instanceof z.ZodError) {
        if (isJson) {
          console.log(
            JSON.stringify({
              error: "Validation error",
              code: "VALIDATION_ERROR",
              fields: error.flatten().fieldErrors,
            }),
          );
        } else {
          logger.error("Validation error:");
          for (const issue of error.issues) {
            const fieldPath = issue.path.join(".");
            logger.warn(`  ${fieldPath || "(root)"}: ${issue.message}`);
          }
        }
      } else {
        const message = error instanceof Error ? error.message : String(error);
        if (isJson) {
          console.log(
            JSON.stringify({ error: message, code: "UNKNOWN_ERROR" }),
          );
        } else {
          logger.error(message);
        }
      }
      process.exitCode = 1;
    }
  };
}

/** Detect what the user likely wants based on project state */
export function detectIntent(cwd: string): "create" | "init" | "interactive" {
  const hasPackageJson = fs.existsSync(path.join(cwd, "package.json"));
  if (!hasPackageJson) return "create";

  const hasConfig = fs.existsSync(path.join(cwd, "prototyper.json"));
  if (!hasConfig) return "init";

  return "interactive";
}

/** Show interactive command picker when no subcommand is given */
async function runInteractive(): Promise<void> {
  const cwd = process.cwd();
  const intent = detectIntent(cwd);

  verbose(
    "detect",
    `package.json: ${fs.existsSync(path.join(cwd, "package.json"))}`,
  );
  verbose(
    "detect",
    `prototyper.json: ${fs.existsSync(path.join(cwd, "prototyper.json"))}`,
  );
  verbose("detect", `Intent: ${intent}`);

  if (intent === "create") {
    const isBun = typeof (globalThis as any).Bun !== "undefined";
    const { isRichTerminal } = await import("./ui/renderer.js");

    if (isBun && isRichTerminal()) {
      const { launchTUI } = await import("./tui/app.js");
      await launchTUI({ initialRoute: { type: "create" } });
      return;
    }

    // Dynamically import clack only when needed
    const p = await import("@clack/prompts");
    const pc = (await import("picocolors")).default;
    p.log.info(
      `No package.json found. Run ${pc.cyan("bunx @prototyperco/cli create <name>")} to create a new project.`,
    );
    return;
  }

  if (intent === "init") {
    const p = await import("@clack/prompts");
    const pc = (await import("picocolors")).default;
    p.log.info(`No prototyper.json found. Running ${pc.cyan("init")}...`);
    await init();
    return;
  }

  // intent === "interactive" — show picker
  if (!process.stdin.isTTY) {
    // Non-interactive: show help
    program.help();
    return;
  }

  // Launch unified React TUI if Bun + rich terminal
  const isBun = typeof (globalThis as any).Bun !== "undefined";
  const { isRichTerminal } = await import("./ui/renderer.js");

  if (isBun && isRichTerminal()) {
    const { launchTUI } = await import("./tui/app.js");
    await launchTUI();
    return;
  }

  // Fallback: clack command picker for non-TTY in Bun terminals that are not rich enough
  const p = await import("@clack/prompts");
  const pc = (await import("picocolors")).default;
  const { banner } = await import("./utils.js");

  p.intro(banner());

  if (!isBun) {
    p.log.info(
      `${pc.dim("Tip:")} Run with ${pc.cyan("bunx @prototyperco/cli")} for the full terminal experience.`,
    );
  }

  const command = await p.select({
    message: "What would you like to do?",
    options: [
      {
        value: "add",
        label: "Add components",
        hint: "install new components from the registry",
      },
      {
        value: "browse",
        label: "Browse components",
        hint: "interactive component catalog",
      },
      {
        value: "update",
        label: "Update components",
        hint: "update installed components to latest",
      },
      {
        value: "diff",
        label: "Diff components",
        hint: "compare local components with registry",
      },
      {
        value: "doctor",
        label: "Doctor",
        hint: "check project health and configuration",
      },
      { value: "theme", label: "Theme", hint: "export or update theme tokens" },
    ],
  });

  if (p.isCancel(command)) {
    p.cancel("Cancelled.");
    return;
  }

  switch (command) {
    case "add":
      await add([]);
      break;
    case "browse":
      await browse();
      break;
    case "update":
      await update();
      break;
    case "diff":
      await diff([]);
      break;
    case "doctor":
      await doctor();
      break;
    case "theme":
      await themeExport({});
      break;
  }
}

const program = new Command();

program
  .name("prototyper-ui")
  .description(
    "Bun-only CLI for Prototyper UI — design tokens, utilities, and components",
  )
  .version(pkg.version)
  .option("--verbose", "Show detailed logs for every step")
  .hook("preAction", (thisCommand) => {
    const opts = thisCommand.optsWithGlobals();
    if (opts.verbose) {
      setVerbose(true);
    }
  });

program
  .command("setup")
  .description("Set up Prototyper AI tooling in one step (MCP + skills)")
  .option("--json", "Output JSON")
  .option("--skip-skills", "Configure MCP only")
  .action(withExitCode(setupPlatform));

// When no subcommand is given, run interactive mode
program.action(
  withExitCode(async () => {
    // Read --verbose before interactive mode
    const opts = program.opts();
    if (opts.verbose) {
      setVerbose(true);
    }
    await runInteractive();
  }),
);

program
  .command("create")
  .description("Create a new project with Prototyper UI pre-configured")
  .argument("<name>", "Project directory name (e.g. my-app)")
  .option(
    "--template <framework>",
    "Framework template (nextjs, vite, remix, astro)",
  )
  .option("--demo", "Include a demo page showcasing starter components")
  .action(withExitCode(create));

program
  .command("init")
  .description(
    "Add Prototyper UI design tokens, utilities, and base styles to your project",
  )
  .option("--css <path>", "Path to your globals.css file")
  .option("--force", "Skip confirmation prompts")
  .option("--dry-run", "Preview changes without writing files")
  .option("--skills", "Also install Claude Code skills")
  .option("--no-skills", "Skip Claude Code skills installation")
  .option("--compose", "Scaffold Compose integration files")
  .option("--json", "Output JSON (for LLM-driven setup)")
  .action(withExitCode(init));

program
  .command("add")
  .description(
    "Add components or integrations to your project (use 'add compose' for Compose)",
  )
  .argument(
    "[components...]",
    "Component names to install (e.g. button dialog) or 'compose'",
  )
  .option(
    "--dir <path>",
    "Components directory (default: components/ or src/components/)",
  )
  .option("--all", "Install all available components")
  .option("--force", "Overwrite existing files without asking")
  .option("--dry-run", "Preview changes without writing files")
  .option("--no-install", "Skip automatic dependency installation")
  .option(
    "--provider <provider>",
    "AI provider for compose scaffold (anthropic or openai)",
  )
  .option("--json", "Output JSON (for LLM-driven setup)")
  .action(withExitCode(add));

program
  .command("browse")
  .description("Interactive component catalog browser")
  .action(withExitCode(browse));

program
  .command("update")
  .description("Update installed components to latest versions")
  .option("--dir <path>", "Components directory")
  .option("--force", "Update all without prompting")
  .option("--dry-run", "Preview changes without writing")
  .option("--json", "Output JSON")
  .action(withExitCode(update));

program
  .command("diff")
  .description("Show differences between local components and the registry")
  .argument(
    "[components...]",
    "Component names to diff (default: all installed)",
  )
  .option("--dir <path>", "Components directory")
  .option("--json", "Output JSON")
  .action(withExitCode(diff));

program
  .command("doctor")
  .description("Check project health and configuration")
  .option("--json", "Output structured JSON results")
  .option("--fix", "Auto-fix resolvable issues")
  .action(withExitCode(doctor));

program
  .command("inspect")
  .description("Inspect a component — variants, tokens, exports, dependencies")
  .argument("<name>", "Component name (e.g. button, dialog)")
  .option("--json", "Output JSON")
  .action(withExitCode(inspect));

program
  .command("suggest")
  .description(
    "Scan your code and suggest Prototyper UI components to replace raw HTML patterns",
  )
  .option("--json", "Output JSON")
  .action(withExitCode(suggest));

program
  .command("props")
  .description(
    "Quick reference for a component's props, variants, events, and exports",
  )
  .argument("<components...>", "Component names (e.g. button select dialog)")
  .option("--json", "Output structured JSON")
  .action(withExitCode(propsLookup));

program
  .command("export:context")
  .description(
    "Generate a single AI context file with project components, theme, and structure",
  )
  .option("--output <path>", "Write to a file instead of stdout")
  .option("--json", "Output structured JSON")
  .option("--clipboard", "Copy to clipboard (macOS)")
  .action(
    withExitCode(
      async (options: {
        output?: string;
        json?: boolean;
        clipboard?: boolean;
      }) => {
        await exportContext(process.cwd(), options);
      },
    ),
  );

program
  .command("audit")
  .description(
    "Scan page/component files and check which Prototyper UI imports are installed",
  )
  .argument("<files...>", "File paths to audit (e.g. app/settings/page.tsx)")
  .option("--json", "Output structured JSON results")
  .option("--fix", "Auto-install missing components")
  .action(withExitCode(auditPage));

program
  .command("scaffold")
  .description(
    "Scaffold a full page from a template with pre-selected components",
  )
  .argument("[template]", "Template name (form-page, dashboard, settings)")
  .option("--output <path>", "Custom output path for the page file")
  .option("--json", "Output JSON")
  .action(withExitCode(scaffold));

const theme = program
  .command("theme")
  .description("Theme management — export and customize design tokens");

theme
  .command("export")
  .description("Generate OKLCH CSS tokens from theme parameters")
  .option(
    "--output <path>",
    "Write tokens to a CSS file (e.g. app/globals.css)",
  )
  .option("--json", "Output JSON with params and CSS")
  .action(withExitCode(themeExport));

const mcp = program
  .command("mcp")
  .description("MCP server for AI assistants (Claude Code, Cursor, VS Code)")
  .action(withExitCode(mcpServe));

mcp
  .command("init")
  .description("Auto-configure MCP in Claude Code, Cursor, and VS Code")
  .option("--json", "Output JSON")
  .action(withExitCode(mcpInit));

mcp
  .command("update")
  .description("Update MCP server configuration to latest version")
  .option("--json", "Output JSON")
  .action(withExitCode(mcpUpdate));

mcp
  .command("status")
  .description("Show MCP configuration status for all AI tools")
  .option("--json", "Output JSON")
  .action(withExitCode(mcpStatus));

// -- Bridge --
const bridgeCmd = program
  .command("bridge")
  .description("Live Canvas — live AI-to-browser design server");

bridgeCmd
  .command("start")
  .description("Start the bridge server")
  .option("-p, --port <port>", "Port to listen on (default: 4321)")
  .action(withExitCode(bridgeStart));

bridgeCmd
  .command("status")
  .description("Check if the bridge server is running")
  .option("-p, --port <port>", "Port to check (default: 4321)")
  .option("--json", "Output JSON")
  .action(withExitCode(bridgeStatus));

bridgeCmd
  .command("stop")
  .description("Stop the bridge server")
  .option("-p, --port <port>", "Port to check (default: 4321)")
  .action(withExitCode(bridgeStop));

bridgeCmd
  .command("sessions")
  .description("List active bridge sessions")
  .option("-p, --port <port>", "Port to check (default: 4321)")
  .option("--json", "Output JSON")
  .action(withExitCode(bridgeSessions));

// -- Skills --
const skillsCmd = program
  .command("skills")
  .description("Manage AI skills for Claude Code and Cursor");

skillsCmd
  .command("update")
  .description("Update installed skills to latest version")
  .option("--force", "Overwrite without prompting")
  .option("--json", "Output JSON")
  .action(withExitCode(skillsUpdate));

skillsCmd
  .command("list")
  .description("Show installed skills and their versions")
  .option("--json", "Output JSON")
  .action(withExitCode(skillsList));

skillsCmd
  .command("remove")
  .description("Remove installed skill files")
  .option("--force", "Remove without prompting")
  .option("--json", "Output JSON")
  .action(withExitCode(skillsRemove));

// -- Registry --
// Unified subcommand for both consuming and authoring registries.
function collect(val: string, arr: string[]): string[] {
  arr.push(val);
  return arr;
}

const registryCmd = program
  .command("registry")
  .description("Manage, create, and publish component registries");

// Consumer commands: configure which registries you pull from
registryCmd
  .command("add")
  .argument("<mapping>", "@namespace=https://url/{name}.json")
  .option(
    "--header <header>",
    "Auth header (Key=Value), can be repeated",
    collect,
    [],
  )
  .description("Add a component registry source")
  .action(
    withExitCode(async (mapping: string, opts: { header?: string[] }) => {
      await registryAdd(mapping, opts);
    }),
  );

registryCmd
  .command("remove")
  .argument("<namespace>", "Registry namespace to remove (e.g. @acme)")
  .description("Remove a component registry source")
  .action(
    withExitCode(async (namespace: string) => {
      await registryRemove(namespace);
    }),
  );

registryCmd
  .command("list")
  .description("List all configured registry sources")
  .action(withExitCode(registryList));

// Author commands: create and publish your own registry
registryCmd
  .command("init")
  .description("Scaffold a registry.json template for authoring")
  .option("--force", "Overwrite existing registry.json")
  .option("--json", "JSON output")
  .action(
    withExitCode(async (opts: { force?: boolean; json?: boolean }) => {
      const { registryInit } = await import("./registry-init.js");
      await registryInit(opts);
    }),
  );

registryCmd
  .command("validate")
  .argument("[input]", "Path to registry.json", "registry.json")
  .option("--json", "JSON output")
  .description("Validate a registry.json without building")
  .action(
    withExitCode(async (input: string, opts: { json?: boolean }) => {
      const { registryValidate } = await import("./registry-validate.js");
      await registryValidate(input, opts);
    }),
  );

registryCmd
  .command("build")
  .argument("[input]", "Path to registry.json", "registry.json")
  .option("-o, --output <dir>", "Output directory", "public/r")
  .option("--dry-run", "Validate without writing")
  .option("--json", "JSON output")
  .description("Build registry JSON files ready to host")
  .action(
    withExitCode(
      async (
        input: string,
        opts: { output: string; dryRun?: boolean; json?: boolean },
      ) => {
        const { buildRegistry } = await import("./build.js");
        await buildRegistry(input, opts);
      },
    ),
  );

// -- Search --
program
  .command("search")
  .argument("[query...]", "Search query, optionally prefixed with @registry")
  .option("--all", "Search all configured registries")
  .option("--json", "Output structured JSON")
  .description("Search for components across registries")
  .action(
    withExitCode(
      async (query: string[], opts: { all?: boolean; json?: boolean }) => {
        await search(query, opts);
      },
    ),
  );

program
  .command("migrate")
  .description(
    "Apply transforms to installed components (icons, rtl, prefix, css-vars)",
  )
  .argument("<transform>", "Transform to apply: icons, rtl, prefix, css-vars")
  .option("--force", "Apply without confirmation")
  .option("--dry-run", "Preview changes only")
  .option("--json", "JSON output")
  .action(
    withExitCode(
      async (
        transform: string,
        opts: { force?: boolean; dryRun?: boolean; json?: boolean },
      ) => {
        const { migrate } = await import("./migrate.js");
        await migrate(transform, opts);
      },
    ),
  );

const machineMode = program
  .command("machine-mode")
  .description("Set up installable machine mode routes and runtime");

machineMode
  .command("init")
  .description("Scaffold machine mode for a Next.js App Router project")
  .option("--dir <path>", "Project directory (default: current directory)")
  .option(
    "--machine-base-path <path>",
    "Base route path for machine endpoints (default: machine)",
  )
  .option("--force", "Skip confirmation prompts")
  .option("--dry-run", "Preview changes without writing files")
  .option("--json", "Output JSON (for LLM-driven setup)")
  .action(withExitCode(initMachineMode));

async function main(): Promise<void> {
  const isBun = typeof (globalThis as any).Bun !== "undefined";

  if (!isBun) {
    logger.error(
      "Prototyper UI CLI requires Bun. Install Bun from https://bun.sh and run the CLI with `bunx @prototyperco/cli`.",
    );
    process.exitCode = 1;
    return;
  }

  await program.parseAsync(process.argv);
}

void main();
