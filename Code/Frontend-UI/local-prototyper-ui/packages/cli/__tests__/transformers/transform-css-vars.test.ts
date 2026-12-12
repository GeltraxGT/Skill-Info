import { describe, it, expect } from "vitest";
import { transformCssVars } from "../../src/transformers/transform-css-vars.js";

describe("transformCssVars", () => {
  it("returns empty string unchanged", () => {
    expect(transformCssVars({ source: "" })).toBe("");
  });

  it("returns source unchanged when no className attributes exist", () => {
    const source = `const x = 1;\nfunction foo() { return <div>hello</div>; }`;
    expect(transformCssVars({ source })).toBe(source);
  });

  it("replaces a single background class", () => {
    const source = `<div className="bg-white p-4" />`;
    const result = transformCssVars({ source });
    expect(result).toContain("bg-background");
    expect(result).not.toContain("bg-white");
    expect(result).toContain("p-4");
  });

  it("replaces multiple classes in one string", () => {
    const source = `<div className="bg-gray-50 text-gray-900 border-gray-200" />`;
    const result = transformCssVars({ source });
    expect(result).toContain("bg-surface");
    expect(result).toContain("text-foreground");
    expect(result).toContain("border-border");
  });

  it("replaces text color classes", () => {
    const source = `<span className="text-gray-500" />`;
    const result = transformCssVars({ source });
    expect(result).toContain("text-muted-foreground");
  });

  it("replaces destructive status classes", () => {
    const source = `<span className="bg-red-500 text-red-500" />`;
    const result = transformCssVars({ source });
    expect(result).toContain("bg-destructive");
    expect(result).toContain("text-destructive");
  });

  it("replaces success status classes", () => {
    const source = `<span className="bg-green-500 text-green-500" />`;
    const result = transformCssVars({ source });
    expect(result).toContain("bg-success");
    expect(result).toContain("text-success");
  });

  it("handles hover state mappings", () => {
    const source = `<div className="hover:bg-gray-100 p-2" />`;
    const result = transformCssVars({ source });
    expect(result).toContain("hover-only:hover:bg-accent");
    expect(result).not.toContain("hover:bg-gray-100");
  });

  it("removes empty focus ring replacements", () => {
    const source = `<input className="focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 px-2" />`;
    const result = transformCssVars({ source });
    expect(result).toContain("focus-visible:focus-ring");
    expect(result).toContain("px-2");
    // Empty replacements should not leave multiple spaces
    expect(result).not.toContain("  ");
  });

  it("handles template literal className", () => {
    const source = "<div className={`bg-white text-gray-900 p-4`} />";
    const result = transformCssVars({ source });
    expect(result).toContain("bg-background");
    expect(result).toContain("text-foreground");
  });

  it("handles single-quoted className", () => {
    const source = `<div className='bg-white text-gray-500' />`;
    const result = transformCssVars({ source });
    expect(result).toContain("bg-background");
    expect(result).toContain("text-muted-foreground");
  });

  it("handles cn() calls with double-quoted strings", () => {
    const source = `cn("bg-white p-4", isActive && "bg-gray-100")`;
    const result = transformCssVars({ source });
    expect(result).toContain('"bg-background p-4"');
    expect(result).toContain('"bg-surface-secondary"');
  });

  it("handles cn() calls with single-quoted strings", () => {
    const source = `cn('bg-white', 'text-gray-500')`;
    const result = transformCssVars({ source });
    expect(result).toContain("'bg-background'");
    expect(result).toContain("'text-muted-foreground'");
  });

  it("does not change unknown classes", () => {
    const source = `<div className="flex items-center gap-2 bg-purple-500" />`;
    const result = transformCssVars({ source });
    expect(result).toContain("flex");
    expect(result).toContain("items-center");
    expect(result).toContain("gap-2");
    expect(result).toContain("bg-purple-500");
  });

  it("handles slate color variants", () => {
    const source = `<div className="bg-slate-50 text-slate-900 border-slate-200" />`;
    const result = transformCssVars({ source });
    expect(result).toContain("bg-surface");
    expect(result).toContain("text-foreground");
    expect(result).toContain("border-border");
  });

  it("handles zinc color variants", () => {
    const source = `<div className="bg-zinc-50 text-zinc-900" />`;
    const result = transformCssVars({ source });
    expect(result).toContain("bg-surface");
    expect(result).toContain("text-foreground");
  });

  it("handles dark mode variant classes", () => {
    const source = `<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100" />`;
    const result = transformCssVars({ source });
    expect(result).toContain("bg-background");
    expect(result).toContain("dark:bg-background");
    expect(result).toContain("text-foreground");
    expect(result).toContain("dark:text-foreground");
  });

  it("handles multiple className attributes in one source", () => {
    const source = [
      '<div className="bg-white">',
      '  <span className="text-gray-500">text</span>',
      "</div>",
    ].join("\n");
    const result = transformCssVars({ source });
    expect(result).toContain("bg-background");
    expect(result).toContain("text-muted-foreground");
  });

  it("preserves non-color classes alongside replacements", () => {
    const source = `<div className="bg-white flex items-center rounded-lg shadow-md" />`;
    const result = transformCssVars({ source });
    expect(result).toContain("bg-background");
    expect(result).toContain("flex");
    expect(result).toContain("items-center");
    expect(result).toContain("rounded-lg");
    expect(result).toContain("shadow-md");
  });
});
