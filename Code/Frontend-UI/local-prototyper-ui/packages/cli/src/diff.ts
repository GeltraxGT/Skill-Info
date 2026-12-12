import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { BASE_URL, formatNetworkError, banner } from "./utils.js";
import { loadConfig, type ProjectConfig } from "./config.js";
import { isRichTerminal } from "./ui/renderer.js";
import { isBunRuntime } from "./ui/renderer.js";

interface RegistryFile {
  path: string;
  type: string;
  content: string;
  target?: string;
}

interface RegistryItem {
  name: string;
  type: string;
  files: RegistryFile[];
}

interface DiffOptions {
  dir?: string;
  json?: boolean;
}

interface DiffResult {
  name: string;
  status: "modified" | "up-to-date" | "error";
  diff?: string;
}

/** Fetch a component's registry JSON by name */
async function fetchComponent(name: string): Promise<RegistryItem> {
  const url = `${BASE_URL}/r/${name}.json`;
  const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) {
    throw new Error(`Component "${name}" not found (HTTP ${res.status})`);
  }
  return res.json() as Promise<RegistryItem>;
}

/** Get the directory where components are installed */
function getComponentsDir(
  config: ProjectConfig | null,
  cwd: string,
  override?: string,
): string {
  if (config) return config.protoDir;
  if (override) return path.resolve(cwd, override);
  const base = fs.existsSync(path.join(cwd, "src"))
    ? path.join(cwd, "src", "components")
    : path.join(cwd, "components");
  return path.join(base, "ui");
}

/**
 * Generate a unified diff between two strings.
 * Returns a string with added lines prefixed with + and removed lines with -.
 */
export function unifiedDiff(
  local: string,
  remote: string,
  filename: string,
): string {
  const localLines = local.split("\n");
  const remoteLines = remote.split("\n");
  const output: string[] = [];

  output.push(pc.dim(`--- local/${filename}`));
  output.push(pc.dim(`+++ registry/${filename}`));

  // Simple line-by-line diff using LCS approach
  const lcs = computeLCS(localLines, remoteLines);
  let li = 0;
  let ri = 0;
  let ci = 0;

  while (li < localLines.length || ri < remoteLines.length) {
    if (
      ci < lcs.length &&
      li < localLines.length &&
      localLines[li] === lcs[ci]
    ) {
      if (ri < remoteLines.length && remoteLines[ri] === lcs[ci]) {
        // Common line
        output.push(pc.dim(`  ${localLines[li]}`));
        li++;
        ri++;
        ci++;
      } else {
        // Line added in remote
        output.push(pc.green(`+ ${remoteLines[ri]}`));
        ri++;
      }
    } else if (li < localLines.length) {
      if (
        ri < remoteLines.length &&
        ci < lcs.length &&
        remoteLines[ri] === lcs[ci]
      ) {
        // Line removed from local (exists only locally)
        output.push(pc.red(`- ${localLines[li]}`));
        li++;
      } else if (ri < remoteLines.length) {
        // Both differ from LCS — show removal and addition
        output.push(pc.red(`- ${localLines[li]}`));
        output.push(pc.green(`+ ${remoteLines[ri]}`));
        li++;
        ri++;
      } else {
        // Only local lines remain
        output.push(pc.red(`- ${localLines[li]}`));
        li++;
      }
    } else if (ri < remoteLines.length) {
      // Only remote lines remain
      output.push(pc.green(`+ ${remoteLines[ri]}`));
      ri++;
    }
  }

  return output.join("\n");
}

/** Compute Longest Common Subsequence of two string arrays */
function computeLCS(a: string[], b: string[]): string[] {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    Array(n + 1).fill(0),
  );

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] =
        a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1] + 1
          : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }

  // Backtrack to find the LCS
  const result: string[] = [];
  let i = m;
  let j = n;
  while (i > 0 && j > 0) {
    if (a[i - 1] === b[j - 1]) {
      result.unshift(a[i - 1]);
      i--;
      j--;
    } else if (dp[i - 1][j] > dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }

  return result;
}

