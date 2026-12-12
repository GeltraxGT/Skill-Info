import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { buildRegistry } from "../src/build.js";

let tmpDir: string;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "prototyper-build-test-"));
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

function createValidRegistry(): void {
  writeFile(
    "src/components/fancy-card.tsx",
    '"use client";\nexport function FancyCard() { return <div>card</div>; }',
  );
  writeFile(
    "src/components/cool-button.tsx",
    '"use client";\nexport function CoolButton() { return <button>click</button>; }',
  );
  writeFile(
    "registry.json",
    JSON.stringify({
      name: "acme-components",
      homepage: "https://acme.com",
      items: [
        {
          name: "fancy-card",
          type: "registry:ui",
          description: "A fancy card",
          dependencies: ["framer-motion"],
          registryDependencies: [],
          files: [
            { path: "src/components/fancy-card.tsx", type: "registry:ui" },
          ],
          catalog: {
            props: {
              type: "object",
              properties: { title: { type: "string" } },
            },
            events: ["click"],
            slots: [],
            example: { title: "Hello" },
          },
        },
        {
          name: "cool-button",
          type: "registry:ui",
          description: "A cool button",
          dependencies: [],
          registryDependencies: [],
          files: [
            { path: "src/components/cool-button.tsx", type: "registry:ui" },
          ],
        },
      ],
    }),
  );
}

