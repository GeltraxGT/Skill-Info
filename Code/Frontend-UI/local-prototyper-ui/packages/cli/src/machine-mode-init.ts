import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { detectProject } from "./detect.js";
import { addCommand, banner, detectPackageManager } from "./utils.js";
import { checkForUpdate } from "./version-check.js";

interface MachineModeInitOptions {
  dir?: string;
  machineBasePath?: string;
  force?: boolean;
  dryRun?: boolean;
  json?: boolean;
}

interface ScaffoldingPlan {
  rootDir: string;
  appDir: string;
  libDir: string;
  cssPath: string | null;
  layoutPath: string;
  resolverPath: string;
  routePath: string;
  machineTxtRoutePath: string;
  machineBasePath: string;
}

function toPosix(filePath: string): string {
  return filePath.split(path.sep).join("/");
}

function withDotPrefix(relativePath: string): string {
  return relativePath.startsWith(".") ? relativePath : `./${relativePath}`;
}

function toImportPath(fromFile: string, toFile: string): string {
  const relative = withDotPrefix(
    toPosix(path.relative(path.dirname(fromFile), toFile)),
  );
  return relative.replace(/\.ts$/, "");
}

function normalizeBasePath(input?: string): string {
  const fallback = "machine";
  if (!input) return fallback;

  const trimmed = input.trim().replace(/^\/+/, "").replace(/\/+$/, "");
  return trimmed || fallback;
}

function buildPlan(
  cwd: string,
  options: MachineModeInitOptions,
): ScaffoldingPlan {
  const rootDir = path.resolve(cwd, options.dir ?? ".");
  const hasSrc = fs.existsSync(path.join(rootDir, "src"));
  const appDir = path.join(rootDir, hasSrc ? "src/app" : "app");
  const libDir = path.join(rootDir, hasSrc ? "src/lib" : "lib");
  const machineBasePath = normalizeBasePath(options.machineBasePath);
  const project = detectProject(rootDir);

  return {
    rootDir,
    appDir,
    libDir,
    cssPath: project.cssPath,
    layoutPath: path.join(appDir, "layout.tsx"),
    resolverPath: path.join(libDir, "machine-resolver.ts"),
    routePath: path.join(appDir, machineBasePath, "[...slug]", "route.ts"),
    machineTxtRoutePath: path.join(
      appDir,
      `${machineBasePath}.txt`,
      "route.ts",
    ),
    machineBasePath,
  };
}

