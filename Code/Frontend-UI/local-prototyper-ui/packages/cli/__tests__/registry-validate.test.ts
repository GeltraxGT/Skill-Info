import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { registryValidate } from "../src/registry-validate.js";

let tmpDir: string;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "prototyper-validate-test-"));
  process.exitCode = undefined;
});

afterEach(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
  process.exitCode = undefined;
});

function writeFile(relativePath: string, content: string): void {
  const fullPath = path.join(tmpDir, relativePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, "utf-8");
}

function createValidRegistry(): string {
  writeFile("src/components/card.tsx", "export function Card() {}");
  writeFile("src/components/button.tsx", "export function Button() {}");
  const registryPath = path.join(tmpDir, "registry.json");
  writeFile(
    "registry.json",
    JSON.stringify({
      name: "test-registry",
      items: [
        {
          name: "card",
          type: "registry:ui",
          files: [{ path: "src/components/card.tsx" }],
          registryDependencies: ["button"],
        },
        {
          name: "button",
          type: "registry:ui",
          files: [{ path: "src/components/button.tsx" }],
          registryDependencies: [],
        },
      ],
    }),
  );
  return registryPath;
}

describe("registryValidate", () => {
  it("passes for a valid registry", async () => {
    const registryPath = createValidRegistry();
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    await registryValidate(registryPath, {});

    expect(process.exitCode).toBeUndefined();
    const output = logSpy.mock.calls.map((c) => String(c[0])).join("\n");
    expect(output).toContain("valid");
    logSpy.mockRestore();
  });

  it("detects missing files", async () => {
    writeFile(
      "registry.json",
      JSON.stringify({
        name: "test",
        items: [
          {
            name: "ghost",
            type: "registry:ui",
            files: [{ path: "src/does-not-exist.tsx" }],
          },
        ],
      }),
    );

    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await registryValidate(path.join(tmpDir, "registry.json"), {});

    expect(process.exitCode).toBe(1);
    const output = logSpy.mock.calls.map((c) => String(c[0])).join("\n");
    expect(output).toContain("File not found");
    logSpy.mockRestore();
  });

  it("detects duplicate item names", async () => {
    writeFile("src/a.tsx", "export const A = 1;");
    writeFile(
      "registry.json",
      JSON.stringify({
        name: "test",
        items: [
          {
            name: "duped",
            type: "registry:ui",
            files: [{ path: "src/a.tsx" }],
          },
          {
            name: "duped",
            type: "registry:ui",
            files: [{ path: "src/a.tsx" }],
          },
        ],
      }),
    );

    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await registryValidate(path.join(tmpDir, "registry.json"), {});

    expect(process.exitCode).toBe(1);
    const output = logSpy.mock.calls.map((c) => String(c[0])).join("\n");
    expect(output).toContain("Duplicate");
    logSpy.mockRestore();
  });

  it("detects invalid registryDependencies", async () => {
    writeFile("src/a.tsx", "export const A = 1;");
    writeFile(
      "registry.json",
      JSON.stringify({
        name: "test",
        items: [
          {
            name: "card",
            type: "registry:ui",
            files: [{ path: "src/a.tsx" }],
            registryDependencies: ["nonexistent-item"],
          },
        ],
      }),
    );

    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await registryValidate(path.join(tmpDir, "registry.json"), {});

    expect(process.exitCode).toBe(1);
    const output = logSpy.mock.calls.map((c) => String(c[0])).join("\n");
    expect(output).toContain("Invalid registryDependency");
    logSpy.mockRestore();
  });

  it("accepts @namespace/component registryDependencies", async () => {
    writeFile("src/a.tsx", "export const A = 1;");
    writeFile(
      "registry.json",
      JSON.stringify({
        name: "test",
        items: [
          {
            name: "card",
            type: "registry:ui",
            files: [{ path: "src/a.tsx" }],
            registryDependencies: ["@acme/shared-utils"],
          },
        ],
      }),
    );

    await registryValidate(path.join(tmpDir, "registry.json"), {});
    expect(process.exitCode).toBeUndefined();
  });

  it("throws on missing manifest file", async () => {
    await expect(
      registryValidate(path.join(tmpDir, "nonexistent.json"), {}),
    ).rejects.toThrow("Registry manifest not found");
  });

  it("throws on invalid JSON", async () => {
    writeFile("registry.json", "{ broken }");
    await expect(
      registryValidate(path.join(tmpDir, "registry.json"), {}),
    ).rejects.toThrow("Failed to parse");
  });

  it("reports schema errors", async () => {
    writeFile("registry.json", JSON.stringify({ name: "test", items: [] }));

    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await registryValidate(path.join(tmpDir, "registry.json"), {});

    expect(process.exitCode).toBe(1);
    const output = logSpy.mock.calls.map((c) => String(c[0])).join("\n");
    expect(output).toContain("At least one item");
    logSpy.mockRestore();
  });

  it("--json outputs structured JSON on valid registry", async () => {
    const registryPath = createValidRegistry();

    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await registryValidate(registryPath, { json: true });

    const output = logSpy.mock.calls.map((c) => String(c[0])).join("");
    const parsed = JSON.parse(output);
    expect(parsed.valid).toBe(true);
    expect(parsed.errors).toBe(0);
    logSpy.mockRestore();
  });

  it("--json outputs structured JSON on invalid registry", async () => {
    writeFile("src/a.tsx", "x");
    writeFile(
      "registry.json",
      JSON.stringify({
        name: "test",
        items: [
          {
            name: "card",
            type: "registry:ui",
            files: [{ path: "src/missing.tsx" }],
            registryDependencies: ["bad-dep"],
          },
        ],
      }),
    );

    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await registryValidate(path.join(tmpDir, "registry.json"), { json: true });

    const output = logSpy.mock.calls.map((c) => String(c[0])).join("");
    const parsed = JSON.parse(output);
    expect(parsed.valid).toBe(false);
    expect(parsed.errors).toBeGreaterThan(0);
    expect(parsed.issues.length).toBeGreaterThan(0);
    logSpy.mockRestore();
  });
});