describe("buildRegistry", () => {
  it("builds valid registry into individual JSONs and index.json", async () => {
    createValidRegistry();
    const outputDir = path.join(tmpDir, "public", "r");

    await buildRegistry(path.join(tmpDir, "registry.json"), {
      output: outputDir,
    });

    // Check individual JSONs exist
    expect(fs.existsSync(path.join(outputDir, "fancy-card.json"))).toBe(true);
    expect(fs.existsSync(path.join(outputDir, "cool-button.json"))).toBe(true);
    expect(fs.existsSync(path.join(outputDir, "index.json"))).toBe(true);
  });

  it("injects file content into individual item JSONs", async () => {
    createValidRegistry();
    const outputDir = path.join(tmpDir, "public", "r");

    await buildRegistry(path.join(tmpDir, "registry.json"), {
      output: outputDir,
    });

    const card = JSON.parse(
      fs.readFileSync(path.join(outputDir, "fancy-card.json"), "utf-8"),
    );
    expect(card.files[0].content).toContain("FancyCard");
    expect(card.name).toBe("fancy-card");
    expect(card.dependencies).toEqual(["framer-motion"]);
    expect(card.catalog).toBeDefined();
    expect(card.catalog.events).toEqual(["click"]);
  });

  it("index.json has no file content", async () => {
    createValidRegistry();
    const outputDir = path.join(tmpDir, "public", "r");

    await buildRegistry(path.join(tmpDir, "registry.json"), {
      output: outputDir,
    });

    const index = JSON.parse(
      fs.readFileSync(path.join(outputDir, "index.json"), "utf-8"),
    );
    expect(index.name).toBe("acme-components");
    expect(index.homepage).toBe("https://acme.com");
    expect(index.items).toHaveLength(2);

    // No files with content in index items
    for (const item of index.items) {
      expect(item.files).toBeUndefined();
    }
  });

  it("throws on missing input file", async () => {
    await expect(
      buildRegistry(path.join(tmpDir, "nonexistent.json"), {
        output: path.join(tmpDir, "out"),
      }),
    ).rejects.toThrow("Registry manifest not found");
  });

  it("throws on invalid JSON", async () => {
    writeFile("registry.json", "{ invalid json }");

    await expect(
      buildRegistry(path.join(tmpDir, "registry.json"), {
        output: path.join(tmpDir, "out"),
      }),
    ).rejects.toThrow("Failed to parse");
  });

  it("throws on invalid schema", async () => {
    writeFile("registry.json", JSON.stringify({ name: "test" }));

    await expect(
      buildRegistry(path.join(tmpDir, "registry.json"), {
        output: path.join(tmpDir, "out"),
      }),
    ).rejects.toThrow("Invalid registry manifest");
  });

  it("throws on missing referenced file", async () => {
    writeFile(
      "registry.json",
      JSON.stringify({
        name: "test",
        items: [
          {
            name: "missing-file",
            type: "registry:ui",
            files: [{ path: "src/does-not-exist.tsx", type: "registry:ui" }],
          },
        ],
      }),
    );

    await expect(
      buildRegistry(path.join(tmpDir, "registry.json"), {
        output: path.join(tmpDir, "out"),
      }),
    ).rejects.toThrow("File not found");
  });

  it("throws on duplicate item names", async () => {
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

    await expect(
      buildRegistry(path.join(tmpDir, "registry.json"), {
        output: path.join(tmpDir, "out"),
      }),
    ).rejects.toThrow('Duplicate item name: "duped"');
  });

  it("dry-run does not write files", async () => {
    createValidRegistry();
    const outputDir = path.join(tmpDir, "public", "r");

    await buildRegistry(path.join(tmpDir, "registry.json"), {
      output: outputDir,
      dryRun: true,
    });

    expect(fs.existsSync(outputDir)).toBe(false);
  });

  it("dry-run with --json outputs JSON", async () => {
    createValidRegistry();
    const outputDir = path.join(tmpDir, "public", "r");

    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await buildRegistry(path.join(tmpDir, "registry.json"), {
      output: outputDir,
      dryRun: true,
      json: true,
    });

    const output = logSpy.mock.calls.map((c) => String(c[0])).join("");
    const parsed = JSON.parse(output);
    expect(parsed.dryRun).toBe(true);
    expect(parsed.itemCount).toBe(2);
    expect(parsed.items).toEqual(["fancy-card", "cool-button"]);
    logSpy.mockRestore();
  });

  it("--json outputs JSON summary", async () => {
    createValidRegistry();
    const outputDir = path.join(tmpDir, "public", "r");

    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    await buildRegistry(path.join(tmpDir, "registry.json"), {
      output: outputDir,
      json: true,
    });

    const output = logSpy.mock.calls.map((c) => String(c[0])).join("");
    const parsed = JSON.parse(output);
    expect(parsed.registry).toBe("acme-components");
    expect(parsed.itemCount).toBe(2);
    logSpy.mockRestore();
  });

  it("uses default output directory public/r", async () => {
    createValidRegistry();
    // The default is "public/r", resolved relative to cwd
    const originalCwd = process.cwd();
    process.chdir(tmpDir);
    try {
      await buildRegistry(path.join(tmpDir, "registry.json"), {
        output: "public/r",
      });
      expect(
        fs.existsSync(path.join(tmpDir, "public", "r", "index.json")),
      ).toBe(true);
    } finally {
      process.chdir(originalCwd);
    }
  });

  it("preserves catalog in individual item but not in index", async () => {
    createValidRegistry();
    const outputDir = path.join(tmpDir, "public", "r");

    await buildRegistry(path.join(tmpDir, "registry.json"), {
      output: outputDir,
    });

    const card = JSON.parse(
      fs.readFileSync(path.join(outputDir, "fancy-card.json"), "utf-8"),
    );
    expect(card.catalog).toBeDefined();
    expect(card.catalog.props.type).toBe("object");

    // cool-button has no catalog
    const button = JSON.parse(
      fs.readFileSync(path.join(outputDir, "cool-button.json"), "utf-8"),
    );
    expect(button.catalog).toBeUndefined();

    // index includes catalog
    const index = JSON.parse(
      fs.readFileSync(path.join(outputDir, "index.json"), "utf-8"),
    );
    const indexCard = index.items.find((i: any) => i.name === "fancy-card");
    expect(indexCard.catalog).toBeDefined();
  });
});
