import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { migrate } from "../src/migrate.js";

describe("migrate", () => {
  let tmpDir: string;
  let protoDir: string;
  const origCwd = process.cwd;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "migrate-test-"));
    protoDir = path.join(tmpDir, "src", "components", "proto");
    fs.mkdirSync(protoDir, { recursive: true });

    // Write a prototyper.json config
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({
        aliases: {
          proto: "@/components/proto",
          utils: "@/lib/utils",
          lib: "@/lib",
          hooks: "@/hooks",
        },
        tailwind: { css: "app/globals.css" },
      }),
    );

    // Create a src directory so alias resolution works
    fs.mkdirSync(path.join(tmpDir, "src", "lib"), { recursive: true });

    // Mock cwd
    process.cwd = () => tmpDir;
  });

  afterEach(() => {
    process.cwd = origCwd;
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("throws on unknown transform name", async () => {
    await expect(migrate("bogus", {})).rejects.toThrow(
      'Unknown transform: "bogus"',
    );
  });

  it("throws when no config is found", async () => {
    // Remove config
    fs.unlinkSync(path.join(tmpDir, "prototyper.json"));
    await expect(migrate("rtl", {})).rejects.toThrow(
      "No Prototyper UI configuration found",
    );
  });

  it("handles empty proto directory gracefully", async () => {
    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await migrate("rtl", { json: true });
    const output = consoleSpy.mock.calls.map((c) => c[0]).join("\n");
    expect(JSON.parse(output)).toEqual({
      transform: "rtl",
      files: [],
      changes: 0,
    });
    consoleSpy.mockRestore();
  });

  it("dry-run shows preview without writing files", async () => {
    // Write a component with physical properties
    const compFile = path.join(protoDir, "button.tsx");
    fs.writeFileSync(compFile, `<div className="ml-4 pr-2" />`);

    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await migrate("rtl", { dryRun: true });
    consoleSpy.mockRestore();

    // File should not be modified
    const content = fs.readFileSync(compFile, "utf-8");
    expect(content).toContain("ml-4");
    expect(content).toContain("pr-2");
  });

  it("force mode applies without prompting", async () => {
    const compFile = path.join(protoDir, "button.tsx");
    fs.writeFileSync(compFile, `<div className="ml-4 pr-2" />`);

    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await migrate("rtl", { force: true });
    consoleSpy.mockRestore();

    const content = fs.readFileSync(compFile, "utf-8");
    expect(content).toContain("ms-4");
    expect(content).toContain("pe-2");
    expect(content).not.toContain("ml-4");
    expect(content).not.toContain("pr-2");
  });

  it("JSON output includes file list and change count", async () => {
    fs.writeFileSync(
      path.join(protoDir, "button.tsx"),
      `<div className="ml-4" />`,
    );
    fs.writeFileSync(
      path.join(protoDir, "card.tsx"),
      `<div className="flex" />`,
    );

    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await migrate("rtl", { json: true });
    const output = consoleSpy.mock.calls.map((c) => c[0]).join("\n");
    consoleSpy.mockRestore();

    const parsed = JSON.parse(output);
    expect(parsed.transform).toBe("rtl");
    expect(parsed.changes).toBe(1); // Only button.tsx has changes
    expect(parsed.total).toBe(2);
    expect(parsed.files).toHaveLength(1);
    expect(parsed.files[0].relativePath).toContain("button.tsx");
  });

  it("JSON + force mode applies changes", async () => {
    const compFile = path.join(protoDir, "button.tsx");
    fs.writeFileSync(compFile, `<div className="ml-4" />`);

    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await migrate("rtl", { json: true, force: true });
    consoleSpy.mockRestore();

    const content = fs.readFileSync(compFile, "utf-8");
    expect(content).toContain("ms-4");
  });

  it("reports no changes when files are already up to date", async () => {
    fs.writeFileSync(
      path.join(protoDir, "button.tsx"),
      `<div className="ms-4 pe-2" />`,
    );

    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await migrate("rtl", { force: true });
    const output = consoleSpy.mock.calls.map((c) => c[0]).join("\n");
    consoleSpy.mockRestore();

    expect(output).toContain("already up to date");
  });

  it("supports css-vars transform", async () => {
    const compFile = path.join(protoDir, "card.tsx");
    fs.writeFileSync(compFile, `<div className="bg-white text-gray-500" />`);

    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await migrate("css-vars", { force: true });
    consoleSpy.mockRestore();

    const content = fs.readFileSync(compFile, "utf-8");
    expect(content).toContain("bg-background");
    expect(content).toContain("text-muted-foreground");
  });

  it("supports prefix transform", async () => {
    const compFile = path.join(protoDir, "card.tsx");
    fs.writeFileSync(compFile, `<div className="flex p-4" />`);

    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await migrate("prefix", { force: true });
    consoleSpy.mockRestore();

    const content = fs.readFileSync(compFile, "utf-8");
    // Default prefix is "proto-" when not configured
    expect(content).toContain("proto-flex");
    expect(content).toContain("proto-p-4");
  });

  it("finds only .tsx and .ts files", async () => {
    fs.writeFileSync(
      path.join(protoDir, "button.tsx"),
      `<div className="ml-4" />`,
    );
    fs.writeFileSync(path.join(protoDir, "utils.ts"), `const dir = "ml-4";`);
    fs.writeFileSync(path.join(protoDir, "readme.md"), "# Button");

    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await migrate("rtl", { json: true });
    const output = consoleSpy.mock.calls.map((c) => c[0]).join("\n");
    consoleSpy.mockRestore();

    const parsed = JSON.parse(output);
    expect(parsed.total).toBe(2); // .tsx and .ts only, not .md
  });
});
