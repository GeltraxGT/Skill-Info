import { describe, it, expect, vi } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import type { ReactNode } from "react";

import { RadioGroupWrapper } from "../../src/components/wrappers/radio-group";
import { SliderWrapper } from "../../src/components/wrappers/slider";
import { TabsWrapper } from "../../src/components/wrappers/tabs";
import { AccordionWrapper } from "../../src/components/wrappers/accordion";
import { ProgressWrapper } from "../../src/components/wrappers/progress";
import { StateProvider } from "../../src/react/providers";
import { createStateStore } from "../../src/core/state";
import type { ComponentRenderProps } from "../../src/react/renderer";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function WithState({
  children,
  state = {},
}: {
  children: ReactNode;
  state?: Record<string, unknown>;
}) {
  const store = createStateStore(state);
  return <StateProvider store={store}>{children}</StateProvider>;
}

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
// RadioGroup
// ===========================================================================

describe("RadioGroupWrapper", () => {
  const options = [
    { label: "Small", value: "sm" },
    { label: "Medium", value: "md" },
    { label: "Large", value: "lg" },
  ];

  it("renders with default props", () => {
    const { container } = render(
      <WithState>
        <RadioGroupWrapper {...makeRenderProps({ options })} />
      </WithState>,
    );
    const group = container.querySelector('[data-slot="radio-group"]');
    expect(group).not.toBeNull();
  });

  it("renders all options", () => {
    const { container } = render(
      <WithState>
        <RadioGroupWrapper {...makeRenderProps({ options })} />
      </WithState>,
    );
    const items = container.querySelectorAll('[data-slot="radio-group-item"]');
    expect(items.length).toBe(3);
    // The label text is on the parent <label>, not inside the radio-group-item
    expect(items[0].closest("label")).toHaveTextContent("Small");
    expect(items[1].closest("label")).toHaveTextContent("Medium");
    expect(items[2].closest("label")).toHaveTextContent("Large");
  });

  it("renders label", () => {
    const { container } = render(
      <WithState>
        <RadioGroupWrapper {...makeRenderProps({ options, label: "Size" })} />
      </WithState>,
    );
    expect(
      container.querySelector('[data-slot="field-label"]'),
    ).toHaveTextContent("Size");
  });

  it("emits change on selection", () => {
    const emit = vi.fn();
    const { container } = render(
      <WithState>
        <RadioGroupWrapper {...makeRenderProps({ options }, { emit })} />
      </WithState>,
    );
    const radios = container.querySelectorAll('input[type="radio"]');
    fireEvent.click(radios[1]);
    expect(emit).toHaveBeenCalledWith("change");
  });

  it("selects the correct radio based on value", () => {
    const { container } = render(
      <WithState>
        <RadioGroupWrapper {...makeRenderProps({ options, value: "md" })} />
      </WithState>,
    );
    const radios = container.querySelectorAll(
      'input[type="radio"]',
    ) as NodeListOf<HTMLInputElement>;
    expect(radios[0].checked).toBe(false);
    expect(radios[1].checked).toBe(true);
    expect(radios[2].checked).toBe(false);
  });

  it("renders horizontal orientation", () => {
    const { container } = render(
      <WithState>
        <RadioGroupWrapper
          {...makeRenderProps({ options, orientation: "horizontal" as const })}
        />
      </WithState>,
    );
    const group = container.querySelector('[data-slot="radio-group"]');
    expect(group?.className).toContain("flex-row");
  });

  it("renders disabled state", () => {
    const { container } = render(
      <WithState>
        <RadioGroupWrapper {...makeRenderProps({ options, disabled: true })} />
      </WithState>,
    );
    expect(
      container.querySelector('[data-slot="radio-group"]'),
    ).toHaveAttribute("aria-disabled", "true");
  });
});

// ===========================================================================
// Slider
// ===========================================================================

