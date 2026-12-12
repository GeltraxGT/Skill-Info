import fs from "node:fs";
import path from "node:path";
import pc from "picocolors";
import { parseConfig, BUILTIN_REGISTRIES } from "./config-schema.js";
import { logger } from "./logger.js";

/**
 * Add a registry to prototyper.json.
 *
 * @param mapping - Format: "@namespace=https://url/{name}.json"
 * @param options - Optional headers
 */
export async function registryAdd(
  mapping: string,
  options: { header?: string[] },
): Promise<void> {
  const eqIndex = mapping.indexOf("=");
  if (eqIndex === -1) {
    logger.error(
      `Invalid mapping format. Expected: ${pc.cyan("@namespace=https://url/{name}.json")}`,
    );
    process.exitCode = 1;
    return;
  }

  const namespace = mapping.slice(0, eqIndex);
  const url = mapping.slice(eqIndex + 1);

  // Validate namespace
  if (!namespace.startsWith("@")) {
    logger.error(
      `Namespace must start with ${pc.cyan("@")}. Got: ${pc.red(namespace)}`,
    );
    process.exitCode = 1;
    return;
  }

  // Validate URL contains {name}
  if (!url.includes("{name}")) {
    logger.error(
      `Registry URL must contain ${pc.cyan("{name}")} placeholder. Got: ${pc.red(url)}`,
    );
    process.exitCode = 1;
    return;
  }

  // Validate URL starts with http(s)
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    logger.error(
      `Registry URL must start with ${pc.cyan("http://")} or ${pc.cyan("https://")}`,
    );
    process.exitCode = 1;
    return;
  }

  const cwd = process.cwd();
  const configPath = path.join(cwd, "prototyper.json");

  let raw: Record<string, unknown> = {};
  if (fs.existsSync(configPath)) {
    try {
      raw = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    } catch {
      logger.error(`Failed to parse ${configPath}`);
      process.exitCode = 1;
      return;
    }
  }

  // Build the registry entry
  const registries = (raw.registries ?? {}) as Record<string, unknown>;

  // Parse --header options into a headers map
  const headers: Record<string, string> = {};
  if (options.header) {
    for (const h of options.header) {
      const hEq = h.indexOf("=");
      if (hEq === -1) {
        logger.error(
          `Invalid header format. Expected: ${pc.cyan("Key=Value")}. Got: ${pc.red(h)}`,
        );
        process.exitCode = 1;
        return;
      }
      headers[h.slice(0, hEq)] = h.slice(hEq + 1);
    }
  }

  if (Object.keys(headers).length > 0) {
    registries[namespace] = { url, headers };
  } else {
    registries[namespace] = url;
  }

  raw.registries = registries;

  // Validate the updated config
  try {
    parseConfig(raw);
  } catch (err) {
    logger.error(
      `Invalid config after update: ${err instanceof Error ? err.message : String(err)}`,
    );
    process.exitCode = 1;
    return;
  }

  fs.writeFileSync(configPath, JSON.stringify(raw, null, 2) + "\n", "utf-8");
  logger.success(`Added registry ${pc.cyan(namespace)} → ${pc.dim(url)}`);
}

/**
 * Remove a registry from prototyper.json.
 */
export async function registryRemove(namespace: string): Promise<void> {
  // Refuse to remove @prototyper
  if (namespace === "@prototyper") {
    logger.error(
      `Cannot remove the built-in ${pc.cyan("@prototyper")} registry.`,
    );
    process.exitCode = 1;
    return;
  }

  if (!namespace.startsWith("@")) {
    logger.error(
      `Namespace must start with ${pc.cyan("@")}. Got: ${pc.red(namespace)}`,
    );
    process.exitCode = 1;
    return;
  }

  const cwd = process.cwd();
  const configPath = path.join(cwd, "prototyper.json");

  if (!fs.existsSync(configPath)) {
    logger.error("No prototyper.json found in current directory.");
    process.exitCode = 1;
    return;
  }

  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(fs.readFileSync(configPath, "utf-8"));
  } catch {
    logger.error(`Failed to parse ${configPath}`);
    process.exitCode = 1;
    return;
  }

  const registries = (raw.registries ?? {}) as Record<string, unknown>;

  if (!(namespace in registries)) {
    logger.warn(`Registry ${pc.cyan(namespace)} is not configured.`);
    return;
  }

  delete registries[namespace];

  if (Object.keys(registries).length === 0) {
    delete raw.registries;
  } else {
    raw.registries = registries;
  }

  fs.writeFileSync(configPath, JSON.stringify(raw, null, 2) + "\n", "utf-8");
  logger.success(`Removed registry ${pc.cyan(namespace)}`);
}

/**
 * List all configured registries.
 */
export async function registryList(): Promise<void> {
  const cwd = process.cwd();
  const configPath = path.join(cwd, "prototyper.json");

  let userRegistries: Record<string, unknown> = {};
  if (fs.existsSync(configPath)) {
    try {
      const raw = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      userRegistries = (raw.registries ?? {}) as Record<string, unknown>;
    } catch {
      // ignore parse errors
    }
  }

  // Merge builtin + user registries
  const all: Record<
    string,
    { url: string; builtin: boolean; hasAuth: boolean }
  > = {};

  for (const [ns, url] of Object.entries(BUILTIN_REGISTRIES)) {
    all[ns] = { url, builtin: true, hasAuth: false };
  }

  for (const [ns, entry] of Object.entries(userRegistries)) {
    const url =
      typeof entry === "string" ? entry : (entry as { url: string }).url;
    const hasAuth =
      typeof entry === "object" && entry !== null && "headers" in entry;
    all[ns] = { url, builtin: ns in BUILTIN_REGISTRIES, hasAuth };
  }

  if (Object.keys(all).length === 0) {
    logger.info("No registries configured.");
    return;
  }

  logger.log(pc.bold("Configured registries:\n"));
  for (const [ns, info] of Object.entries(all)) {
    const tags: string[] = [];
    if (info.builtin) tags.push(pc.dim("(built-in)"));
    if (info.hasAuth) tags.push(pc.yellow("(auth)"));
    logger.log(`  ${pc.cyan(ns)} → ${pc.dim(info.url)} ${tags.join(" ")}`);
  }
}
