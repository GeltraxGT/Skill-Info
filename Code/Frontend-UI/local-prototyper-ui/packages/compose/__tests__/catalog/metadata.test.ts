import { describe, it, expect } from "vitest";
import { catalog } from "../../src/components/catalog.generated";
import { buildSystemPrompt } from "../../src/catalog";
import type {
  EventDefinition,
  UsageContext,
  CompoundStructure,
} from "../../src/catalog";

const componentNames = catalog.componentNames();
const components = catalog.components;

// ---------------------------------------------------------------------------
// M2.2 — All components have usageContext
// ---------------------------------------------------------------------------

describe("usageContext", () => {
  it("all components have usageContext with whenToUse", () => {
    for (const name of componentNames) {
      const def = components[name]!;
      expect(def.usageContext, `${name} missing usageContext`).toBeDefined();
      expect(
        def.usageContext!.whenToUse,
        `${name} missing usageContext.whenToUse`,
      ).toBeTruthy();
    }
  });

  it("container components are marked as isContainer", () => {
    const expectedContainers = [
      "Card",
      "Dialog",
      "Drawer",
      "Form",
      "Tabs",
      "Accordion",
      "ScrollArea",
      "Collapsible",
    ];
    for (const name of expectedContainers) {
      const def = components[name];
      expect(def, `${name} not found in catalog`).toBeDefined();
      expect(
        def!.usageContext?.isContainer,
        `${name} should be marked as isContainer`,
      ).toBe(true);
    }
  });

  it("key components have compositionHints", () => {
    const keyComponents = [
      "Button",
      "Input",
      "Card",
      "Dialog",
      "Form",
      "Select",
    ];
    for (const name of keyComponents) {
      const def = components[name]!;
      expect(
        def.usageContext?.compositionHints,
        `${name} missing compositionHints`,
      ).toBeDefined();
      expect(
        def.usageContext!.compositionHints!.length,
        `${name} compositionHints should be non-empty`,
      ).toBeGreaterThan(0);
    }
  });
});

// ---------------------------------------------------------------------------
// M2.3 — All events have payloads
// ---------------------------------------------------------------------------

describe("event payloads", () => {
  it("all components with events use structured EventDefinition format", () => {
    for (const name of componentNames) {
      const def = components[name]!;
      if (!def.events || def.events.length === 0) continue;

      for (const event of def.events) {
        expect(typeof event, `${name} has legacy string event format`).toBe(
          "object",
        );
        const structured = event as EventDefinition;
        expect(structured.name, `${name} event missing name`).toBeTruthy();
        expect(
          structured.description,
          `${name}.${structured.name} event missing description`,
        ).toBeTruthy();
        expect(
          structured.payload,
          `${name}.${structured.name} event missing payload`,
        ).toBeDefined();
      }
    }
  });

  it("specific event payloads are correct", () => {
    const buttonEvents = components.Button!.events as EventDefinition[];
    const pressEvent = buttonEvents.find((e) => e.name === "press");
    expect(pressEvent).toBeDefined();
    expect(pressEvent!.payload).toBe("{}");

    const inputEvents = components.Input!.events as EventDefinition[];
    const changeEvent = inputEvents.find((e) => e.name === "change");
    expect(changeEvent).toBeDefined();
    expect(changeEvent!.payload).toContain("value");

    const checkboxEvents = components.Checkbox!.events as EventDefinition[];
    const cbChange = checkboxEvents.find((e) => e.name === "change");
    expect(cbChange).toBeDefined();
    expect(cbChange!.payload).toContain("checked");

    const sliderEvents = components.Slider!.events as EventDefinition[];
    const sliderChange = sliderEvents.find((e) => e.name === "change");
    expect(sliderChange).toBeDefined();
    expect(sliderChange!.payload).toContain("number");
  });
});

// ---------------------------------------------------------------------------
// M2.4 — All components have negativeGuidance
// ---------------------------------------------------------------------------

describe("negativeGuidance", () => {
  it("all components have negativeGuidance", () => {
    for (const name of componentNames) {
      const def = components[name]!;
      expect(
        def.negativeGuidance,
        `${name} missing negativeGuidance`,
      ).toBeTruthy();
    }
  });

  it("negativeGuidance contains actionable 'Do NOT' guidance", () => {
    for (const name of componentNames) {
      const def = components[name]!;
      expect(
        def.negativeGuidance!.toLowerCase(),
        `${name} negativeGuidance should contain 'not'`,
      ).toContain("not");
    }
  });
});

// ---------------------------------------------------------------------------
// M2.5 — Compound structures are valid
// ---------------------------------------------------------------------------

describe("compoundStructure", () => {
  const expectedCompound = [
    "Select",
    "Card",
    "Dialog",
    "Drawer",
    "Accordion",
    "Tabs",
    "Menu",
    "ContextMenu",
    "Form",
    "Field",
    "InputGroup",
    "NavigationMenu",
    "Toolbar",
  ];

  it("13 compound components have compoundStructure", () => {
    for (const name of expectedCompound) {
      const def = components[name];
      expect(def, `${name} not found in catalog`).toBeDefined();
      expect(
        def!.compoundStructure,
        `${name} missing compoundStructure`,
      ).toBeDefined();
    }
  });

  it("compound structures have valid fields", () => {
    for (const name of expectedCompound) {
      const cs = components[name]!.compoundStructure!;
      expect(
        cs.parent,
        `${name} compoundStructure missing parent`,
      ).toBeTruthy();
      expect(
        cs.example,
        `${name} compoundStructure missing example`,
      ).toBeTruthy();
      // Must have at least required or optional children
      const hasChildren =
        (cs.requiredChildren && cs.requiredChildren.length > 0) ||
        (cs.optionalChildren && cs.optionalChildren.length > 0);
      expect(
        hasChildren,
        `${name} compoundStructure must have at least some children`,
      ).toBe(true);
    }
  });

  it("compound structure examples contain JSX", () => {
    for (const name of expectedCompound) {
      const cs = components[name]!.compoundStructure!;
      expect(
        cs.example,
        `${name} compoundStructure example should contain JSX`,
      ).toMatch(/<\w+/);
    }
  });
});

// ---------------------------------------------------------------------------
// M2.6 — Prompt includes new metadata fields
// ---------------------------------------------------------------------------

describe("prompt generation with enriched metadata", () => {
  it("prompt includes usageContext.whenToUse", () => {
    const prompt = buildSystemPrompt(catalog);
    // At least some component should have "When:" in the prompt
    expect(prompt).toContain("When:");
  });

  it("prompt includes structured event payloads", () => {
    const prompt = buildSystemPrompt(catalog);
    // Structured events show as name(payload) format
    expect(prompt).toContain("press({})");
  });

  it("prompt includes compound structure info", () => {
    const prompt = buildSystemPrompt(catalog);
    expect(prompt).toContain("Structure:");
    expect(prompt).toContain("Example:");
  });

  it("prompt includes negativeGuidance for some components (rotation)", () => {
    const prompt = buildSystemPrompt(catalog);
    const doNotCount = (prompt.match(/Do NOT:/g) || []).length;
    // Should have some but not all (rotation limits to 10)
    expect(doNotCount).toBeGreaterThan(0);
    expect(doNotCount).toBeLessThanOrEqual(10);
  });

  it("prompt stays under reasonable size", () => {
    const prompt = buildSystemPrompt(catalog);
    // Rough token estimate: ~4 chars per token
    const estimatedTokens = prompt.length / 4;
    expect(estimatedTokens).toBeLessThan(11000);
  });
});
