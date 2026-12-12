import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  registryAdd,
  registryRemove,
  registryList,
} from "../src/registry-manage.js";

let tmpDir: string;
let originalCwd: string;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "prototyper-reg-test-"));
  originalCwd = process.cwd();
  process.chdir(tmpDir);

  // Write a minimal prototyper.json
  fs.writeFileSync(
    path.join(tmpDir, "prototyper.json"),
    JSON.stringify({ aliases: { proto: "@/components/proto" } }, null, 2),
  );

  // Reset process.exitCode
  process.exitCode = undefined;
});

afterEach(() => {
  process.chdir(originalCwd);
  fs.rmSync(tmpDir, { recursive: true, force: true });
  process.exitCode = undefined;
});

function readConfig(): Record<string, unknown> {
  return JSON.parse(
    fs.readFileSync(path.join(tmpDir, "prototyper.json"), "utf-8"),
  );
}

describe("registryAdd", () => {
  it("adds a simple registry", async () => {
    await registryAdd("@acme=https://registry.acme.com/r/{name}.json", {});
    const config = readConfig();
    expect(config.registries).toEqual({
      "@acme": "https://registry.acme.com/r/{name}.json",
    });
  });

  it("adds a registry with headers", async () => {
    await registryAdd("@acme=https://registry.acme.com/r/{name}.json", {
      header: ["Authorization=Bearer ${ACME_TOKEN}"],
    });
    const config = readConfig();
    expect(config.registries).toEqual({
      "@acme": {
        url: "https://registry.acme.com/r/{name}.json",
        headers: { Authorization: "Bearer ${ACME_TOKEN}" },
      },
    });
  });

  it("rejects namespace without @", async () => {
    await registryAdd("acme=https://registry.acme.com/r/{name}.json", {});
    expect(process.exitCode).toBe(1);
  });

  it("rejects URL without {name}", async () => {
    await registryAdd("@acme=https://registry.acme.com/r/all.json", {});
    expect(process.exitCode).toBe(1);
  });

  it("rejects URL without http(s)", async () => {
    await registryAdd("@acme=ftp://registry.acme.com/r/{name}.json", {});
    expect(process.exitCode).toBe(1);
  });

  it("rejects invalid mapping format", async () => {
    await registryAdd("@acme", {});
    expect(process.exitCode).toBe(1);
  });

  it("adds multiple registries", async () => {
    await registryAdd("@acme=https://acme.com/r/{name}.json", {});
    await registryAdd("@corp=https://corp.com/r/{name}.json", {});
    const config = readConfig();
    expect(config.registries).toEqual({
      "@acme": "https://acme.com/r/{name}.json",
      "@corp": "https://corp.com/r/{name}.json",
    });
  });
});

describe("registryRemove", () => {
  beforeEach(async () => {
    // Add a registry first
    await registryAdd("@acme=https://acme.com/r/{name}.json", {});
  });

  it("removes an existing registry", async () => {
    await registryRemove("@acme");
    const config = readConfig();
    expect(config.registries).toBeUndefined();
  });

  it("refuses to remove @prototyper", async () => {
    await registryRemove("@prototyper");
    expect(process.exitCode).toBe(1);
  });

  it("warns when removing non-existent registry", async () => {
    // Should not throw, just warn
    await registryRemove("@nonexistent");
    expect(process.exitCode).toBeUndefined();
  });

  it("rejects namespace without @", async () => {
    await registryRemove("acme");
    expect(process.exitCode).toBe(1);
  });
});

describe("registryList", () => {
  it("lists built-in registries", async () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await registryList();
    const output = logSpy.mock.calls.map((c) => String(c[0])).join("\n");
    expect(output).toContain("@prototyper");
    logSpy.mockRestore();
  });

  it("lists user-added registries", async () => {
    await registryAdd("@acme=https://acme.com/r/{name}.json", {});
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await registryList();
    const output = logSpy.mock.calls.map((c) => String(c[0])).join("\n");
    expect(output).toContain("@acme");
    expect(output).toContain("@prototyper");
    logSpy.mockRestore();
  });

  it("shows auth indicator for registries with headers", async () => {
    await registryAdd("@secure=https://secure.com/r/{name}.json", {
      header: ["Authorization=Bearer token"],
    });
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await registryList();
    const output = logSpy.mock.calls.map((c) => String(c[0])).join("\n");
    expect(output).toContain("auth");
    logSpy.mockRestore();
  });
});
