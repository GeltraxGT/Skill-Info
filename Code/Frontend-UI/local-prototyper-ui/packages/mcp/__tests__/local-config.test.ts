import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  findLocalConfig,
  readLocalManifest,
  computeHash,
  isCustomized,
  readLocalComponent,
} from "../src/local-config.js";

// ---------------------------------------------------------------------------
// Test data
// ---------------------------------------------------------------------------

const TEST_DIR = path.join(process.cwd(), "__test_tmp_local_config__");
const PROTO_DIR = path.join(TEST_DIR, "components", "proto");

const SAMPLE_CONFIG = {
  aliases: {
    proto: "@/components/proto",
    utils: "@/lib/utils",
    lib: "@/lib",
    hooks: "@/hooks",
  },
  tailwind: { css: "app/globals.css" },
};

const SAMPLE_MANIFEST = {
  installed: {
    button: {
      version: "0.5.0",
      hash: "", // will be set dynamically
      customized: false,
    },
    dialog: {
      version: "0.5.0",
      hash: "sha256:old_hash_here",
      customized: false,
    },
  },
};

const BUTTON_SOURCE = `"use client"\nexport function Button() { return <button /> }`;

// ---------------------------------------------------------------------------
// Setup / Teardown
// ---------------------------------------------------------------------------

beforeEach(() => {
  // Create test directory structure
  fs.mkdirSync(PROTO_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(TEST_DIR, "prototyper.json"),
    JSON.stringify(SAMPLE_CONFIG, null, 2),
  );

  // Write button source
  fs.writeFileSync(path.join(PROTO_DIR, "button.tsx"), BUTTON_SOURCE);

  // Write manifest with correct button hash
  const manifest = JSON.parse(JSON.stringify(SAMPLE_MANIFEST));
  manifest.installed.button.hash = computeHash(BUTTON_SOURCE);
  fs.writeFileSync(
    path.join(TEST_DIR, "prototyper-manifest.json"),
    JSON.stringify(manifest, null, 2),
  );
});

afterEach(() => {
  // Clean up test directory
  fs.rmSync(TEST_DIR, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("computeHash", () => {
  it("returns sha256-prefixed hash", () => {
    const hash = computeHash("hello world");
    expect(hash).toMatch(/^sha256:[a-f0-9]{64}$/);
  });

  it("returns consistent hashes for same input", () => {
    expect(computeHash("test")).toBe(computeHash("test"));
  });

  it("returns different hashes for different input", () => {
    expect(computeHash("foo")).not.toBe(computeHash("bar"));
  });
});

describe("findLocalConfig", () => {
  it("finds prototyper.json in cwd", () => {
    const config = findLocalConfig(TEST_DIR);
    expect(config).not.toBeNull();
    expect(config!.projectRoot).toBe(TEST_DIR);
    expect(config!.protoDir).toBe(PROTO_DIR);
  });

  it("finds prototyper.json when searching from subdirectory", () => {
    const config = findLocalConfig(PROTO_DIR);
    expect(config).not.toBeNull();
    expect(config!.projectRoot).toBe(TEST_DIR);
  });

  it("returns null when no config exists", () => {
    const config = findLocalConfig("/tmp");
    expect(config).toBeNull();
  });

  it("reads CSS path from config", () => {
    const config = findLocalConfig(TEST_DIR);
    expect(config!.cssPath).toBe("app/globals.css");
  });
});

describe("readLocalManifest", () => {
  it("reads installed components from manifest", () => {
    const manifest = readLocalManifest(TEST_DIR);
    expect(Object.keys(manifest.installed)).toContain("button");
    expect(Object.keys(manifest.installed)).toContain("dialog");
  });

  it("returns empty manifest when file not found", () => {
    const manifest = readLocalManifest("/tmp/nonexistent");
    expect(manifest.installed).toEqual({});
  });

  it("returns empty manifest for malformed JSON", () => {
    fs.writeFileSync(
      path.join(TEST_DIR, "prototyper-manifest.json"),
      "not valid json",
    );
    const manifest = readLocalManifest(TEST_DIR);
    expect(manifest.installed).toEqual({});
  });
});

describe("isCustomized", () => {
  it("returns false when content matches hash", () => {
    const entry = {
      version: "0.5.0",
      hash: computeHash(BUTTON_SOURCE),
      customized: false,
    };
    expect(isCustomized(BUTTON_SOURCE, entry)).toBe(false);
  });

  it("returns true when content differs from hash", () => {
    const entry = {
      version: "0.5.0",
      hash: computeHash("original content"),
      customized: false,
    };
    expect(isCustomized("modified content", entry)).toBe(true);
  });
});

describe("readLocalComponent", () => {
  it("reads component file from protoDir", () => {
    const content = readLocalComponent(PROTO_DIR, "button");
    expect(content).toBe(BUTTON_SOURCE);
  });

  it("returns null for nonexistent component", () => {
    const content = readLocalComponent(PROTO_DIR, "nonexistent");
    expect(content).toBeNull();
  });
});
