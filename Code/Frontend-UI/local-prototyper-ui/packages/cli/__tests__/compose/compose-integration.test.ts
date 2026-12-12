import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { generateWrapper } from "../../src/compose/wrapper-generator.js";
import {
  generateCatalogEntry,
  mergeCatalogFile,
  type CatalogEntry,
} from "../../src/compose/catalog-merger.js";

/**
 * Integration tests: simulate the full flow from registry item catalog data
 * through wrapper generation and catalog merging.
 */

let tmpDir: string;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "compose-bridge-"));
});

afterEach(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

describe("compose-integration", () => {
  // -----------------------------------------------------------------------
  // Full flow: registry item with catalog → wrapper + catalog entry
  // -----------------------------------------------------------------------
  it("generates wrapper and catalog entry from registry catalog metadata", () => {
    const registryItem = {
      name: "fancy-card",
      description: "A fancy card component",
      catalog: {
        props: {
          type: "object",
          properties: {
            title: { type: "string" },
            subtitle: { type: "string" },
            variant: { type: "string", enum: ["default", "elevated"] },
          },
          required: ["title"],
        },
        events: ["click", "focus"],
        slots: ["content", "footer"],
        example: { title: "Hello World", variant: "default" },
      },
    };

    // Step 1: Generate wrapper
    const wrapperCode = generateWrapper({
      componentName: "FancyCard",
      importPath: "@/components/proto/fancy-card",
      catalog: registryItem.catalog,
    });

    // Verify wrapper structure
    expect(wrapperCode).toContain('"use client"');
    expect(wrapperCode).toContain(
      'import { FancyCard } from "@/components/proto/fancy-card"',
    );
    expect(wrapperCode).toContain("export function FancyCardWrapper(");
    expect(wrapperCode).toContain("{ props, emit, children }");
    expect(wrapperCode).toContain("title={props.title}");
    expect(wrapperCode).toContain("subtitle={props.subtitle}");
    expect(wrapperCode).toContain("variant={props.variant}");
    expect(wrapperCode).toContain('onClick={() => emit("click")}');
    expect(wrapperCode).toContain('onFocus={() => emit("focus")}');
    expect(wrapperCode).toContain("{children}");
    expect(wrapperCode).toContain("</FancyCard>");

    // Write wrapper to disk
    const wrapperDir = path.join(tmpDir, "lib", "compose", "wrappers");
    fs.mkdirSync(wrapperDir, { recursive: true });
    const wrapperPath = path.join(wrapperDir, "fancy-card-wrapper.tsx");
    fs.writeFileSync(wrapperPath, wrapperCode, "utf-8");
    expect(fs.existsSync(wrapperPath)).toBe(true);

    // Step 2: Generate catalog entry and merge
    const catalogEntry: CatalogEntry = {
      componentName: "FancyCard",
      description: registryItem.description,
      props: registryItem.catalog.props,
      events: registryItem.catalog.events,
      slots: registryItem.catalog.slots,
      example: registryItem.catalog.example,
    };

    const catalogCode = mergeCatalogFile("", catalogEntry);

    // Write catalog to disk
    const catalogPath = path.join(tmpDir, "lib", "prototyper-catalog.ts");
    fs.writeFileSync(catalogPath, catalogCode, "utf-8");
    expect(fs.existsSync(catalogPath)).toBe(true);

    // Verify catalog content
    const catalogContent = fs.readFileSync(catalogPath, "utf-8");
    expect(catalogContent).toContain("export const catalog = {");
    expect(catalogContent).toContain("FancyCard: {");
    expect(catalogContent).toContain("z.object({");
  });

  // -----------------------------------------------------------------------
  // Multiple components merged sequentially
  // -----------------------------------------------------------------------
  it("merges multiple components into the same catalog file", () => {
    const components = [
      {
        componentName: "Button",
        description: "A button",
        props: {
          type: "object",
          properties: { label: { type: "string" } },
          required: ["label"],
        },
        events: ["click"],
        slots: [],
        example: { label: "Click" },
      },
      {
        componentName: "Card",
        description: "A card",
        props: {
          type: "object",
          properties: { title: { type: "string" } },
          required: ["title"],
        },
        events: [],
        slots: ["content"],
        example: { title: "Hello" },
      },
      {
        componentName: "Alert",
        description: "An alert",
        props: {
          type: "object",
          properties: { message: { type: "string" } },
          required: ["message"],
        },
        events: ["dismiss"],
        slots: [],
        example: { message: "Warning" },
      },
    ] satisfies CatalogEntry[];

    // Merge sequentially
    let catalogContent = "";
    for (const entry of components) {
      catalogContent = mergeCatalogFile(catalogContent, entry);
    }

    // All three should be present
    expect(catalogContent).toContain("Alert: {");
    expect(catalogContent).toContain("Button: {");
    expect(catalogContent).toContain("Card: {");

    // Should be alphabetically sorted
    const alertIdx = catalogContent.indexOf("Alert:");
    const buttonIdx = catalogContent.indexOf("Button:");
    const cardIdx = catalogContent.indexOf("Card:");
    expect(alertIdx).toBeLessThan(buttonIdx);
    expect(buttonIdx).toBeLessThan(cardIdx);
  });

  // -----------------------------------------------------------------------
  // Wrapper file has correct import structure
  // -----------------------------------------------------------------------
  it("wrapper file uses correct import paths and type annotations", () => {
    const wrapperCode = generateWrapper({
      componentName: "NumberField",
      importPath: "@/components/proto/number-field",
      catalog: {
        props: {
          type: "object",
          properties: {
            value: { type: "number" },
            min: { type: "number" },
            max: { type: "number" },
          },
          required: ["value"],
        },
        events: ["change"],
        slots: [],
        example: { value: 0, min: 0, max: 100 },
      },
    });

    // Check imports
    const lines = wrapperCode.split("\n");
    expect(lines[0]).toBe('"use client"');
    expect(lines[2]).toBe(
      'import { NumberField } from "@/components/proto/number-field"',
    );
    expect(lines[3]).toBe(
      'import type { RenderProps, EmitFn } from "@prototyperco/compose/react"',
    );

    // Check function signature includes RenderProps type
    expect(wrapperCode).toContain(": RenderProps)");
  });

  // -----------------------------------------------------------------------
  // Catalog file updated with new entry on second merge
  // -----------------------------------------------------------------------
  it("updates catalog file on disk with subsequent merges", () => {
    const catalogPath = path.join(tmpDir, "catalog.ts");

    // First merge
    const first: CatalogEntry = {
      componentName: "Button",
      description: "A button",
      props: {
        type: "object",
        properties: { label: { type: "string" } },
      },
      events: [],
      slots: [],
      example: { label: "Click" },
    };
    const firstContent = mergeCatalogFile("", first);
    fs.writeFileSync(catalogPath, firstContent, "utf-8");

    // Second merge — read existing and add
    const existing = fs.readFileSync(catalogPath, "utf-8");
    const second: CatalogEntry = {
      componentName: "Input",
      description: "An input field",
      props: {
        type: "object",
        properties: {
          placeholder: { type: "string" },
          value: { type: "string" },
        },
      },
      events: ["change", "focus"],
      slots: [],
      example: { placeholder: "Type here" },
    };
    const merged = mergeCatalogFile(existing, second);
    fs.writeFileSync(catalogPath, merged, "utf-8");

    // Final file should have both entries
    const final = fs.readFileSync(catalogPath, "utf-8");
    expect(final).toContain("Button: {");
    expect(final).toContain("Input: {");
  });
});
