import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { detectPackageManager, addCommand, banner } from "./utils.js";
import { loadConfig } from "./config.js";

// ---------------------------------------------------------------------------
// Route template
// ---------------------------------------------------------------------------

/**
 * Generate the API route handler source code for compose.
 *
 * @param provider - The AI provider to use in the route handler.
 * @param catalogAlias - The import alias for the catalog file (e.g. "@/lib/prototyper-catalog").
 * @returns The route.ts file contents as a string.
 *
 * @example
 * ```ts
 * const code = routeTemplate("anthropic", "@/lib/prototyper-catalog")
 * // => 'import { createComposeHandler } from "@prototyperco/compose/server"\n...'
 * ```
 */
function routeTemplate(
  provider: "anthropic" | "openai",
  catalogAlias: string,
): string {
  return `import { createComposeHandler } from "@prototyperco/compose/server"
import { catalog } from "${catalogAlias}"

export const POST = createComposeHandler({
  provider: "${provider}",
  catalog,
})
`;
}

// ---------------------------------------------------------------------------
// Page template
// ---------------------------------------------------------------------------

function pageTemplate(endpoint: string): string {
  return `"use client"

import { Compose } from "@prototyperco/compose/react"

export default function Page() {
  return <Compose endpoint="${endpoint}" />
}
`;
}

// ---------------------------------------------------------------------------
// Options
// ---------------------------------------------------------------------------

interface ScaffoldComposeOptions {
  provider?: string;
  dryRun?: boolean;
  json?: boolean;
}

// ---------------------------------------------------------------------------
// Main scaffold function
// ---------------------------------------------------------------------------

/**
 * Scaffold a complete compose integration into a Next.js project.
 * Creates an API route handler and a page component, appends the
 * required API key to `.env.local`, and installs `@prototyperco/compose`.
 *
 * Reads `prototyper.json` for provider and endpoint settings when available.
 *
 * @param options - CLI options for the scaffold command.
 * @returns A promise that resolves when scaffolding is complete.
 *
 * @example
 * ```ts
 * await scaffoldComposeEndpoint({ provider: "anthropic" })
 * ```
 */
