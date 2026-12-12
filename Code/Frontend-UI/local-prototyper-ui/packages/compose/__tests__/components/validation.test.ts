import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { validateRegistry } from "../../src/components/index";

describe("validateRegistry", () => {
  let warnSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    warnSpy.mockRestore();
  });

  it("catches missing renderer for a catalog component", () => {
    const mockCatalog = {
      componentNames: () => ["Button", "Card", "MissingComponent"],
      components: {
        Button: { props: {}, description: "" },
        Card: { props: {}, description: "" },
        MissingComponent: { props: {}, description: "" },
      },
    } as any;

    const registry = {
      Button: () => null,
      Card: () => null,
    } as any;

    const result = validateRegistry(registry, mockCatalog);
    expect(result.missingRenderers).toContain("MissingComponent");
    expect(result.extraRenderers).toEqual([]);
    expect(warnSpy).toHaveBeenCalledWith(
      expect.stringContaining("MissingComponent"),
    );
  });

  it("catches extra renderer not in catalog", () => {
    const mockCatalog = {
      componentNames: () => ["Button"],
      components: {
        Button: { props: {}, description: "" },
      },
    } as any;

    const registry = {
      Button: () => null,
      ExtraWidget: () => null,
    } as any;

    const result = validateRegistry(registry, mockCatalog);
    expect(result.missingRenderers).toEqual([]);
    expect(result.extraRenderers).toContain("ExtraWidget");
    expect(warnSpy).toHaveBeenCalledWith(
      expect.stringContaining("ExtraWidget"),
    );
  });

  it("passes when all components are registered", () => {
    const mockCatalog = {
      componentNames: () => ["Button", "Card"],
      components: {
        Button: { props: {}, description: "" },
        Card: { props: {}, description: "" },
      },
    } as any;

    const registry = {
      Button: () => null,
      Card: () => null,
    } as any;

    const result = validateRegistry(registry, mockCatalog);
    expect(result.missingRenderers).toEqual([]);
    expect(result.extraRenderers).toEqual([]);
    expect(warnSpy).not.toHaveBeenCalled();
  });
});
