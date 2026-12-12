import { describe, expect, it } from "vitest";
import { defineToolcraft } from "../../../schema/define-toolcraft";
import { createProductBaseFixture } from "../../../schema/resolve-toolcraft-product-definition.test-support";
import { createToolcraftState } from "../../../composition/public-state";
import { imageExportModule } from "../image-export/image-export-module";
import { masksModule } from "./masks-module";
import { evaluateToolcraftMasks } from "./core/geometry";
import { getToolcraftMasksCoverage } from "./core/coverage";
import { createToolcraftWebGLMaskUniforms } from "./rendering/webgl-mask";
import { toolcraftMaskTargets, type ToolcraftMaskItem } from "./contracts";

const reference = { x: -200, y: 10, width: 800, height: 400 };
const item: ToolcraftMaskItem = { id: "a", position: { x: 0, y: 0 }, radius: 25, stretch: 2, rotation: 0, feather: 20, opacity: 100, enabled: true, edgeMetric: "ellipse-distance" };
const values = (items: readonly ToolcraftMaskItem[] = [item], enabled = true) => ({ [toolcraftMaskTargets.items]: items, [toolcraftMaskTargets.apply]: enabled });

describe("masks module", () => {
  it("contributes only when selected, in its product slot before artifact settings", () => {
    const absent = defineToolcraft({ base: createProductBaseFixture(), modules: [imageExportModule()] });
    expect(JSON.stringify(absent)).not.toContain("masks.items");
    const present = defineToolcraft({ base: createProductBaseFixture(), modules: [imageExportModule(), masksModule({ spatialFields: "read-only" })] });
    const sections = present.panels.controls!.sections;
    expect(sections.findIndex(section => section.id === "runtime.masks")).toBeLessThan(sections.findIndex(section => section.id === "runtime.image-export"));
    const controls = sections.find(section => section.id === "runtime.masks")!.controls;
    expect(controls.items).toMatchObject({ identityField: "id", hardMaxItems: 16, itemControls: { position: { disabled: true }, radius: { disabled: true }, feather: { type: "slider" } } });
    expect(controls.show?.disabled).toBe(true);
    const state = createToolcraftState(present);
    expect(state.values[toolcraftMaskTargets.items]).toEqual([]);
    expect(state.values[toolcraftMaskTargets.apply]).toBe(false);
    expect(state.values[toolcraftMaskTargets.selection]).toBeNull();
  });

  it("enables guides only when their canvas binding is declared", () => {
    const schema = defineToolcraft({ base: createProductBaseFixture(), modules: [masksModule({ guideSurface: "canvas" })] });
    expect(schema.panels.controls?.sections.find(section => section.id === "runtime.masks")?.controls.show?.disabled).toBe(false);
  });

  it("evaluates once in stable local CSS coordinates without a view or finite clip dependency", () => {
    const evaluated = evaluateToolcraftMasks(values(), reference);
    expect(evaluated.items[0]).toMatchObject({ center: { x: 200, y: 210 }, radiusX: 100, radiusY: 200, edge: { width: 20, metric: "ellipse-distance" } });
    expect(evaluateToolcraftMasks(values([{ ...item, position: { x: -1, y: 1 } }]), reference).items[0]?.center).toEqual({ x: -200, y: 10 });
    expect(() => evaluateToolcraftMasks(values(), { ...reference, width: 0 })).toThrow(/reference frame/);
    expect(() => evaluateToolcraftMasks(values(Array.from({ length: 17 }, (_, index) => ({ ...item, id: String(index) }))), reference)).toThrow(/16/);
  });

  it("matches distance and normalized-radius edge semantics, opacity, rotation and identity union", () => {
    const distance = evaluateToolcraftMasks(values(), reference);
    const normalized = evaluateToolcraftMasks(values([{ ...item, edgeMetric: "normalized-radius" }]), reference);
    const edge = { x: 200, y: 410 };
    expect(getToolcraftMasksCoverage(distance, edge)).toBeCloseTo(0.5);
    expect(getToolcraftMasksCoverage(normalized, edge)).toBeCloseTo(0.5);
    expect(getToolcraftMasksCoverage(distance, { ...edge, y: 430 })).toBeCloseTo(0);
    expect(getToolcraftMasksCoverage(normalized, { ...edge, y: 430 })).toBeCloseTo(0.15625);
    const rotated = evaluateToolcraftMasks(values([{ ...item, rotation: 90 }]), reference);
    expect(getToolcraftMasksCoverage(rotated, { x: 400, y: 210 })).toBeCloseTo(0.5);
    const double = evaluateToolcraftMasks(values([{ ...item, opacity: 50 }, { ...item, id: "b", opacity: 50 }]), reference);
    expect(getToolcraftMasksCoverage(double, { x: 200, y: 210 })).toBeCloseTo(0.75);
    for (const masks of [evaluateToolcraftMasks(values([]), reference), evaluateToolcraftMasks(values([{ ...item, enabled: false }]), reference), evaluateToolcraftMasks(values([item], false), reference)]) expect(getToolcraftMasksCoverage(masks, { x: 9000, y: 9000 })).toBe(1);
    const uniforms = createToolcraftWebGLMaskUniforms(normalized);
    expect([...uniforms.centers.slice(0, 2)]).toEqual([200, 210]);
    expect(uniforms.metrics[0]).toBe(1);
    expect(uniforms.count).toBe(1);
  });
  it("keeps distance feather scale-invariant at the maximum supported radius and stretch", () => {
    for (const scale of [0.001, 1, 1000]) {
      const masks = evaluateToolcraftMasks(values([{ ...item, radius: 1000, stretch: 100, feather: 20 }]), { x: 0, y: 0, width: 2000 * scale, height: 2000 * scale });
      const mask = masks.items[0]!;
      expect(mask.edge.width).toBe(4000 * scale);
      for (const [offset, expected] of [[-4000, 1], [-2000, 0.84375], [0, 0.5], [2000, 0.15625], [4000, 0]] as const) {
        expect(getToolcraftMasksCoverage(masks, { x: mask.center.x, y: mask.center.y + mask.radiusY + offset * scale })).toBeCloseTo(expected, 8);
      }
    }
  });

});

 it("rejects finite authored coordinates that overflow shared renderer geometry",()=>{
   for(const x of [1e38,1e308]) expect(()=>evaluateToolcraftMasks(values([{...item,position:{x,y:0}}]),reference)).toThrow(/Float32/);
   for (const height of [1e-300, 1e-40, 1e-30]) expect(()=>evaluateToolcraftMasks(values(),{...reference,height})).toThrow(/Float32/);
   const masks = evaluateToolcraftMasks(values(), reference);
   const direct = { ...masks, items: masks.items.map(mask => ({ ...mask, edge: { ...mask.edge, width: 1e-40 } })) };
   expect(() => createToolcraftWebGLMaskUniforms(direct)).toThrow(/Float32/);
   for(const x of [-1000,1000]) {
     const masks=evaluateToolcraftMasks(values([{...item,position:{x,y:0}}]),reference);
     expect([...createToolcraftWebGLMaskUniforms(masks).centers].every(Number.isFinite)).toBe(true);
     expect(Number.isFinite(getToolcraftMasksCoverage(masks,{x:0,y:0}))).toBe(true);
   }
 });