describe("SliderWrapper", () => {
  it("renders with default props", () => {
    const { container } = render(
      <WithState>
        <SliderWrapper {...makeRenderProps({})} />
      </WithState>,
    );
    const slider = container.querySelector('[data-slot="slider"]');
    expect(slider).not.toBeNull();
    // Base UI Slider renders a hidden input inside the thumb with min/max
    const input = slider!.querySelector("input") as HTMLInputElement;
    expect(input.min).toBe("0");
    expect(input.max).toBe("100");
  });

  it("renders with custom min/max/step", () => {
    const { container } = render(
      <WithState>
        <SliderWrapper {...makeRenderProps({ min: 10, max: 50, step: 5 })} />
      </WithState>,
    );
    const input = container.querySelector(
      '[data-slot="slider"] input',
    ) as HTMLInputElement;
    expect(input.min).toBe("10");
    expect(input.max).toBe("50");
    expect(input.step).toBe("5");
  });

  it("renders label", () => {
    const { container } = render(
      <WithState>
        <SliderWrapper {...makeRenderProps({ label: "Volume" })} />
      </WithState>,
    );
    expect(
      container.querySelector('[data-slot="field-label"]'),
    ).toHaveTextContent("Volume");
  });

  it("displays current value", () => {
    const { container } = render(
      <WithState>
        <SliderWrapper {...makeRenderProps({ value: 42 })} />
      </WithState>,
    );
    expect(
      container.querySelector('[data-slot="slider-output"]'),
    ).toHaveTextContent("42");
  });

  it("emits change event", () => {
    const emit = vi.fn();
    const { container } = render(
      <WithState>
        <SliderWrapper {...makeRenderProps({}, { emit })} />
      </WithState>,
    );
    // Base UI renders a hidden input inside the thumb; its onChange triggers onValueChange
    const input = container.querySelector('[data-slot="slider"] input')!;
    fireEvent.change(input, { target: { value: "75" } });
    expect(emit).toHaveBeenCalledWith("change");
  });

  it("renders disabled state", () => {
    const { container } = render(
      <WithState>
        <SliderWrapper {...makeRenderProps({ disabled: true })} />
      </WithState>,
    );
    const slider = container.querySelector('[data-slot="slider"]');
    expect(slider).toHaveAttribute("data-disabled");
  });
});

// ===========================================================================
// Tabs
// ===========================================================================

describe("TabsWrapper", () => {
  const tabs = [
    { label: "Tab 1", value: "t1" },
    { label: "Tab 2", value: "t2" },
    { label: "Tab 3", value: "t3" },
  ];

  it("renders with default props", () => {
    const { container } = render(
      <WithState>
        <TabsWrapper {...makeRenderProps({ tabs })} />
      </WithState>,
    );
    expect(container.querySelector('[data-slot="tabs"]')).not.toBeNull();
    expect(container.querySelector('[data-slot="tabs-list"]')).not.toBeNull();
  });

  it("renders all tab triggers", () => {
    const { container } = render(
      <WithState>
        <TabsWrapper {...makeRenderProps({ tabs })} />
      </WithState>,
    );
    const triggers = container.querySelectorAll('[data-slot="tabs-trigger"]');
    expect(triggers.length).toBe(3);
    expect(triggers[0]).toHaveTextContent("Tab 1");
    expect(triggers[1]).toHaveTextContent("Tab 2");
    expect(triggers[2]).toHaveTextContent("Tab 3");
  });

  it("first tab is selected by default", () => {
    const { container } = render(
      <WithState>
        <TabsWrapper {...makeRenderProps({ tabs })} />
      </WithState>,
    );
    const triggers = container.querySelectorAll('[data-slot="tabs-trigger"]');
    expect(triggers[0]).toHaveAttribute("aria-selected", "true");
    expect(triggers[1]).toHaveAttribute("aria-selected", "false");
  });

  it("switches tabs on click and emits change", () => {
    const emit = vi.fn();
    const { container } = render(
      <WithState>
        <TabsWrapper {...makeRenderProps({ tabs }, { emit })} />
      </WithState>,
    );
    const triggers = container.querySelectorAll('[data-slot="tabs-trigger"]');
    fireEvent.click(triggers[1]);
    expect(triggers[1]).toHaveAttribute("aria-selected", "true");
    expect(triggers[0]).toHaveAttribute("aria-selected", "false");
    expect(emit).toHaveBeenCalledWith("change");
  });

  it("renders children in content area", () => {
    const { container } = render(
      <WithState>
        <TabsWrapper
          {...makeRenderProps(
            { tabs },
            { children: <span data-testid="tab-child">Content</span> },
          )}
        />
      </WithState>,
    );
    const content = container.querySelector('[data-slot="tabs-content"]');
    expect(content?.querySelector('[data-testid="tab-child"]')).not.toBeNull();
  });

  it("renders line variant", () => {
    const { container } = render(
      <WithState>
        <TabsWrapper {...makeRenderProps({ tabs, variant: "line" as const })} />
      </WithState>,
    );
    const list = container.querySelector('[data-slot="tabs-list"]');
    expect(list?.className).toContain("border-b");
  });

  it("selects tab matching value prop", () => {
    const { container } = render(
      <WithState>
        <TabsWrapper {...makeRenderProps({ tabs, value: "t2" })} />
      </WithState>,
    );
    const triggers = container.querySelectorAll('[data-slot="tabs-trigger"]');
    expect(triggers[0]).toHaveAttribute("aria-selected", "false");
    expect(triggers[1]).toHaveAttribute("aria-selected", "true");
  });
});

