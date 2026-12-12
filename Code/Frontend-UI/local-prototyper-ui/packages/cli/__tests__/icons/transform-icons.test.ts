import { describe, it, expect } from "vitest";
import { transformIcons } from "../../src/transformers/transform-icons.js";

describe("transformIcons", () => {
  it("returns source unchanged when target is lucide", () => {
    const source = `import { X, Check } from "lucide-react";\n<X />\n`;
    const result = transformIcons({ source, library: "lucide" });
    expect(result).toBe(source);
  });

  it("returns source unchanged when library is unknown", () => {
    const source = `import { X } from "lucide-react";\n`;
    const result = transformIcons({ source, library: "nonexistent" });
    expect(result).toBe(source);
  });

  it("returns source unchanged when no lucide imports exist", () => {
    const source = `import { useState } from "react";\nconst x = 1;\n`;
    const result = transformIcons({ source, library: "tabler" });
    expect(result).toBe(source);
  });

  describe("lucide -> tabler", () => {
    it("transforms a single icon import and usage", () => {
      const source = [
        'import { X } from "lucide-react";',
        "",
        "function Close() {",
        "  return <X className='w-4' />;",
        "}",
      ].join("\n");

      const result = transformIcons({ source, library: "tabler" });
      expect(result).toContain("@tabler/icons-react");
      expect(result).toContain("IconX");
      expect(result).not.toContain("lucide-react");
      expect(result).toContain("<IconX");
    });

    it("transforms multiple icon imports", () => {
      const source = [
        'import { X, Check, ChevronDown } from "lucide-react";',
        "",
        "function Icons() {",
        "  return (",
        "    <>",
        "      <X />",
        "      <Check />",
        "      <ChevronDown />",
        "    </>",
        "  );",
        "}",
      ].join("\n");

      const result = transformIcons({ source, library: "tabler" });
      expect(result).toContain("IconX");
      expect(result).toContain("IconCheck");
      expect(result).toContain("IconChevronDown");
      expect(result).toContain("@tabler/icons-react");
      expect(result).not.toContain("lucide-react");
    });
  });

  describe("lucide -> phosphor", () => {
    it("transforms icons with different names", () => {
      const source = [
        'import { ChevronDown, EyeOff, Search } from "lucide-react";',
        "",
        "function Demo() {",
        "  return (",
        "    <>",
        "      <ChevronDown />",
        "      <EyeOff />",
        "      <Search />",
        "    </>",
        "  );",
        "}",
      ].join("\n");

      const result = transformIcons({ source, library: "phosphor" });
      expect(result).toContain("CaretDown");
      expect(result).toContain("EyeSlash");
      expect(result).toContain("MagnifyingGlass");
      expect(result).toContain("@phosphor-icons/react");
      expect(result).not.toContain("ChevronDown");
      expect(result).not.toContain("EyeOff");
      expect(result).not.toContain("Search");
    });
  });

  describe("lucide -> heroicons", () => {
    it("transforms to heroicons 24/outline path", () => {
      const source =
        'import { X, Check } from "lucide-react";\n<X /><Check />\n';
      const result = transformIcons({ source, library: "heroicons" });
      expect(result).toContain("@heroicons/react/24/outline");
      expect(result).toContain("XMarkIcon");
      expect(result).toContain("CheckIcon");
    });
  });

  describe("lucide -> remix", () => {
    it("transforms to remix icon names", () => {
      const source =
        'import { Plus, Minus } from "lucide-react";\n<Plus /><Minus />\n';
      const result = transformIcons({ source, library: "remix" });
      expect(result).toContain("@remixicon/react");
      expect(result).toContain("RiAddLine");
      expect(result).toContain("RiSubtractLine");
    });
  });

  describe("unknown icons", () => {
    it("preserves lucide import for unmapped icons with a TODO comment", () => {
      const source = [
        'import { X, SomeUnknownIcon } from "lucide-react";',
        "",
        "<X /><SomeUnknownIcon />",
      ].join("\n");

      const result = transformIcons({ source, library: "tabler" });
      // Mapped icon should use tabler
      expect(result).toContain("IconX");
      expect(result).toContain("@tabler/icons-react");
      // Unknown icon should keep lucide import
      expect(result).toContain("lucide-react");
      expect(result).toContain("SomeUnknownIcon");
      expect(result).toContain("TODO");
    });
  });

  describe("JSX usage replacement", () => {
    it("replaces opening tags", () => {
      const source = [
        'import { ChevronDown } from "lucide-react";',
        '<ChevronDown className="w-4 h-4" />',
      ].join("\n");

      const result = transformIcons({ source, library: "tabler" });
      expect(result).toContain("<IconChevronDown");
      expect(result).not.toContain("<ChevronDown");
    });

    it("replaces closing tags", () => {
      const source = [
        'import { Check } from "lucide-react";',
        "<Check>text</Check>",
      ].join("\n");

      const result = transformIcons({ source, library: "tabler" });
      expect(result).toContain("</IconCheck>");
      expect(result).not.toContain("</Check>");
    });

    it("does not replace non-JSX identifiers that happen to match", () => {
      const source = [
        'import { X } from "lucide-react";',
        "const closeIcon = X;", // This is a reference, not JSX
        "<X />",
      ].join("\n");

      const result = transformIcons({ source, library: "tabler" });
      // JSX should be replaced
      expect(result).toContain("<IconX");
    });
  });

  describe("multiple import statements", () => {
    it("handles multiple separate lucide import lines", () => {
      const source = [
        'import { X } from "lucide-react";',
        'import { Check } from "lucide-react";',
        "",
        "<X /><Check />",
      ].join("\n");

      const result = transformIcons({ source, library: "tabler" });
      expect(result).toContain("IconX");
      expect(result).toContain("IconCheck");
      expect(result).not.toContain("lucide-react");
    });
  });
});
