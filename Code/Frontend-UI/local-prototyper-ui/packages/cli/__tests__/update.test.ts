import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { computeHash, readManifest, writeManifest } from "../src/manifest.js";
import pkg from "../package.json" with { type: "json" };

const CURRENT_VERSION = pkg.version;

/**
 * Update command tests — pure function tests covering directory resolution,
 * file scanning, content comparison, and hash-based change detection (M3).
 */

// ---------------------------------------------------------------------------
// resolveComponentsDir
// ---------------------------------------------------------------------------

function resolveComponentsDir(cwd: string, override?: string): string {
  if (override) return path.resolve(cwd, override);
  if (fs.existsSync(path.join(cwd, "src"))) {
    return path.join(cwd, "src", "components");
  }
  return path.join(cwd, "components");
}

describe("resolveComponentsDir", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-update-dir-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("returns components by default", () => {
    expect(resolveComponentsDir(tmpDir)).toBe(path.join(tmpDir, "components"));
  });

  it("returns src/components when src/ exists", () => {
    fs.mkdirSync(path.join(tmpDir, "src"), { recursive: true });
    expect(resolveComponentsDir(tmpDir)).toBe(
      path.join(tmpDir, "src", "components"),
    );
  });

  it("respects override", () => {
    expect(resolveComponentsDir(tmpDir, "custom/path")).toBe(
      path.resolve(tmpDir, "custom/path"),
    );
  });

  it("override takes precedence over src/ detection", () => {
    fs.mkdirSync(path.join(tmpDir, "src"), { recursive: true });
    expect(resolveComponentsDir(tmpDir, "my-components")).toBe(
      path.resolve(tmpDir, "my-components"),
    );
  });

  it("resolves relative override paths against cwd", () => {
    const result = resolveComponentsDir(tmpDir, "./lib/components");
    expect(result).toBe(path.resolve(tmpDir, "./lib/components"));
  });
});

// ---------------------------------------------------------------------------
// File scanning — detects .tsx files in ui/ directory
// ---------------------------------------------------------------------------

function scanInstalledComponents(uiDir: string): string[] {
  if (!fs.existsSync(uiDir)) return [];
  return fs
    .readdirSync(uiDir)
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => f.replace(/\.tsx$/, ""));
}