// ===========================================================================
// Accordion
// ===========================================================================

describe("AccordionWrapper", () => {
  const items = [
    { title: "Section 1", value: "s1" },
    { title: "Section 2", value: "s2" },
    { title: "Section 3", value: "s3" },
  ];

  it("renders with default props", () => {
    const { container } = render(
      <AccordionWrapper {...makeRenderProps({ items })} />,
    );
    expect(container.querySelector('[data-slot="accordion"]')).not.toBeNull();
  });

  it("renders all items", () => {
    const { container } = render(
      <AccordionWrapper {...makeRenderProps({ items })} />,
    );
    const accordionItems = container.querySelectorAll(
      '[data-slot="accordion-item"]',
    );
    expect(accordionItems.length).toBe(3);
  });

  it("renders triggers with titles", () => {
    const { container } = render(
      <AccordionWrapper {...makeRenderProps({ items })} />,
    );
    const triggers = container.querySelectorAll(
      '[data-slot="accordion-trigger"]',
    );
    expect(triggers[0]).toHaveTextContent("Section 1");
    expect(triggers[1]).toHaveTextContent("Section 2");
    expect(triggers[2]).toHaveTextContent("Section 3");
  });

  it("all items start closed", () => {
    const { container } = render(
      <AccordionWrapper {...makeRenderProps({ items })} />,
    );
    const accordionItems = container.querySelectorAll(
      '[data-slot="accordion-item"]',
    );
    for (const item of accordionItems) {
      expect(item).not.toHaveAttribute("data-open");
    }
  });

  it("expands item on click", () => {
    const { container } = render(
      <AccordionWrapper
        {...makeRenderProps({ items }, { children: <span>Content</span> })}
      />,
    );
    const triggers = container.querySelectorAll(
      '[data-slot="accordion-trigger"]',
    );
    fireEvent.click(triggers[0]);

    const accordionItems = container.querySelectorAll(
      '[data-slot="accordion-item"]',
    );
    expect(accordionItems[0]).toHaveAttribute("data-open");
    expect(accordionItems[1]).not.toHaveAttribute("data-open");
  });

  it("collapses expanded item on second click (collapsible)", () => {
    const { container } = render(
      <AccordionWrapper
        {...makeRenderProps(
          { items, collapsible: true },
          { children: <span>Content</span> },
        )}
      />,
    );
    const triggers = container.querySelectorAll(
      '[data-slot="accordion-trigger"]',
    );
    fireEvent.click(triggers[0]);
    expect(
      container.querySelectorAll('[data-slot="accordion-item"]')[0],
    ).toHaveAttribute("data-open");
    fireEvent.click(triggers[0]);
    expect(
      container.querySelectorAll('[data-slot="accordion-item"]')[0],
    ).not.toHaveAttribute("data-open");
  });

  it("single mode: opening one closes the other", () => {
    const { container } = render(
      <AccordionWrapper
        {...makeRenderProps(
          { items, type: "single" as const },
          { children: <span>Body</span> },
        )}
      />,
    );
    const triggers = container.querySelectorAll(
      '[data-slot="accordion-trigger"]',
    );
    fireEvent.click(triggers[0]);
    fireEvent.click(triggers[1]);

    const accordionItems = container.querySelectorAll(
      '[data-slot="accordion-item"]',
    );
    expect(accordionItems[0]).not.toHaveAttribute("data-open");
    expect(accordionItems[1]).toHaveAttribute("data-open");
  });

  it("renders children in expanded content", () => {
    const { container } = render(
      <AccordionWrapper
        {...makeRenderProps(
          { items },
          { children: <span data-testid="acc-child">Inner</span> },
        )}
      />,
    );
    const triggers = container.querySelectorAll(
      '[data-slot="accordion-trigger"]',
    );
    fireEvent.click(triggers[0]);
    const content = container.querySelector('[data-slot="accordion-content"]');
    expect(content).not.toBeNull();
    expect(content?.querySelector('[data-testid="acc-child"]')).not.toBeNull();
  });
});