export async function scaffoldComposeEndpoint(
  options: ScaffoldComposeOptions,
): Promise<void> {
  const cwd = process.cwd();
  const config = loadConfig(cwd);

  // Resolve provider: CLI flag → config → default
  const provider: "anthropic" | "openai" =
    options.provider === "openai"
      ? "openai"
      : options.provider === "anthropic"
        ? "anthropic"
        : config?.compose?.provider === "openai"
          ? "openai"
          : "anthropic";

  // Resolve endpoint from config or default
  const endpoint = config?.compose?.endpoint ?? "/api/compose";

  // Resolve catalog alias from config
  const catalogAlias = config
    ? `${config.raw.aliases.lib}/prototyper-catalog`
    : "@/lib/prototyper-catalog";

  const envVarName =
    provider === "openai" ? "OPENAI_API_KEY" : "ANTHROPIC_API_KEY";

  // JSON mode
  if (options.json) {
    return scaffoldComposeJson(
      cwd,
      provider,
      endpoint,
      catalogAlias,
      options.dryRun,
    );
  }

  p.intro(banner("Compose"));

  // 1. Detect paths
  const hasSrc = fs.existsSync(path.join(cwd, "src"));
  const appDir = hasSrc ? "src/app" : "app";
  // Derive the route dir from the endpoint (strip leading /)
  const routeSegment = endpoint.replace(/^\//, "");
  const routePath = path.join(cwd, appDir, routeSegment, "route.ts");
  // Page lives at the same path as the endpoint (without /api prefix if present)
  const pageSegment = routeSegment.replace(/^api\//, "");
  const pagePath = path.join(cwd, appDir, pageSegment, "page.tsx");
  const envPath = path.join(cwd, ".env.local");

  // 2. Create route file
  if (options.dryRun) {
    p.log.info(`[dry-run] Would create ${path.relative(cwd, routePath)}`);
  } else {
    const routeDir = path.dirname(routePath);
    if (!fs.existsSync(routeDir)) {
      fs.mkdirSync(routeDir, { recursive: true });
    }
    if (fs.existsSync(routePath)) {
      p.log.warn(`${path.relative(cwd, routePath)} already exists — skipped`);
    } else {
      fs.writeFileSync(
        routePath,
        routeTemplate(provider, catalogAlias),
        "utf-8",
      );
      p.log.success(`Created ${path.relative(cwd, routePath)}`);
    }
  }

  // 3. Create page file
  if (options.dryRun) {
    p.log.info(`[dry-run] Would create ${path.relative(cwd, pagePath)}`);
  } else {
    const pageDir = path.dirname(pagePath);
    if (!fs.existsSync(pageDir)) {
      fs.mkdirSync(pageDir, { recursive: true });
    }
    if (fs.existsSync(pagePath)) {
      p.log.warn(`${path.relative(cwd, pagePath)} already exists — skipped`);
    } else {
      fs.writeFileSync(pagePath, pageTemplate(endpoint), "utf-8");
      p.log.success(`Created ${path.relative(cwd, pagePath)}`);
    }
  }

  // 4. Append API key to .env.local
  if (options.dryRun) {
    p.log.info(`[dry-run] Would append ${envVarName}= to .env.local`);
  } else {
    const envExists = fs.existsSync(envPath);
    const envContent = envExists ? fs.readFileSync(envPath, "utf-8") : "";
    if (!envContent.includes(envVarName)) {
      const prefix =
        envContent.length > 0 && !envContent.endsWith("\n") ? "\n" : "";
      fs.writeFileSync(
        envPath,
        envContent + prefix + `${envVarName}=\n`,
        "utf-8",
      );
      p.log.success(`Added ${envVarName}= to .env.local`);
    } else {
      p.log.info(pc.dim(`${envVarName} already in .env.local — skipped`));
    }
  }

  // 5. Install @prototyperco/compose dependency
  const pm = detectPackageManager(cwd);
  if (!options.dryRun) {
    const depSpinner = p.spinner();
    depSpinner.start("Installing @prototyperco/compose");
    try {
      execFileSync(pm, ["add", "@prototyperco/compose"], {
        cwd,
        stdio: "pipe",
      });
      depSpinner.stop("Installed @prototyperco/compose");
    } catch {
      depSpinner.stop(pc.yellow("Automatic install failed"));
      p.log.warn(
        `Install manually: ${pc.cyan(`${addCommand(pm)} @prototyperco/compose`)}`,
      );
    }
  } else {
    p.log.info(
      `[dry-run] Would install: ${pc.cyan(`${addCommand(pm)} @prototyperco/compose`)}`,
    );
  }

  // 6. Print next steps

  p.note(
    [
      `1. Add your API key to ${pc.cyan(".env.local")}:`,
      `   ${pc.cyan(`${envVarName}=sk-your-key-here`)}`,
      ``,
      `2. Start the dev server:`,
      `   ${pc.cyan(`${pm === "npm" ? "npm run" : pm} dev`)}`,
      ``,
      `3. Open ${pc.cyan(`http://localhost:3000/${pageSegment}`)}`,
    ].join("\n"),
    "Next steps",
  );

  p.outro("Compose scaffolded!");
}

// ---------------------------------------------------------------------------
// JSON mode
// ---------------------------------------------------------------------------

function scaffoldComposeJson(
  cwd: string,
  provider: "anthropic" | "openai",
  endpoint: string,
  catalogAlias: string,
  dryRun?: boolean,
): void {
  const hasSrc = fs.existsSync(path.join(cwd, "src"));
  const appDir = hasSrc ? "src/app" : "app";
  const envVarName =
    provider === "openai" ? "OPENAI_API_KEY" : "ANTHROPIC_API_KEY";

  const result: Record<string, unknown> = {
    provider,
    files: [] as string[],
    dependencies: ["@prototyperco/compose"],
    envVar: envVarName,
  };

  const routeSegment = endpoint.replace(/^\//, "");
  const pageSegment = routeSegment.replace(/^api\//, "");
  const routePath = path.join(cwd, appDir, routeSegment, "route.ts");
  const pagePath = path.join(cwd, appDir, pageSegment, "page.tsx");

  if (!dryRun) {
    const files: string[] = [];

    // Route
    const routeDir = path.dirname(routePath);
    if (!fs.existsSync(routeDir)) {
      fs.mkdirSync(routeDir, { recursive: true });
    }
    if (!fs.existsSync(routePath)) {
      fs.writeFileSync(
        routePath,
        routeTemplate(provider, catalogAlias),
        "utf-8",
      );
      files.push(path.relative(cwd, routePath));
    }

    // Page
    const pageDir = path.dirname(pagePath);
    if (!fs.existsSync(pageDir)) {
      fs.mkdirSync(pageDir, { recursive: true });
    }
    if (!fs.existsSync(pagePath)) {
      fs.writeFileSync(pagePath, pageTemplate(endpoint), "utf-8");
      files.push(path.relative(cwd, pagePath));
    }

    // Env
    const envPath = path.join(cwd, ".env.local");
    const envExists = fs.existsSync(envPath);
    const envContent = envExists ? fs.readFileSync(envPath, "utf-8") : "";
    if (!envContent.includes(envVarName)) {
      const prefix =
        envContent.length > 0 && !envContent.endsWith("\n") ? "\n" : "";
      fs.writeFileSync(
        envPath,
        envContent + prefix + `${envVarName}=\n`,
        "utf-8",
      );
    }

    result.files = files;
  }

  result.packageManager = detectPackageManager(cwd);
  console.log(JSON.stringify(result, null, 2));
}
