import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  computeHash,
  readManifest,
  writeManifest,
  isCustomized,
  recordInstall,
} from "../src/manifest.js";
import pkg from "../package.json" with { type: "json" };

const CURRENT_VERSION = pkg.version;

let tmpDir: string;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "prototyper-manifest-test-"));
});

afterEach(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

describe("computeHash", () => {
  it("returns sha256 prefixed hash", () => {
    const hash = computeHash("hello world");
    expect(hash).toMatch(/^sha256:[a-f0-9]{64}$/);
  });

  it("is deterministic", () => {
    const content = "export function Button() { return <button /> }";
    expect(computeHash(content)).toBe(computeHash(content));
  });

  it("changes when content changes", () => {
    const a = computeHash("version 1");
    const b = computeHash("version 2");
    expect(a).not.toBe(b);
  });

  it("is stable across calls", () => {
    const content = "some content";
    const hash1 = computeHash(content);
    const hash2 = computeHash(content);
    const hash3 = computeHash(content);
    expect(hash1).toBe(hash2);
    expect(hash2).toBe(hash3);
  });
});

describe("readManifest", () => {
  it("returns empty manifest when file does not exist", () => {
    const manifest = readManifest(tmpDir);
    expect(manifest).toEqual({ installed: {} });
  });

  it("reads existing manifest", () => {
    const data = {
      installed: {
        button: {
          version: CURRENT_VERSION,
          hash: "sha256:abc123",
          customized: false,
        },
      },
    };
    fs.writeFileSync(
      path.join(tmpDir, "prototyper-manifest.json"),
      JSON.stringify(data),
    );
    const manifest = readManifest(tmpDir);
    expect(manifest.installed.button.version).toBe(CURRENT_VERSION);
    expect(manifest.installed.button.hash).toBe("sha256:abc123");
    expect(manifest.installed.button.customized).toBe(false);
  });

  it("returns empty manifest for malformed JSON", () => {
    fs.writeFileSync(path.join(tmpDir, "prototyper-manifest.json"), "not json");
    const manifest = readManifest(tmpDir);
    expect(manifest).toEqual({ installed: {} });
  });

  it("returns empty manifest for missing installed key", () => {
    fs.writeFileSync(
      path.join(tmpDir, "prototyper-manifest.json"),
      JSON.stringify({ other: "data" }),
    );
    const manifest = readManifest(tmpDir);
    expect(manifest).toEqual({ installed: {} });
  });
});

describe("writeManifest", () => {
  it("writes manifest to disk", () => {
    const data = {
      installed: {
        button: {
          version: CURRENT_VERSION,
          hash: "sha256:def456",
          customized: false,
        },
      },
    };
    writeManifest(tmpDir, data);

    const raw = JSON.parse(
      fs.readFileSync(path.join(tmpDir, "prototyper-manifest.json"), "utf8"),
    );
    expect(raw.installed.button.hash).toBe("sha256:def456");
  });

  it("overwrites existing manifest", () => {
    writeManifest(tmpDir, {
      installed: { a: { version: "1", hash: "h1", customized: false } },
    });
    writeManifest(tmpDir, {
      installed: { b: { version: "2", hash: "h2", customized: true } },
    });

    const manifest = readManifest(tmpDir);
    expect(manifest.installed.a).toBeUndefined();
    expect(manifest.installed.b.version).toBe("2");
  });
});

describe("isCustomized", () => {
  it("returns false when component is not tracked", () => {
    expect(isCustomized("button", tmpDir, "/nonexistent")).toBe(false);
  });

  it("returns false when file matches hash", () => {
    const content = "export function Button() { return <button /> }";
    const filePath = path.join(tmpDir, "button.tsx");
    fs.writeFileSync(filePath, content);

    const manifest = {
      installed: {
        button: {
          version: CURRENT_VERSION,
          hash: computeHash(content),
          customized: false,
        },
      },
    };
    writeManifest(tmpDir, manifest);

    expect(isCustomized("button", tmpDir, filePath)).toBe(false);
  });

  it("returns true when file differs from hash", () => {
    const originalContent = "export function Button() { return <button /> }";
    const modifiedContent =
      'export function Button() { return <button className="custom" /> }';
    const filePath = path.join(tmpDir, "button.tsx");
    fs.writeFileSync(filePath, modifiedContent);

    const manifest = {
      installed: {
        button: {
          version: CURRENT_VERSION,
          hash: computeHash(originalContent),
          customized: false,
        },
      },
    };
    writeManifest(tmpDir, manifest);

    expect(isCustomized("button", tmpDir, filePath)).toBe(true);
  });

  it("returns false when file does not exist", () => {
    const manifest = {
      installed: {
        button: {
          version: CURRENT_VERSION,
          hash: "sha256:abc",
          customized: false,
        },
      },
    };
    writeManifest(tmpDir, manifest);

    expect(
      isCustomized("button", tmpDir, path.join(tmpDir, "nonexistent.tsx")),
    ).toBe(false);
  });
});

describe("recordInstall", () => {
  it("adds entry to manifest", () => {
    const content = "export function Dialog() {}";
    recordInstall(tmpDir, "dialog", content, CURRENT_VERSION);

    const manifest = readManifest(tmpDir);
    expect(manifest.installed.dialog).toBeDefined();
    expect(manifest.installed.dialog.version).toBe(CURRENT_VERSION);
    expect(manifest.installed.dialog.hash).toBe(computeHash(content));
    expect(manifest.installed.dialog.customized).toBe(false);
  });

  it("preserves existing entries when adding new ones", () => {
    recordInstall(tmpDir, "button", "button code", CURRENT_VERSION);
    recordInstall(tmpDir, "dialog", "dialog code", CURRENT_VERSION);

    const manifest = readManifest(tmpDir);
    expect(manifest.installed.button).toBeDefined();
    expect(manifest.installed.dialog).toBeDefined();
  });

  it("updates existing entry on re-install", () => {
    recordInstall(tmpDir, "button", "version 1", CURRENT_VERSION);
    const hash1 = readManifest(tmpDir).installed.button.hash;

    recordInstall(tmpDir, "button", "version 2", "0.5.1");
    const manifest = readManifest(tmpDir);
    expect(manifest.installed.button.version).toBe("0.5.1");
    expect(manifest.installed.button.hash).not.toBe(hash1);
  });
});