// ===========================================================================
// Progress
// ===========================================================================

describe("ProgressWrapper", () => {
  it("renders with value", () => {
    const { container } = render(
      <ProgressWrapper {...makeRenderProps({ value: 65 })} />,
    );
    const root = container.querySelector('[data-slot="progress"]');
    expect(root).not.toBeNull();
    expect(root).toHaveAttribute("aria-valuenow", "65");
  });

  it("displays percentage text", () => {
    const { container } = render(
      <ProgressWrapper {...makeRenderProps({ value: 33 })} />,
    );
    expect(
      container.querySelector('[data-slot="progress-value"]'),
    ).toHaveTextContent("33%");
  });

  it("renders label", () => {
    const { container } = render(
      <ProgressWrapper {...makeRenderProps({ value: 50, label: "Upload" })} />,
    );
    expect(
      container.querySelector('[data-slot="progress-label"]'),
    ).toHaveTextContent("Upload");
    expect(
      container.querySelector('[data-slot="progress-label"]')?.parentElement,
    ).toHaveClass("flex", "justify-between");
  });

  it("clamps value to 0-100 range", () => {
    const { container: c1 } = render(
      <ProgressWrapper {...makeRenderProps({ value: -10 })} />,
    );
    expect(c1.querySelector('[data-slot="progress"]')).toHaveAttribute(
      "aria-valuenow",
      "0",
    );

    const { container: c2 } = render(
      <ProgressWrapper {...makeRenderProps({ value: 150 })} />,
    );
    expect(c2.querySelector('[data-slot="progress"]')).toHaveAttribute(
      "aria-valuenow",
      "100",
    );
  });

  it("renders with all color variants", () => {
    const colors = [
      "default",
      "success",
      "warning",
      "destructive",
      "info",
    ] as const;
    for (const color of colors) {
      const { container, unmount } = render(
        <ProgressWrapper {...makeRenderProps({ value: 50, color })} />,
      );
      expect(
        container.querySelector('[data-slot="progress-indicator"]'),
      ).not.toBeNull();
      unmount();
    }
  });

  it("renders with all size variants", () => {
    const sizes = ["sm", "md", "lg", "xl"] as const;
    for (const size of sizes) {
      const { container, unmount } = render(
        <ProgressWrapper {...makeRenderProps({ value: 50, size })} />,
      );
      expect(
        container.querySelector('[data-slot="progress-track"]'),
      ).not.toBeNull();
      unmount();
    }
  });

  it("sets correct fill width style", () => {
    const { container } = render(
      <ProgressWrapper {...makeRenderProps({ value: 75 })} />,
    );
    const indicator = container.querySelector(
      '[data-slot="progress-indicator"]',
    ) as HTMLElement;
    expect(indicator.style.width).toBe("75%");
  });

  it("has correct ARIA attributes", () => {
    const { container } = render(
      <ProgressWrapper {...makeRenderProps({ value: 40, label: "Loading" })} />,
    );
    const root = container.querySelector('[data-slot="progress"]');
    expect(root).toHaveAttribute("role", "progressbar");
    expect(root).toHaveAttribute("aria-valuemin", "0");
    expect(root).toHaveAttribute("aria-valuemax", "100");
  });
});
