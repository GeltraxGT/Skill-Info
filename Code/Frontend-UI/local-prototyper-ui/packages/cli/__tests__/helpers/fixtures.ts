import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";

const FIXTURES_DIR = path.resolve(import.meta.dirname, "../fixtures");

/**
 * Copy a fixture template to a unique temp directory.
 * @param template - Fixture path relative to __tests__/fixtures/, e.g. "frameworks/next-app"
 * @returns Absolute path to the unique temp directory
 */
export async function createFixtureTestDirectory(
  template: string,
): Promise<string> {
  const source = path.join(FIXTURES_DIR, template);
  if (!fs.existsSync(source)) {
    throw new Error(`Fixture template not found: ${source}`);
  }

  const uniqueName = `${process.pid}-${randomUUID()}`;
  const dest = path.join(os.tmpdir(), "prototyper-fixtures", uniqueName);

  await fs.promises.cp(source, dest, { recursive: true });
  return dest;
}

/**
 * Clean up a test directory.
 */
export async function cleanupFixture(dir: string): Promise<void> {
  if (fs.existsSync(dir)) {
    await fs.promises.rm(dir, { recursive: true, force: true });
  }
}
