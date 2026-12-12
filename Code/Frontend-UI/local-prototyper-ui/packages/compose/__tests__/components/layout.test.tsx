import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";

import { FlexWrapper } from "../../src/components/wrappers/flex";
import { StackWrapper } from "../../src/components/wrappers/stack";
import { GridWrapper } from "../../src/components/wrappers/grid";
import { SpacerWrapper } from "../../src/components/wrappers/spacer";
import type { ComponentRenderProps } from "../../src/react/renderer";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeRenderProps<P = Record<string, unknown>>(
  props: P,
  overrides?: Partial<ComponentRenderProps<P>>,
): ComponentRenderProps<P> {
  return {
    props,
    emit: overrides?.emit ?? vi.fn(),
    on: overrides?.on ?? (() => ({ bound: false })),
    children: overrides?.children ?? null,
    bindings: overrides?.bindings,
    loading: overrides?.loading,
  };
}

// ===========================================================================
// Flex
// ===========================================================================

describe("FlexWrapper", () => {
  it("renders with default props", () => {
    const { container } = render(
      <FlexWrapper
        {...makeRenderProps({}, { children: <span>child</span> })}
      />,
    );
    const el = container.querySelector('[data-slot="flex"]');
    expect(el).not.toBeNull();
    expect(el!.className).toContain("flex");
    expect(el!.className).toContain("flex-row");
    expect(el!.className).toContain("gap-3");
  });

  it("renders column direction", () => {
    const { container } = render(
      <FlexWrapper {...makeRenderProps({ direction: "col" as const })} />,
    );
    const el = container.querySelector('[data-slot="flex"]');
    expect(el!.className).toContain("flex-col");
  });

  it("applies alignment and justification", () => {
    const { container } = render(
      <FlexWrapper
        {...makeRenderProps({
          align: "center" as const,
          justify: "between" as const,
        })}
      />,
    );
    const el = container.querySelector('[data-slot="flex"]');
    expect(el!.className).toContain("items-center");
    expect(el!.className).toContain("justify-between");
  });

  it("applies wrap", () => {
    const { container } = render(
      <FlexWrapper {...makeRenderProps({ wrap: true })} />,
    );
    const el = container.querySelector('[data-slot="flex"]');
    expect(el!.className).toContain("flex-wrap");
  });

  it("applies custom className", () => {
    const { container } = render(
      <FlexWrapper {...makeRenderProps({ className: "my-custom" })} />,
    );
    const el = container.querySelector('[data-slot="flex"]');
    expect(el!.className).toContain("my-custom");
  });

  it("renders children", () => {
    const { container } = render(
      <FlexWrapper
        {...makeRenderProps(
          {},
          { children: <span data-testid="kid">hi</span> },
        )}
      />,
    );
    const el = container.querySelector('[data-slot="flex"]');
    expect(el!.querySelector("[data-testid='kid']")).not.toBeNull();
  });

  it("applies custom gap values", () => {
    const { container } = render(
      <FlexWrapper {...makeRenderProps({ gap: 8 })} />,
    );
    const el = container.querySelector('[data-slot="flex"]');
    expect(el!.className).toContain("gap-8");
  });
});

// ===========================================================================
// Stack
// ===========================================================================

describe("StackWrapper", () => {
  it("renders with default props", () => {
    const { container } = render(<StackWrapper {...makeRenderProps({})} />);
    const el = container.querySelector('[data-slot="stack"]');
    expect(el).not.toBeNull();
    expect(el!.className).toContain("flex");
    expect(el!.className).toContain("flex-col");
    expect(el!.className).toContain("gap-3");
  });

  it("applies custom gap and alignment", () => {
    const { container } = render(
      <StackWrapper
        {...makeRenderProps({ gap: 6, align: "center" as const })}
      />,
    );
    const el = container.querySelector('[data-slot="stack"]');
    expect(el!.className).toContain("gap-6");
    expect(el!.className).toContain("items-center");
  });

  it("renders children", () => {
    const { container } = render(
      <StackWrapper {...makeRenderProps({}, { children: <div>child</div> })} />,
    );
    const el = container.querySelector('[data-slot="stack"]');
    expect(el!.textContent).toBe("child");
  });
});

// ===========================================================================
// Grid
// ===========================================================================

describe("GridWrapper", () => {
  it("renders with default props", () => {
    const { container } = render(<GridWrapper {...makeRenderProps({})} />);
    const el = container.querySelector('[data-slot="grid"]');
    expect(el).not.toBeNull();
    expect(el!.className).toContain("grid");
    expect(el!.className).toContain("grid-cols-2");
    expect(el!.className).toContain("gap-3");
  });

  it("applies custom columns", () => {
    const { container } = render(
      <GridWrapper {...makeRenderProps({ columns: 4 })} />,
    );
    const el = container.querySelector('[data-slot="grid"]');
    expect(el!.className).toContain("grid-cols-4");
  });

  it("applies custom gap", () => {
    const { container } = render(
      <GridWrapper {...makeRenderProps({ gap: 6 })} />,
    );
    const el = container.querySelector('[data-slot="grid"]');
    expect(el!.className).toContain("gap-6");
  });

  it("renders children", () => {
    const { container } = render(
      <GridWrapper
        {...makeRenderProps(
          { columns: 3 },
          {
            children: (
              <>
                <div>a</div>
                <div>b</div>
                <div>c</div>
              </>
            ),
          },
        )}
      />,
    );
    const el = container.querySelector('[data-slot="grid"]');
    expect(el!.children).toHaveLength(3);
  });
});

// ===========================================================================
// Spacer
// ===========================================================================

describe("SpacerWrapper", () => {
  it("renders flex-1 by default (auto)", () => {
    const { container } = render(<SpacerWrapper {...makeRenderProps({})} />);
    const el = container.querySelector('[data-slot="spacer"]');
    expect(el).not.toBeNull();
    expect(el!.className).toContain("flex-1");
  });

  it("renders flex-1 with explicit auto", () => {
    const { container } = render(
      <SpacerWrapper {...makeRenderProps({ size: "auto" as const })} />,
    );
    const el = container.querySelector('[data-slot="spacer"]');
    expect(el!.className).toContain("flex-1");
  });

  it("renders fixed size with inline styles", () => {
    const { container } = render(
      <SpacerWrapper {...makeRenderProps({ size: 4 })} />,
    );
    const el = container.querySelector('[data-slot="spacer"]') as HTMLElement;
    expect(el.style.height).toBe("1rem");
    expect(el.style.width).toBe("1rem");
  });

  it("renders zero size", () => {
    const { container } = render(
      <SpacerWrapper {...makeRenderProps({ size: 0 })} />,
    );
    const el = container.querySelector('[data-slot="spacer"]') as HTMLElement;
    expect(el.style.height).toBe("0rem");
    expect(el.style.width).toBe("0rem");
  });
});