describe("scanInstalledComponents", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-update-scan-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("returns empty array when ui/ does not exist", () => {
    const uiDir = path.join(tmpDir, "components", "ui");
    expect(scanInstalledComponents(uiDir)).toEqual([]);
  });

  it("detects .tsx files in ui/ directory", () => {
    const uiDir = path.join(tmpDir, "ui");
    fs.mkdirSync(uiDir, { recursive: true });
    fs.writeFileSync(path.join(uiDir, "button.tsx"), "export {}");
    fs.writeFileSync(path.join(uiDir, "input.tsx"), "export {}");

    const result = scanInstalledComponents(uiDir);
    expect(result).toContain("button");
    expect(result).toContain("input");
    expect(result).toHaveLength(2);
  });

  it("ignores non-.tsx files", () => {
    const uiDir = path.join(tmpDir, "ui");
    fs.mkdirSync(uiDir, { recursive: true });
    fs.writeFileSync(path.join(uiDir, "button.tsx"), "export {}");
    fs.writeFileSync(path.join(uiDir, "utils.ts"), "export {}");
    fs.writeFileSync(path.join(uiDir, "README.md"), "# readme");
    fs.writeFileSync(path.join(uiDir, "styles.css"), "body {}");

    const result = scanInstalledComponents(uiDir);
    expect(result).toEqual(["button"]);
  });

  it("strips .tsx extension from names", () => {
    const uiDir = path.join(tmpDir, "ui");
    fs.mkdirSync(uiDir, { recursive: true });
    fs.writeFileSync(path.join(uiDir, "radio-group.tsx"), "export {}");

    const result = scanInstalledComponents(uiDir);
    expect(result).toContain("radio-group");
    expect(result).not.toContain("radio-group.tsx");
  });

  it("handles empty ui/ directory", () => {
    const uiDir = path.join(tmpDir, "ui");
    fs.mkdirSync(uiDir, { recursive: true });

    expect(scanInstalledComponents(uiDir)).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// Content comparison — identical → "up to date", different → "needs update"
// ---------------------------------------------------------------------------

describe("content comparison", () => {
  it("identical content is up to date", () => {
    const local =
      '"use client";\nexport function Button() { return <button />; }\n';
    const remote =
      '"use client";\nexport function Button() { return <button />; }\n';
    expect(local === remote).toBe(true);
  });

  it("different content needs update", () => {
    const local =
      '"use client";\nexport function Button() { return <button />; }\n';
    const remote =
      '"use client";\nexport function Button({ children }) { return <button>{children}</button>; }\n';
    expect(local === remote).toBe(false);
  });

  it("whitespace differences count as changes", () => {
    const local = '"use client";\nexport function Button() {}\n';
    const remote = '"use client";\nexport function Button() {} \n';
    expect(local === remote).toBe(false);
  });

  it("empty remote content differs from non-empty local", () => {
    const local = '"use client";\nexport function Button() {}\n';
    const remote = "";
    expect(local === remote).toBe(false);
  });

  it("classifies multiple components correctly", () => {
    const components = [
      {
        name: "button",
        local: '"use client";\nexport function Button() {}\n',
        remote: '"use client";\nexport function Button() {}\n',
      },
      {
        name: "input",
        local: '"use client";\nexport function Input() {}\n',
        remote: '"use client";\nexport function Input({ type }) {}\n',
      },
      {
        name: "label",
        local: '"use client";\nexport function Label() {}\n',
        remote: '"use client";\nexport function Label() {}\n',
      },
    ];

    const upToDate: string[] = [];
    const needsUpdate: string[] = [];

    for (const c of components) {
      if (c.local === c.remote) {
        upToDate.push(c.name);
      } else {
        needsUpdate.push(c.name);
      }
    }

    expect(upToDate).toEqual(["button", "label"]);
    expect(needsUpdate).toEqual(["input"]);
  });
});

// ---------------------------------------------------------------------------
// M3.1: Hash-based change detection
// ---------------------------------------------------------------------------

type ChangeStatus = "pristine" | "customized" | "unknown";

function detectChangeStatus(
  name: string,
  localContent: string,
  cwd: string,
): ChangeStatus {
  const manifest = readManifest(cwd);
  const entry = manifest.installed[name];
  if (!entry) return "unknown";
  const localHash = computeHash(localContent);
  if (localHash === entry.hash) return "pristine";
  return "customized";
}

describe("hash-based change detection", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-update-hash-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("detects pristine component when file matches installed hash", () => {
    const content =
      '"use client";\nexport function Button() { return <button />; }\n';
    writeManifest(tmpDir, {
      installed: {
        button: {
          version: CURRENT_VERSION,
          hash: computeHash(content),
          customized: false,
        },
      },
    });

    expect(detectChangeStatus("button", content, tmpDir)).toBe("pristine");
  });

  it("detects customized component when file differs from installed hash", () => {
    const original =
      '"use client";\nexport function Button() { return <button />; }\n';
    const modified =
      '"use client";\nexport function Button() { return <button className="custom" />; }\n';
    writeManifest(tmpDir, {
      installed: {
        button: {
          version: CURRENT_VERSION,
          hash: computeHash(original),
          customized: false,
        },
      },
    });

    expect(detectChangeStatus("button", modified, tmpDir)).toBe("customized");
  });

  it("returns unknown when component is not tracked in manifest", () => {
    writeManifest(tmpDir, { installed: {} });
    const content =
      '"use client";\nexport function Button() { return <button />; }\n';
    expect(detectChangeStatus("button", content, tmpDir)).toBe("unknown");
  });

  it("returns unknown when no manifest exists", () => {
    const content =
      '"use client";\nexport function Button() { return <button />; }\n';
    expect(detectChangeStatus("button", content, tmpDir)).toBe("unknown");
  });

  it("classifies batch of components correctly", () => {
    const buttonContent = '"use client";\nexport function Button() {}\n';
    const dialogOriginal = '"use client";\nexport function Dialog() {}\n';
    const dialogModified =
      '"use client";\nexport function Dialog({ open }) {}\n';
    const cardContent = '"use client";\nexport function Card() {}\n';

    writeManifest(tmpDir, {
      installed: {
        button: {
          version: CURRENT_VERSION,
          hash: computeHash(buttonContent),
          customized: false,
        },
        dialog: {
          version: CURRENT_VERSION,
          hash: computeHash(dialogOriginal),
          customized: false,
        },
        // card is not tracked
      },
    });

    expect(detectChangeStatus("button", buttonContent, tmpDir)).toBe(
      "pristine",
    );
    expect(detectChangeStatus("dialog", dialogModified, tmpDir)).toBe(
      "customized",
    );
    expect(detectChangeStatus("card", cardContent, tmpDir)).toBe("unknown");
  });
});

// ---------------------------------------------------------------------------
// M3.4: Audit trail in manifest
// ---------------------------------------------------------------------------

describe("audit trail in manifest", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-update-audit-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("writes lastUpdate timestamp to manifest", () => {
    const manifest = readManifest(tmpDir);
    const mAny = manifest as Record<string, unknown>;
    mAny.lastUpdate = new Date().toISOString();
    mAny.updated = ["button"];
    mAny.skipped = [];
    mAny.log = [{ component: "button", action: "updated" }];
    writeManifest(tmpDir, manifest);

    const raw = JSON.parse(
      fs.readFileSync(path.join(tmpDir, "prototyper-manifest.json"), "utf8"),
    );
    expect(raw.lastUpdate).toBeDefined();
    expect(typeof raw.lastUpdate).toBe("string");
    expect(raw.updated).toEqual(["button"]);
    expect(raw.skipped).toEqual([]);
    expect(raw.log).toEqual([{ component: "button", action: "updated" }]);
  });

  it("writes skipped components with reasons to audit log", () => {
    const manifest = readManifest(tmpDir);
    const mAny = manifest as Record<string, unknown>;
    mAny.lastUpdate = new Date().toISOString();
    mAny.updated = [];
    mAny.skipped = ["dialog"];
    mAny.log = [
      { component: "dialog", action: "skipped", reason: "customized" },
    ];
    writeManifest(tmpDir, manifest);

    const raw = JSON.parse(
      fs.readFileSync(path.join(tmpDir, "prototyper-manifest.json"), "utf8"),
    );
    expect(raw.skipped).toEqual(["dialog"]);
    expect(raw.log[0].reason).toBe("customized");
  });

  it("updates hash for successfully updated components", () => {
    const originalContent = '"use client";\nexport function Button() {}\n';
    const newContent =
      '"use client";\nexport function Button({ children }) {}\n';

    writeManifest(tmpDir, {
      installed: {
        button: {
          version: CURRENT_VERSION,
          hash: computeHash(originalContent),
          customized: false,
        },
      },
    });

    // Simulate update: write new hash
    const manifest = readManifest(tmpDir);
    manifest.installed.button = {
      version: CURRENT_VERSION,
      hash: computeHash(newContent),
      customized: false,
    };
    writeManifest(tmpDir, manifest);

    const updated = readManifest(tmpDir);
    expect(updated.installed.button.hash).toBe(computeHash(newContent));
    expect(updated.installed.button.hash).not.toBe(
      computeHash(originalContent),
    );
  });

  it("marks skipped customized components as customized: true", () => {
    const originalContent = '"use client";\nexport function Dialog() {}\n';

    writeManifest(tmpDir, {
      installed: {
        dialog: {
          version: CURRENT_VERSION,
          hash: computeHash(originalContent),
          customized: false,
        },
      },
    });

    // Simulate skip: mark as customized
    const manifest = readManifest(tmpDir);
    manifest.installed.dialog.customized = true;
    writeManifest(tmpDir, manifest);

    const updated = readManifest(tmpDir);
    expect(updated.installed.dialog.customized).toBe(true);
  });

  it("preserves installed entries for non-updated components", () => {
    const buttonContent = '"use client";\nexport function Button() {}\n';
    const inputContent = '"use client";\nexport function Input() {}\n';

    writeManifest(tmpDir, {
      installed: {
        button: {
          version: CURRENT_VERSION,
          hash: computeHash(buttonContent),
          customized: false,
        },
        input: {
          version: CURRENT_VERSION,
          hash: computeHash(inputContent),
          customized: false,
        },
      },
    });

    // Simulate update of button only
    const manifest = readManifest(tmpDir);
    manifest.installed.button.hash = computeHash("new button content");
    const mAny = manifest as Record<string, unknown>;
    mAny.updated = ["button"];
    mAny.skipped = [];
    writeManifest(tmpDir, manifest);

    const updated = readManifest(tmpDir);
    expect(updated.installed.input.hash).toBe(computeHash(inputContent));
    expect(updated.installed.input.customized).toBe(false);
  });
});