function ensureDir(filePath: string, dryRun?: boolean): void {
  if (dryRun) return;
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function writeFile(filePath: string, content: string, dryRun?: boolean): void {
  if (dryRun) return;
  ensureDir(filePath, false);
  fs.writeFileSync(filePath, content, "utf-8");
}

function buildResolverTemplate(machineBasePath: string): string {
  const indexPath = `/${machineBasePath}.txt`;

  return `import type { MachineDoc } from "@prototyperco/machine-mode/server";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "";

function toAbsoluteUrl(pathname: string): string {
  const normalizedPathname = pathname.startsWith("/") ? pathname : "/" + pathname;
  if (!SITE_URL) return normalizedPathname;
  return SITE_URL.replace(/\\/$/, "") + normalizedPathname;
}

export function getKnownMachineRoutes(): string[] {
  return ["/", "/docs"];
}

export function resolveMachineDoc(pathname: string): MachineDoc | null {
  if (pathname === "/") {
    return {
      pathname,
      title: "Home",
      sourceUrl: toAbsoluteUrl(pathname),
      content: [
        "# Machine Mode",
        "",
        "Machine mode is enabled for this app.",
        "",
        "## Endpoints",
        "- Machine index: " + toAbsoluteUrl("${indexPath}"),
      ].join("\\n"),
      contentType: "curated",
      generatedAt: new Date().toISOString(),
    };
  }

  return null;
}
`;
}

function buildRouteTemplate(
  routePath: string,
  resolverPath: string,
  machineBasePath: string,
): string {
  const resolverImport = toImportPath(routePath, resolverPath);

  return `import { createMachineRouteHandler } from "@prototyperco/machine-mode/server";
import { resolveMachineDoc } from "${resolverImport}";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || undefined;

export const GET = createMachineRouteHandler({
  resolveDoc: resolveMachineDoc,
  siteUrl: SITE_URL,
  machineIndexPath: "/${machineBasePath}.txt",
  llmsIndexPath: "/llms.txt",
});
`;
}

function buildMachineIndexRouteTemplate(
  routePath: string,
  resolverPath: string,
  machineBasePath: string,
): string {
  const resolverImport = toImportPath(routePath, resolverPath);

  return `import { createMachineIndexHandler } from "@prototyperco/machine-mode/server";
import { getKnownMachineRoutes } from "${resolverImport}";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || undefined;

export const GET = createMachineIndexHandler({
  siteUrl: SITE_URL,
  machineBasePath: "/${machineBasePath}",
  getKnownRoutes: getKnownMachineRoutes,
  includeLegacyIndexes: ["/llms.txt"],
});
`;
}

function ensureCssImport(cssPath: string, dryRun?: boolean): boolean {
  const css = fs.readFileSync(cssPath, "utf-8");
  const importLine = '@import "@prototyperco/machine-mode/styles.css";';

  if (css.includes(importLine)) return false;

  const nextCss = `${importLine}\n${css}`;
  if (!dryRun) {
    fs.writeFileSync(cssPath, nextCss, "utf-8");
  }

  return true;
}

function wireLayout(
  layoutPath: string,
  dryRun?: boolean,
): { updated: boolean; reason?: string } {
  if (!fs.existsSync(layoutPath)) {
    return {
      updated: false,
      reason: "layout.tsx not found",
    };
  }

  const layout = fs.readFileSync(layoutPath, "utf-8");

  if (
    layout.includes("MachineModeProvider") &&
    layout.includes("MachineGate")
  ) {
    return { updated: false, reason: "already wired" };
  }

  if (!layout.includes("{children}")) {
    return { updated: false, reason: "no {children} marker found" };
  }

  const importLine =
    'import { MachineGate, MachineModeProvider } from "@prototyperco/machine-mode/client";';

  let next = layout;
  if (!next.includes("@prototyperco/machine-mode/client")) {
    const importMatches = [...next.matchAll(/^import\s.+$/gm)];
    if (importMatches.length === 0) {
      return { updated: false, reason: "no import block found" };
    }

    const lastImport = importMatches[importMatches.length - 1];
    const insertAt = (lastImport.index ?? 0) + lastImport[0].length;
    next = `${next.slice(0, insertAt)}\n${importLine}${next.slice(insertAt)}`;
  }

  next = next.replace(
    "{children}",
    "<MachineModeProvider><MachineGate>{children}</MachineGate></MachineModeProvider>",
  );

  if (next === layout) {
    return { updated: false, reason: "no layout changes applied" };
  }

  if (!dryRun) {
    fs.writeFileSync(layoutPath, next, "utf-8");
  }

  return { updated: true };
}

function installDependency(
  plan: ScaffoldingPlan,
  options: MachineModeInitOptions,
): { command: string; installed: boolean } {
  const pm = detectPackageManager(plan.rootDir);
  const command = `${addCommand(pm)} @prototyperco/machine-mode`;

  if (options.dryRun) {
    return { command, installed: false };
  }

  if (options.force) {
    execFileSync(pm, ["add", "@prototyperco/machine-mode"], {
      cwd: plan.rootDir,
      stdio: "pipe",
    });
    return { command, installed: true };
  }

  return { command, installed: false };
}

export async function initMachineMode(options: MachineModeInitOptions) {
  const cwd = process.cwd();
  const plan = buildPlan(cwd, options);

  if (options.json) {
    const dep = installDependency(plan, { ...options, force: true });

    const resolverTemplate = buildResolverTemplate(plan.machineBasePath);
    const routeTemplate = buildRouteTemplate(
      plan.routePath,
      plan.resolverPath,
      plan.machineBasePath,
    );
    const machineTxtTemplate = buildMachineIndexRouteTemplate(
      plan.machineTxtRoutePath,
      plan.resolverPath,
      plan.machineBasePath,
    );

    if (!options.dryRun) {
      writeFile(plan.resolverPath, resolverTemplate, false);
      writeFile(plan.routePath, routeTemplate, false);
      writeFile(plan.machineTxtRoutePath, machineTxtTemplate, false);
    }

    const layoutResult = wireLayout(plan.layoutPath, options.dryRun);
    const cssUpdated = plan.cssPath
      ? ensureCssImport(plan.cssPath, options.dryRun)
      : false;

    console.log(
      JSON.stringify(
        {
          rootDir: plan.rootDir,
          dependencyCommand: dep.command,
          dependencyInstalled: dep.installed,
          files: {
            resolver: path.relative(plan.rootDir, plan.resolverPath),
            machineRoute: path.relative(plan.rootDir, plan.routePath),
            machineIndexRoute: path.relative(
              plan.rootDir,
              plan.machineTxtRoutePath,
            ),
            layout: path.relative(plan.rootDir, plan.layoutPath),
            css: plan.cssPath
              ? path.relative(plan.rootDir, plan.cssPath)
              : null,
          },
          layout: layoutResult,
          cssUpdated,
        },
        null,
        2,
      ),
    );
    return;
  }

  p.intro(banner("Machine Mode Init"));

  if (!fs.existsSync(plan.appDir)) {
    p.log.error(
      `Could not find app directory at ${path.relative(plan.rootDir, plan.appDir)}`,
    );
    p.log.info("This command supports Next.js App Router projects.");
    return;
  }

  const pm = detectPackageManager(plan.rootDir);
  const dependencyCommand = `${addCommand(pm)} @prototyperco/machine-mode`;

  if (options.dryRun) {
    p.log.info(
      `[dry-run] Would install dependency: ${pc.cyan(dependencyCommand)}`,
    );
  } else {
    let shouldInstall = options.force ?? false;
    if (!shouldInstall) {
      const confirm = await p.confirm({
        message: "Install @prototyperco/machine-mode dependency?",
      });
      shouldInstall = !p.isCancel(confirm) && !!confirm;
    }

    if (shouldInstall) {
      const depSpinner = p.spinner();
      depSpinner.start(`Installing dependency with ${pm}`);
      try {
        execFileSync(pm, ["add", "@prototyperco/machine-mode"], {
          cwd: plan.rootDir,
          stdio: "pipe",
        });
        depSpinner.stop("Dependency installed");
      } catch {
        depSpinner.stop(pc.yellow("Automatic install failed"));
        p.log.warn("Install manually:");
        p.log.message(`  ${pc.cyan(dependencyCommand)}`);
      }
    } else {
      p.log.info(`Install dependency manually: ${pc.cyan(dependencyCommand)}`);
    }
  }

  const resolverTemplate = buildResolverTemplate(plan.machineBasePath);
  const routeTemplate = buildRouteTemplate(
    plan.routePath,
    plan.resolverPath,
    plan.machineBasePath,
  );
  const machineTxtTemplate = buildMachineIndexRouteTemplate(
    plan.machineTxtRoutePath,
    plan.resolverPath,
    plan.machineBasePath,
  );

  writeFile(plan.resolverPath, resolverTemplate, options.dryRun);
  writeFile(plan.routePath, routeTemplate, options.dryRun);
  writeFile(plan.machineTxtRoutePath, machineTxtTemplate, options.dryRun);

  if (options.dryRun) {
    p.log.info(
      `[dry-run] Would write ${path.relative(plan.rootDir, plan.resolverPath)}`,
    );
    p.log.info(
      `[dry-run] Would write ${path.relative(plan.rootDir, plan.routePath)}`,
    );
    p.log.info(
      `[dry-run] Would write ${path.relative(plan.rootDir, plan.machineTxtRoutePath)}`,
    );
  } else {
    p.log.success(`Created ${path.relative(plan.rootDir, plan.resolverPath)}`);
    p.log.success(`Created ${path.relative(plan.rootDir, plan.routePath)}`);
    p.log.success(
      `Created ${path.relative(plan.rootDir, plan.machineTxtRoutePath)}`,
    );
  }

  const layoutResult = wireLayout(plan.layoutPath, options.dryRun);
  if (layoutResult.updated) {
    if (options.dryRun) {
      p.log.info(
        `[dry-run] Would wire ${path.relative(plan.rootDir, plan.layoutPath)} with MachineModeProvider/MachineGate`,
      );
    } else {
      p.log.success(`Updated ${path.relative(plan.rootDir, plan.layoutPath)}`);
    }
  } else {
    p.log.warn(
      `Layout wiring skipped (${layoutResult.reason ?? "unknown reason"})`,
    );
  }

  if (plan.cssPath) {
    const cssUpdated = ensureCssImport(plan.cssPath, options.dryRun);
    if (cssUpdated) {
      if (options.dryRun) {
        p.log.info(
          `[dry-run] Would update ${path.relative(plan.rootDir, plan.cssPath)}`,
        );
      } else {
        p.log.success(`Updated ${path.relative(plan.rootDir, plan.cssPath)}`);
      }
    } else {
      p.log.info(pc.dim("Machine mode CSS import already present — skipped"));
    }
  } else {
    p.log.warn(
      "Could not find globals.css automatically. Add this import manually:",
    );
    p.log.message(
      `  ${pc.cyan('@import "@prototyperco/machine-mode/styles.css";')}`,
    );
  }

  p.note(
    [
      `1. Update ${pc.cyan(path.relative(plan.rootDir, plan.resolverPath))} with your real machine-content resolver`,
      `2. Start dev server and visit ${pc.cyan(`/?view=machine`)}`,
      `3. Toggle with ${pc.cyan("Shift+M")}, switch rendered/raw with ${pc.cyan("R")}`,
    ].join("\n"),
    "Next steps",
  );

  const vc = await checkForUpdate();
  if (vc?.needsUpdate) {
    p.log.message(
      pc.dim(`Update available: ${vc.current} → ${pc.cyan(vc.latest)}`),
    );
  }

  p.outro("Machine mode setup complete.");
}
