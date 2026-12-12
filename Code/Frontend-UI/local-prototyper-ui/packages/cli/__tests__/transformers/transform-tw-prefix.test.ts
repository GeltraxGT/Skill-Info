import { describe, it, expect } from "vitest";
import { transformTwPrefix } from "../../src/transformers/transform-tw-prefix.js";

describe("transformTwPrefix", () => {
  it("returns empty string unchanged", () => {
    expect(transformTwPrefix({ source: "", prefix: "tw-" })).toBe("");
  });

  it("returns source unchanged when prefix is empty", () => {
    const source = `<div className="flex items-center" />`;
    expect(transformTwPrefix({ source, prefix: "" })).toBe(source);
  });

  it("prefixes simple utility classes", () => {
    const source = `<div className="flex items-center gap-2" />`;
    const result = transformTwPrefix({ source, prefix: "tw-" });
    expect(result).toContain("tw-flex");
    expect(result).toContain("tw-items-center");
    expect(result).toContain("tw-gap-2");
  });

  it("prefixes classes with hover modifier", () => {
    const source = `<div className="hover:bg-accent" />`;
    const result = transformTwPrefix({ source, prefix: "tw-" });
    expect(result).toContain("hover:tw-bg-accent");
  });

  it("prefixes classes with responsive modifier", () => {
    const source = `<div className="md:flex lg:hidden" />`;
    const result = transformTwPrefix({ source, prefix: "tw-" });
    expect(result).toContain("md:tw-flex");
    expect(result).toContain("lg:tw-hidden");
  });

  it("prefixes classes with stacked modifiers", () => {
    const source = `<div className="md:hover:bg-accent" />`;
    const result = transformTwPrefix({ source, prefix: "tw-" });
    expect(result).toContain("md:hover:tw-bg-accent");
  });

  it("does NOT prefix arbitrary value classes", () => {
    const source = `<div className="[color:red] flex" />`;
    const result = transformTwPrefix({ source, prefix: "tw-" });
    expect(result).toContain("[color:red]");
    expect(result).toContain("tw-flex");
  });

  it("does NOT prefix classes with bracket notation", () => {
    const source = `<div className="data-[state=open]:flex" />`;
    const result = transformTwPrefix({ source, prefix: "tw-" });
    expect(result).toContain("data-[state=open]:flex");
  });

  it("does NOT double-prefix already-prefixed classes", () => {
    const source = `<div className="tw-flex tw-p-4" />`;
    const result = transformTwPrefix({ source, prefix: "tw-" });
    expect(result).toContain("tw-flex");
    expect(result).toContain("tw-p-4");
    expect(result).not.toContain("tw-tw-");
  });

  it("handles negative values", () => {
    const source = `<div className="-ml-4 -mt-2" />`;
    const result = transformTwPrefix({ source, prefix: "tw-" });
    expect(result).toContain("-tw-ml-4");
    expect(result).toContain("-tw-mt-2");
  });

  it("handles negative values with modifiers", () => {
    const source = `<div className="md:-ml-4" />`;
    const result = transformTwPrefix({ source, prefix: "tw-" });
    expect(result).toContain("md:-tw-ml-4");
  });

  it("handles template literal className", () => {
    const source = "<div className={`flex p-4`} />";
    const result = transformTwPrefix({ source, prefix: "tw-" });
    expect(result).toContain("tw-flex");
    expect(result).toContain("tw-p-4");
  });

  it("handles single-quoted className", () => {
    const source = `<div className='flex gap-2' />`;
    const result = transformTwPrefix({ source, prefix: "tw-" });
    expect(result).toContain("tw-flex");
    expect(result).toContain("tw-gap-2");
  });

  it("handles cn() calls", () => {
    const source = `cn("flex gap-2", isActive && "bg-accent")`;
    const result = transformTwPrefix({ source, prefix: "tw-" });
    expect(result).toContain('"tw-flex tw-gap-2"');
    expect(result).toContain('"tw-bg-accent"');
  });

  it("handles various prefix formats", () => {
    const source = `<div className="flex p-4" />`;
    const result = transformTwPrefix({ source, prefix: "proto-" });
    expect(result).toContain("proto-flex");
    expect(result).toContain("proto-p-4");
  });

  it("preserves source with no className attributes", () => {
    const source = `const x = "flex items-center";\nfunction foo() {}`;
    const result = transformTwPrefix({ source, prefix: "tw-" });
    expect(result).toBe(source);
  });
});
