import { describe, it, expect, beforeEach } from "vitest";
import {
  TEMPLATES,
  TEMPLATE_NAMES,
  DEFAULT_TEMPLATE,
  type FrameworkTemplate,
} from "../src/templates/index.js";

describe("templates", () => {
  it("exports 4 templates", () => {
    expect(TEMPLATE_NAMES).toHaveLength(4);
    expect(TEMPLATE_NAMES).toEqual(
      expect.arrayContaining(["nextjs", "vite", "remix", "astro"]),
    );
  });

  it("default template is nextjs", () => {
    expect(DEFAULT_TEMPLATE).toBe("nextjs");
    expect(TEMPLATES[DEFAULT_TEMPLATE]).toBeDefined();
  });

  describe.each(TEMPLATE_NAMES)("template: %s", (name) => {
    let template: FrameworkTemplate;

    beforeEach(() => {
      template = TEMPLATES[name];
    });

    it("has a valid name matching the key", () => {
      expect(template.name).toBe(name);
    });

    it("has required string fields", () => {
      expect(typeof template.displayName).toBe("string");
      expect(template.displayName.length).toBeGreaterThan(0);
      expect(typeof template.description).toBe("string");
      expect(template.description.length).toBeGreaterThan(0);
    });

    it("has a scaffoldCommand containing {name} placeholder", () => {
      expect(Array.isArray(template.scaffoldCommand)).toBe(true);
      expect(template.scaffoldCommand.length).toBeGreaterThan(0);
      expect(template.scaffoldCommand).toContain("{name}");
    });

    it("has extraDeps as an array", () => {
      expect(Array.isArray(template.extraDeps)).toBe(true);
    });

    it("has valid extra dependency names", () => {
      for (const dep of template.extraDeps) {
        // Valid npm package names: scoped or unscoped
        expect(dep).toMatch(/^(@[\w-]+\/)?[\w][\w.-]*$/);
      }
    });

    it("has paths with relative paths (no leading /)", () => {
      expect(template.paths.globalsCss).toBeDefined();
      expect(template.paths.componentsDir).toBeDefined();
      expect(template.paths.libDir).toBeDefined();

      expect(template.paths.globalsCss).not.toMatch(/^\//);
      expect(template.paths.componentsDir).not.toMatch(/^\//);
      expect(template.paths.libDir).not.toMatch(/^\//);
    });

    it("has postSetup as an array with correct step types", () => {
      expect(Array.isArray(template.postSetup)).toBe(true);
      for (const step of template.postSetup) {
        expect(["write-file", "modify-file", "run-command"]).toContain(
          step.type,
        );
        expect(typeof step.description).toBe("string");
        expect(step.description.length).toBeGreaterThan(0);

        if (step.type === "write-file") {
          expect(typeof step.path).toBe("string");
          expect(step.content).toBeDefined();
        }
        if (step.type === "run-command") {
          expect(Array.isArray(step.command)).toBe(true);
          expect(step.command!.length).toBeGreaterThan(0);
        }
      }
    });
  });

  it("template names are valid identifiers (alphanumeric, no spaces)", () => {
    for (const name of TEMPLATE_NAMES) {
      expect(name).toMatch(/^[a-z][a-z0-9-]*$/);
    }
  });
});
