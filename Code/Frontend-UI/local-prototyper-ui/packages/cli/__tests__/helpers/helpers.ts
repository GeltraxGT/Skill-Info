import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { TEMP_DIR } from "./setup.js";

const CLI_PACKAGE_DIR = path.resolve(import.meta.dirname, "../..");
const CLI_DIST_DIR = path.join(CLI_PACKAGE_DIR, "dist");
const CLI_PACKAGE_JSON = path.join(CLI_PACKAGE_DIR, "package.json");
let cliSnapshotPath: string | null = null;

function getCliPath(): string {
  if (cliSnapshotPath) return cliSnapshotPath;

  const snapshotRoot = path.join(
    TEMP_DIR,
    `cli-package-${process.pid}-${randomUUID().slice(0, 8)}`,
  );
  fs.mkdirSync(snapshotRoot, { recursive: true });
  fs.cpSync(CLI_PACKAGE_JSON, path.join(snapshotRoot, "package.json"));
  fs.cpSync(CLI_DIST_DIR, path.join(snapshotRoot, "dist"), { recursive: true });
  cliSnapshotPath = path.join(snapshotRoot, "dist", "index.js");
  return cliSnapshotPath;
}

/** Copy a fixture directory into a unique temp directory. */
export function createFixtureTestDirectory(fixtureName: string): string {
  const fixtureDir = path.resolve(
    import.meta.dirname,
    `../fixtures/${fixtureName}`,
  );
  const uniqueName = `${process.pid}-${randomUUID().slice(0, 8)}-${fixtureName}`;
  const dest = path.join(TEMP_DIR, uniqueName);

  fs.cpSync(fixtureDir, dest, { recursive: true });
  return dest;
}

export interface RunResult {
  stdout: string;
  stderr: string;
  exitCode: number;
}

/** Spawn the CLI binary and capture output. */
export function runCli(
  cwd: string,
  args: string[],
  options?: { env?: Record<string, string>; timeout?: number },
): Promise<RunResult> {
  return new Promise((resolve) => {
    const env = {
      ...process.env,
      ...options?.env,
      // Disable interactive prompts
      CI: "1",
    };
    const child = execFile(
      process.env.PROTOTYPER_CLI_RUNTIME ?? "bun",
      [getCliPath(), ...args],
      {
        cwd,
        env,
        timeout: options?.timeout ?? 30_000,
      },
      (error, stdout, stderr) => {
        resolve({
          stdout: stdout?.toString() ?? "",
          stderr: stderr?.toString() ?? "",
          exitCode: error?.code
            ? typeof error.code === "number"
              ? error.code
              : 1
            : 0,
        });
      },
    );
  });
}

/** Run CLI under Bun with PROTOTYPER_UI_BASE_URL pointing to a mock server. */
export function npxCli(
  cwd: string,
  args: string[],
  serverUrl: string,
  options?: { timeout?: number },
): Promise<RunResult> {
  return runCli(cwd, args, {
    env: { PROTOTYPER_UI_BASE_URL: serverUrl },
    timeout: options?.timeout,
  });
}

/** Check CSS content for specific selector+property combinations. */
export function cssHasProperties(
  css: string,
  checks: Array<{
    selector: string;
    properties: Record<string, string | RegExp>;
  }>,
): { pass: boolean; failures: string[] } {
  const failures: string[] = [];

  for (const check of checks) {
    // Escape selector for regex
    const escaped = check.selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // Match selector { ... } block (non-greedy)
    const blockMatch = css.match(
      new RegExp(`${escaped}\\s*\\{([^}]+)\\}`, "s"),
    );

    if (!blockMatch) {
      failures.push(`Selector "${check.selector}" not found`);
      continue;
    }

    const block = blockMatch[1];
    for (const [prop, expected] of Object.entries(check.properties)) {
      if (expected instanceof RegExp) {
        const propMatch = block.match(new RegExp(`${prop}\\s*:\\s*([^;]+)`));
        if (!propMatch || !expected.test(propMatch[1].trim())) {
          failures.push(
            `Property "${prop}" in "${check.selector}" doesn't match ${expected}`,
          );
        }
      } else {
        if (!block.includes(`${prop}:`) || !block.includes(expected)) {
          failures.push(
            `Property "${prop}: ${expected}" not found in "${check.selector}"`,
          );
        }
      }
    }
  }

  return { pass: failures.length === 0, failures };
}
