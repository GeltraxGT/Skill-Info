import { describe, it, expect } from "vitest";
import { transformRtl } from "../../src/transformers/transform-rtl.js";

describe("transformRtl", () => {
  it("returns empty string unchanged", () => {
    expect(transformRtl("")).toBe("");
  });

  it("returns source unchanged when no className attributes exist", () => {
    const source = `const x = 1;\nfunction foo() {}`;
    expect(transformRtl(source)).toBe(source);
  });

  // Margin mappings
  it("maps ml- to ms-", () => {
    const source = `<div className="ml-4" />`;
    expect(transformRtl(source)).toContain("ms-4");
    expect(transformRtl(source)).not.toContain("ml-4");
  });

  it("maps mr- to me-", () => {
    const source = `<div className="mr-2" />`;
    expect(transformRtl(source)).toContain("me-2");
    expect(transformRtl(source)).not.toContain("mr-2");
  });

  // Padding mappings
  it("maps pl- to ps-", () => {
    const source = `<div className="pl-6" />`;
    expect(transformRtl(source)).toContain("ps-6");
  });

  it("maps pr- to pe-", () => {
    const source = `<div className="pr-3" />`;
    expect(transformRtl(source)).toContain("pe-3");
  });

  // Positioning
  it("maps left- to start-", () => {
    const source = `<div className="left-0" />`;
    expect(transformRtl(source)).toContain("start-0");
  });

  it("maps right- to end-", () => {
    const source = `<div className="right-4" />`;
    expect(transformRtl(source)).toContain("end-4");
  });

  // Border radius
  it("maps rounded-l to rounded-s", () => {
    const source = `<div className="rounded-l" />`;
    expect(transformRtl(source)).toContain("rounded-s");
    expect(transformRtl(source)).not.toContain("rounded-l");
  });

  it("maps rounded-r to rounded-e", () => {
    const source = `<div className="rounded-r" />`;
    expect(transformRtl(source)).toContain("rounded-e");
  });

  it("maps rounded-l-md to rounded-s-md", () => {
    const source = `<div className="rounded-l-md" />`;
    expect(transformRtl(source)).toContain("rounded-s-md");
  });

  it("maps rounded-tl to rounded-ss", () => {
    const source = `<div className="rounded-tl" />`;
    expect(transformRtl(source)).toContain("rounded-ss");
  });

  it("maps rounded-tr to rounded-se", () => {
    const source = `<div className="rounded-tr" />`;
    expect(transformRtl(source)).toContain("rounded-se");
  });

  it("maps rounded-bl to rounded-es", () => {
    const source = `<div className="rounded-bl" />`;
    expect(transformRtl(source)).toContain("rounded-es");
  });

  it("maps rounded-br to rounded-ee", () => {
    const source = `<div className="rounded-br" />`;
    expect(transformRtl(source)).toContain("rounded-ee");
  });

  it("maps rounded-tl-lg to rounded-ss-lg", () => {
    const source = `<div className="rounded-tl-lg" />`;
    expect(transformRtl(source)).toContain("rounded-ss-lg");
  });

  // Border
  it("maps border-l to border-s", () => {
    const source = `<div className="border-l" />`;
    expect(transformRtl(source)).toContain("border-s");
    expect(transformRtl(source)).not.toContain("border-l");
  });

  it("maps border-r-2 to border-e-2", () => {
    const source = `<div className="border-r-2" />`;
    expect(transformRtl(source)).toContain("border-e-2");
  });

  // Text alignment
  it("maps text-left to text-start", () => {
    const source = `<div className="text-left" />`;
    expect(transformRtl(source)).toContain("text-start");
    expect(transformRtl(source)).not.toContain("text-left");
  });

  it("maps text-right to text-end", () => {
    const source = `<div className="text-right" />`;
    expect(transformRtl(source)).toContain("text-end");
  });

  // Float
  it("maps float-left to float-start", () => {
    const source = `<div className="float-left" />`;
    expect(transformRtl(source)).toContain("float-start");
  });

  it("maps float-right to float-end", () => {
    const source = `<div className="float-right" />`;
    expect(transformRtl(source)).toContain("float-end");
  });

  // Scroll properties
  it("maps scroll-ml- to scroll-ms-", () => {
    const source = `<div className="scroll-ml-4" />`;
    expect(transformRtl(source)).toContain("scroll-ms-4");
  });

  it("maps scroll-pr- to scroll-pe-", () => {
    const source = `<div className="scroll-pr-8" />`;
    expect(transformRtl(source)).toContain("scroll-pe-8");
  });

  // With modifiers
  it("handles classes with responsive modifiers", () => {
    const source = `<div className="md:ml-4 lg:pr-6" />`;
    const result = transformRtl(source);
    expect(result).toContain("md:ms-4");
    expect(result).toContain("lg:pe-6");
  });

  it("handles classes with hover modifier", () => {
    const source = `<div className="hover:ml-2" />`;
    expect(transformRtl(source)).toContain("hover:ms-2");
  });

  it("handles stacked modifiers", () => {
    const source = `<div className="md:hover:ml-4" />`;
    expect(transformRtl(source)).toContain("md:hover:ms-4");
  });

  // Negative values
  it("handles negative margin values", () => {
    const source = `<div className="-ml-4" />`;
    expect(transformRtl(source)).toContain("-ms-4");
    expect(transformRtl(source)).not.toContain("-ml-4");
  });

  it("handles negative values with modifiers", () => {
    const source = `<div className="md:-mr-2" />`;
    expect(transformRtl(source)).toContain("md:-me-2");
  });

  // No change for already-logical
  it("does not change already-logical properties", () => {
    const source = `<div className="ms-4 me-2 ps-6 pe-3" />`;
    expect(transformRtl(source)).toContain("ms-4");
    expect(transformRtl(source)).toContain("me-2");
    expect(transformRtl(source)).toContain("ps-6");
    expect(transformRtl(source)).toContain("pe-3");
  });

  it("does not change non-directional classes", () => {
    const source = `<div className="flex items-center gap-2 p-4 m-2 rounded-lg" />`;
    expect(transformRtl(source)).toBe(source);
  });

  // cn() calls
  it("handles cn() calls", () => {
    const source = `cn("ml-4 pr-2", isActive && "text-left")`;
    const result = transformRtl(source);
    expect(result).toContain('"ms-4 pe-2"');
    expect(result).toContain('"text-start"');
  });

  // Template literals
  it("handles template literal className", () => {
    const source = "<div className={`ml-4 mr-2`} />";
    const result = transformRtl(source);
    expect(result).toContain("ms-4");
    expect(result).toContain("me-2");
  });

  // Mixed classes
  it("transforms only directional classes in a mixed string", () => {
    const source = `<div className="flex ml-4 items-center pr-2 gap-2" />`;
    const result = transformRtl(source);
    expect(result).toContain("flex");
    expect(result).toContain("ms-4");
    expect(result).toContain("items-center");
    expect(result).toContain("pe-2");
    expect(result).toContain("gap-2");
  });
});