export async function diff(
  componentsOrCwd: string[] | string,
  optionsOrComponents?: DiffOptions | string[],
  maybeOptions?: DiffOptions,
) {
  // Support both diff(components, options) and diff(cwd, components, options) signatures
  let cwd: string;
  let components: string[];
  let options: DiffOptions;
  if (typeof componentsOrCwd === "string") {
    cwd = componentsOrCwd;
    components = (optionsOrComponents as string[]) ?? [];
    options = maybeOptions ?? {};
  } else {
    cwd = process.cwd();
    components = componentsOrCwd;
    options = (optionsOrComponents as DiffOptions) ?? {};
  }
  const config = loadConfig(cwd);

  if (options.json) {
    return diffJson(cwd, components, config, options);
  }

  if (!config) {
    p.log.error(
      `No prototyper.json found. Run ${pc.cyan("bunx @prototyperco/cli init")} first.`,
    );
    return;
  }

  const compDir = getComponentsDir(config, cwd, options.dir);

  if (!fs.existsSync(compDir)) {
    p.log.error("No components found. Run `prototyper-ui add` first.");
    return;
  }

  p.intro(banner("Diff"));

  // Get installed component files
  const installedFiles = fs
    .readdirSync(compDir)
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => f.replace(/\.tsx$/, ""));

  if (installedFiles.length === 0) {
    p.log.error("No components found. Run `prototyper-ui add` first.");
    return;
  }

  // Filter to specific components if provided
  const toCheck =
    components.length > 0
      ? components.filter((c) => installedFiles.includes(c))
      : installedFiles;

  if (components.length > 0) {
    const notInstalled = components.filter((c) => !installedFiles.includes(c));
    for (const name of notInstalled) {
      p.log.warn(`${pc.cyan(name)} is not installed locally — skipping`);
    }
  }

  if (toCheck.length === 0) {
    p.log.warn("No matching installed components to check.");
    return;
  }

  const s = p.spinner();
  s.start("Comparing with registry");

  const results: DiffResult[] = [];

  for (const name of toCheck) {
    try {
      const item = await fetchComponent(name);
      const localPath = path.join(compDir, `${name}.tsx`);
      const localContent = fs.readFileSync(localPath, "utf-8");
      const remoteContent = item.files[0]?.content ?? "";

      if (localContent === remoteContent) {
        results.push({ name, status: "up-to-date" });
      } else {
        const diffOutput = unifiedDiff(
          localContent,
          remoteContent,
          `${name}.tsx`,
        );
        results.push({ name, status: "modified", diff: diffOutput });
      }
    } catch {
      results.push({ name, status: "error" });
    }
  }

  s.stop("Comparison complete");

  // Display results
  const modified = results.filter((r) => r.status === "modified");
  const upToDate = results.filter((r) => r.status === "up-to-date");
  const errors = results.filter((r) => r.status === "error");

  // Interactive TUI mode (Bun + TTY)
  if (isRichTerminal() && isBunRuntime() && results.length > 0) {
    const { launchTUI } = await import("./tui/app.js");
    await launchTUI({
      initialRoute: {
        type: "diff",
        items: results.map((r) => ({
          name: r.name,
          status: (r.status === "up-to-date"
            ? "pristine"
            : r.status === "modified"
              ? "changed"
              : "error") as "pristine" | "changed" | "customized" | "error",
          diff: r.diff ?? "",
        })),
      },
      standalone: true,
    });
    return;
  }

  if (modified.length === 0 && errors.length === 0) {
    p.log.success("All components match the registry.");
    p.outro(
      `${upToDate.length} component${upToDate.length === 1 ? "" : "s"} checked`,
    );
    return;
  }

  // Show summary if checking multiple components without a specific target
  if (components.length === 0 || components.length > 1) {
    if (upToDate.length > 0) {
      p.log.success(
        `${upToDate.length} component${upToDate.length === 1 ? "" : "s"} up to date`,
      );
    }
    if (modified.length > 0) {
      p.log.warn(
        `${modified.length} component${modified.length === 1 ? "" : "s"} modified locally:`,
      );
      for (const r of modified) {
        p.log.message(`  ${pc.yellow("~")} ${pc.cyan(r.name)}`);
      }
    }
    if (errors.length > 0) {
      p.log.warn(
        `Could not check: ${pc.dim(errors.map((e) => e.name).join(", "))}`,
      );
    }
  }

  // Show detailed diffs for specific components or single modified component
  if (components.length > 0 || modified.length === 1) {
    for (const r of modified) {
      p.log.message("");
      p.log.message(pc.bold(`${r.name}.tsx`));
      p.log.message(r.diff!);
    }
  }

  p.outro(
    `${modified.length} modified, ${upToDate.length} up to date` +
      (errors.length > 0
        ? `, ${errors.length} error${errors.length === 1 ? "" : "s"}`
        : ""),
  );
}

// --- JSON mode ---

async function diffJson(
  cwd: string,
  components: string[],
  config: ProjectConfig | null,
  options: DiffOptions,
) {
  if (!config) {
    console.log(
      JSON.stringify({
        error:
          "No prototyper.json found. Run `bunx @prototyperco/cli init` first.",
      }),
    );
    return;
  }

  const compDir = getComponentsDir(config, cwd, options.dir);
  if (!fs.existsSync(compDir)) {
    console.log(JSON.stringify({ error: "No components directory found" }));
    return;
  }

  const installedFiles = fs
    .readdirSync(compDir)
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => f.replace(/\.tsx$/, ""));

  const toCheck =
    components.length > 0
      ? components.filter((c) => installedFiles.includes(c))
      : installedFiles;

  const modified: string[] = [];
  const upToDate: string[] = [];
  const errors: string[] = [];

  for (const name of toCheck) {
    try {
      const item = await fetchComponent(name);
      const localPath = path.join(compDir, `${name}.tsx`);
      const localContent = fs.readFileSync(localPath, "utf-8");
      const remoteContent = item.files[0]?.content ?? "";

      if (localContent === remoteContent) {
        upToDate.push(name);
      } else {
        modified.push(name);
      }
    } catch {
      errors.push(name);
    }
  }

  console.log(JSON.stringify({ modified, upToDate, errors }, null, 2));
}
