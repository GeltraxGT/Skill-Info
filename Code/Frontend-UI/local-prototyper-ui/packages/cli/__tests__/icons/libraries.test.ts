import { describe, it, expect } from "vitest";
import {
  ICON_LIBRARIES,
  ICON_LIBRARY_NAMES,
  DEFAULT_ICON_LIBRARY,
} from "../../src/icons/index.js";

describe("icon libraries", () => {
  it("has 5 icon libraries defined", () => {
    expect(ICON_LIBRARY_NAMES).toHaveLength(5);
    expect(ICON_LIBRARY_NAMES).toContain("lucide");
    expect(ICON_LIBRARY_NAMES).toContain("tabler");
    expect(ICON_LIBRARY_NAMES).toContain("phosphor");
    expect(ICON_LIBRARY_NAMES).toContain("heroicons");
    expect(ICON_LIBRARY_NAMES).toContain("remix");
  });

  it("defaults to lucide", () => {
    expect(DEFAULT_ICON_LIBRARY).toBe("lucide");
  });

  const CANONICAL_ICONS = [
    "X",
    "Check",
    "ChevronDown",
    "ChevronUp",
    "ChevronRight",
    "Search",
    "Plus",
    "Minus",
    "Eye",
    "EyeOff",
  ];

  for (const libName of ICON_LIBRARY_NAMES) {
    describe(libName, () => {
      const lib = ICON_LIBRARIES[libName];

      it("has a non-empty name and displayName", () => {
        expect(lib.name).toBe(libName);
        expect(lib.displayName.length).toBeGreaterThan(0);
      });

      it("has at least one npm package", () => {
        expect(lib.packages.length).toBeGreaterThanOrEqual(1);
        for (const pkg of lib.packages) {
          expect(pkg.length).toBeGreaterThan(0);
        }
      });

      it("has a valid import template with {icon} placeholder", () => {
        expect(lib.importTemplate).toContain("{icon}");
        expect(lib.importTemplate).toContain("import");
        expect(lib.importTemplate).toContain("from");
      });

      it("has mappings for all canonical icons", () => {
        for (const icon of CANONICAL_ICONS) {
          expect(lib.iconMap[icon]).toBeDefined();
          expect(typeof lib.iconMap[icon]).toBe("string");
          expect(lib.iconMap[icon].length).toBeGreaterThan(0);
        }
      });
    });
  }
});
