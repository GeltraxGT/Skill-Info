import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { scanForPatterns } from "../src/suggest.js";

describe("suggest — scanForPatterns", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "suggest-test-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("detects raw <form> elements", () => {
    const srcDir = path.join(tmpDir, "src");
    fs.mkdirSync(srcDir, { recursive: true });
    fs.writeFileSync(
      path.join(srcDir, "page.tsx"),
      `export default function Page() {
  return <form onSubmit={handleSubmit}>
    <input type="text" />
    <button type="submit">Go</button>
  </form>
}`,
      "utf-8",
    );

    const suggestions = scanForPatterns(srcDir, tmpDir);
    const components = suggestions.map((s) => s.component);

    expect(components).toContain("form");
    expect(components).toContain("input");
  });

  it("detects modal state patterns → suggests dialog", () => {
    const srcDir = path.join(tmpDir, "src");
    fs.mkdirSync(srcDir, { recursive: true });
    fs.writeFileSync(
      path.join(srcDir, "modal.tsx"),
      `import { useState } from "react";
export function Modal() {
  const [isOpen, setIsOpen] = useState(false);
  return isOpen ? <div>modal content</div> : null;
}`,
      "utf-8",
    );

    const suggestions = scanForPatterns(srcDir, tmpDir);
    const components = suggestions.map((s) => s.component);

    expect(components).toContain("dialog");
  });

  it("detects sonner imports → suggests toast", () => {
    const srcDir = path.join(tmpDir, "src");
    fs.mkdirSync(srcDir, { recursive: true });
    fs.writeFileSync(
      path.join(srcDir, "notifications.tsx"),
      `import { toast } from "sonner";
export function notify() { toast("Hello"); }`,
      "utf-8",
    );

    const suggestions = scanForPatterns(srcDir, tmpDir);
    const components = suggestions.map((s) => s.component);

    expect(components).toContain("toast");
  });

  it("detects raw select → suggests select", () => {
    const srcDir = path.join(tmpDir, "src");
    fs.mkdirSync(srcDir, { recursive: true });
    fs.writeFileSync(
      path.join(srcDir, "picker.tsx"),
      `export function Picker() {
  return <select name="color">
    <option>Red</option>
    <option>Blue</option>
  </select>
}`,
      "utf-8",
    );

    const suggestions = scanForPatterns(srcDir, tmpDir);
    const components = suggestions.map((s) => s.component);

    expect(components).toContain("select");
  });

  it("detects raw checkbox → suggests checkbox", () => {
    const srcDir = path.join(tmpDir, "src");
    fs.mkdirSync(srcDir, { recursive: true });
    fs.writeFileSync(
      path.join(srcDir, "settings.tsx"),
      `export function Settings() {
  return <input type="checkbox" name="darkMode" />
}`,
      "utf-8",
    );

    const suggestions = scanForPatterns(srcDir, tmpDir);
    const components = suggestions.map((s) => s.component);

    expect(components).toContain("checkbox");
  });

  it("returns empty for clean code", () => {
    const srcDir = path.join(tmpDir, "src");
    fs.mkdirSync(srcDir, { recursive: true });
    fs.writeFileSync(
      path.join(srcDir, "clean.tsx"),
      `import { Button } from "@/components/proto/button";
export function Page() {
  return <Button>Click me</Button>
}`,
      "utf-8",
    );

    const suggestions = scanForPatterns(srcDir, tmpDir);
    expect(suggestions).toHaveLength(0);
  });

  it("aggregates file counts across multiple files", () => {
    const srcDir = path.join(tmpDir, "src");
    fs.mkdirSync(srcDir, { recursive: true });
    fs.writeFileSync(
      path.join(srcDir, "page1.tsx"),
      `export function P1() { return <form>a</form> }`,
      "utf-8",
    );
    fs.writeFileSync(
      path.join(srcDir, "page2.tsx"),
      `export function P2() { return <form>b</form> }`,
      "utf-8",
    );

    const suggestions = scanForPatterns(srcDir, tmpDir);
    const formMatch = suggestions.find((s) => s.component === "form");

    expect(formMatch).toBeDefined();
    expect(formMatch!.files).toHaveLength(2);
  });

  it("returns empty for non-existent directory", () => {
    const suggestions = scanForPatterns(
      path.join(tmpDir, "nonexistent"),
      tmpDir,
    );
    expect(suggestions).toHaveLength(0);
  });

  it("skips node_modules", () => {
    const srcDir = path.join(tmpDir, "src");
    const nmDir = path.join(srcDir, "node_modules", "pkg");
    fs.mkdirSync(nmDir, { recursive: true });
    fs.writeFileSync(
      path.join(nmDir, "index.tsx"),
      `export function P() { return <form>a</form> }`,
      "utf-8",
    );

    const suggestions = scanForPatterns(srcDir, tmpDir);
    expect(suggestions).toHaveLength(0);
  });
});
