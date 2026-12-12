import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { getTemplates, getTemplate } from "../src/scaffold.js";

// ---------------------------------------------------------------------------
// Template listing
// ---------------------------------------------------------------------------

describe("scaffold templates", () => {
  it("lists available templates", () => {
    const templates = getTemplates();
    const names = Object.keys(templates);
    expect(names).toContain("form-page");
    expect(names).toContain("dashboard");
    expect(names).toContain("settings");
    expect(names.length).toBe(3);
  });

  it("each template has required fields", () => {
    const templates = getTemplates();
    for (const [name, tmpl] of Object.entries(templates)) {
      expect(tmpl.name).toBe(name);
      expect(tmpl.description).toBeTruthy();
      expect(tmpl.components.length).toBeGreaterThan(0);
      expect(tmpl.outputPath).toBeTruthy();
      expect(tmpl.source).toBeTruthy();
    }
  });
});

// ---------------------------------------------------------------------------
// Template component lists
// ---------------------------------------------------------------------------

describe("template component lists", () => {
  it("form-page has correct components", () => {
    const tmpl = getTemplate("form-page");
    expect(tmpl).toBeDefined();
    expect(tmpl!.components).toContain("button");
    expect(tmpl!.components).toContain("card");
    expect(tmpl!.components).toContain("field");
    expect(tmpl!.components).toContain("text-field");
    expect(tmpl!.components).toContain("select");
    expect(tmpl!.components).toContain("checkbox");
    expect(tmpl!.components).toContain("switch");
    expect(tmpl!.components).toContain("toast");
  });

  it("dashboard has correct components", () => {
    const tmpl = getTemplate("dashboard");
    expect(tmpl).toBeDefined();
    expect(tmpl!.components).toContain("button");
    expect(tmpl!.components).toContain("card");
    expect(tmpl!.components).toContain("badge");
    expect(tmpl!.components).toContain("progress");
    expect(tmpl!.components).toContain("meter");
    expect(tmpl!.components).toContain("tabs");
    expect(tmpl!.components).toContain("avatar");
    expect(tmpl!.components).toContain("separator");
  });

  it("settings has correct components", () => {
    const tmpl = getTemplate("settings");
    expect(tmpl).toBeDefined();
    expect(tmpl!.components).toContain("button");
    expect(tmpl!.components).toContain("card");
    expect(tmpl!.components).toContain("tabs");
    expect(tmpl!.components).toContain("field");
    expect(tmpl!.components).toContain("text-field");
    expect(tmpl!.components).toContain("switch");
    expect(tmpl!.components).toContain("radio-group");
    expect(tmpl!.components).toContain("select");
    expect(tmpl!.components).toContain("dialog");
    expect(tmpl!.components).toContain("toast");
  });
});

// ---------------------------------------------------------------------------
// Template source validity
// ---------------------------------------------------------------------------

describe("template page source", () => {
  it("each template source contains imports from @/components/proto/", () => {
    const templates = getTemplates();
    for (const [name, tmpl] of Object.entries(templates)) {
      expect(tmpl.source).toContain("@/components/proto/");
    }
  });

  it("each template source is valid TSX (has use client and default export)", () => {
    const templates = getTemplates();
    for (const [name, tmpl] of Object.entries(templates)) {
      expect(tmpl.source).toContain('"use client"');
      expect(tmpl.source).toContain("export default function");
    }
  });

  it("each template source imports all listed components", () => {
    const templates = getTemplates();
    for (const [name, tmpl] of Object.entries(templates)) {
      for (const comp of tmpl.components) {
        expect(tmpl.source).toContain(`@/components/proto/${comp}`);
      }
    }
  });
});

// ---------------------------------------------------------------------------
// Installed component detection
// ---------------------------------------------------------------------------

describe("detects already-installed components", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-scaffold-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  function getInstalledComponents(dir: string): Set<string> {
    if (!fs.existsSync(dir)) return new Set();
    try {
      return new Set(
        fs
          .readdirSync(dir)
          .filter((f) => f.endsWith(".tsx"))
          .map((f) => f.replace(/\.tsx$/, "")),
      );
    } catch {
      return new Set();
    }
  }

  it("returns empty set when proto dir does not exist", () => {
    const installed = getInstalledComponents(path.join(tmpDir, "nonexistent"));
    expect(installed.size).toBe(0);
  });

  it("detects installed .tsx files", () => {
    const protoDir = path.join(tmpDir, "components/proto");
    fs.mkdirSync(protoDir, { recursive: true });
    fs.writeFileSync(path.join(protoDir, "button.tsx"), "export {}");
    fs.writeFileSync(path.join(protoDir, "card.tsx"), "export {}");

    const installed = getInstalledComponents(protoDir);
    expect(installed.has("button")).toBe(true);
    expect(installed.has("card")).toBe(true);
  });

  it("identifies missing components from a template", () => {
    const protoDir = path.join(tmpDir, "components/proto");
    fs.mkdirSync(protoDir, { recursive: true });
    fs.writeFileSync(path.join(protoDir, "button.tsx"), "export {}");
    fs.writeFileSync(path.join(protoDir, "card.tsx"), "export {}");

    const installed = getInstalledComponents(protoDir);
    const tmpl = getTemplate("form-page")!;
    const missing = tmpl.components.filter((c) => !installed.has(c));

    expect(missing).not.toContain("button");
    expect(missing).not.toContain("card");
    expect(missing).toContain("field");
    expect(missing).toContain("text-field");
    expect(missing).toContain("select");
    expect(missing).toContain("checkbox");
    expect(missing).toContain("switch");
    expect(missing).toContain("toast");
  });
});

// ---------------------------------------------------------------------------
// JSON mode output structure
// ---------------------------------------------------------------------------

describe("JSON mode output", () => {
  it("getTemplate returns undefined for unknown template", () => {
    expect(getTemplate("nonexistent")).toBeUndefined();
  });

  it("template info can be serialized to JSON", () => {
    const templates = getTemplates();
    const list = Object.values(templates).map((t) => ({
      name: t.name,
      description: t.description,
      components: t.components,
      outputPath: t.outputPath,
    }));
    const json = JSON.stringify({ templates: list });
    const parsed = JSON.parse(json);
    expect(parsed.templates).toHaveLength(3);
    expect(parsed.templates[0].name).toBeTruthy();
    expect(parsed.templates[0].components).toBeInstanceOf(Array);
  });
});
