import fs from "node:fs";
import path from "node:path";
import { loadConfig, type ProjectConfig } from "../config.js";

export interface PreflightAddResult {
  errors: Record<string, boolean>;
  config: ProjectConfig | null;
}

/**
 * Pre-command validation for `add`.
 * Checks that the project is initialized and config is valid.
 */
export async function preFlightAdd(cwd: string): Promise<PreflightAddResult> {
  const errors: Record<string, boolean> = {};

  // 1. Directory exists + has package.json
  if (!fs.existsSync(cwd) || !fs.existsSync(path.join(cwd, "package.json"))) {
    errors.MISSING_DIR = true;
    return { errors, config: null };
  }

  // 2. prototyper.json exists
  const configPath = path.join(cwd, "prototyper.json");
  if (!fs.existsSync(configPath)) {
    errors.MISSING_CONFIG = true;
    return { errors, config: null };
  }

  // 3. Config parseable and valid
  const config = loadConfig(cwd);
  if (!config) {
    errors.INVALID_CONFIG = true;
    return { errors, config: null };
  }

  return { errors, config };
}
