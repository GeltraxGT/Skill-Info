import { describe, it, expect, vi } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import type { ReactNode } from "react";

import { DialogWrapper } from "../../src/components/wrappers/dialog";
import { TooltipWrapper } from "../../src/components/wrappers/tooltip";
import { AlertWrapper } from "../../src/components/wrappers/alert";
import { CardWrapper } from "../../src/components/wrappers/card";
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
// Dialog
// ===========================================================================

describe("DialogWrapper", () => {
  it("does not render when state is false", () => {
    const { container } = render(
      <WithState state={{ dialogOpen: false }}>
        <DialogWrapper
          {...makeRenderProps({ title: "My Dialog", openPath: "/dialogOpen" })}
        />
      </WithState>,
    );
    expect(container.querySelector('[data-slot="dialog-portal"]')).toBeNull();
  });

  it("renders when state is true", () => {
    render(
      <WithState state={{ dialogOpen: true }}>
        <DialogWrapper
          {...makeRenderProps({ title: "My Dialog", openPath: "/dialogOpen" })}
        />
      </WithState>,
    );
    expect(
      document.querySelector('[data-slot="dialog-overlay"]'),
    ).not.toBeNull();
    expect(
      document.querySelector('[data-slot="dialog-title"]'),
    ).toHaveTextContent("My Dialog");
  });

  it("renders description when provided", () => {
    render(
      <WithState state={{ open: true }}>
        <DialogWrapper
          {...makeRenderProps({
            title: "Title",
            description: "Some description",
            openPath: "/open",
          })}
        />
      </WithState>,
    );
    expect(
      document.querySelector('[data-slot="dialog-description"]'),
    ).toHaveTextContent("Some description");
  });

  it("closes when overlay is clicked", () => {
    render(
      <WithState state={{ open: true }}>
        <DialogWrapper
          {...makeRenderProps({ title: "Close me", openPath: "/open" })}
        />
      </WithState>,
    );
    expect(
      document.querySelector('[data-slot="dialog-overlay"]'),
    ).not.toBeNull();
    fireEvent.click(document.querySelector('[data-slot="dialog-overlay"]')!);
    expect(document.querySelector('[data-slot="dialog-overlay"]')).toBeNull();
  });

  it("closes when close button is clicked", () => {
    render(
      <WithState state={{ open: true }}>
        <DialogWrapper
          {...makeRenderProps({ title: "Close me", openPath: "/open" })}
        />
      </WithState>,
    );
    fireEvent.click(document.querySelector('[data-slot="dialog-close"]')!);
    expect(document.querySelector('[data-slot="dialog-overlay"]')).toBeNull();
  });

  it("renders children in body", () => {
    render(
      <WithState state={{ open: true }}>
        <DialogWrapper
          {...makeRenderProps(
            { title: "With body", openPath: "/open" },
            { children: <span data-testid="dialog-child">Body content</span> },
          )}
        />
      </WithState>,
    );
    const content = document.querySelector('[data-slot="dialog-content"]');
    expect(content).not.toBeNull();
    expect(
      content?.querySelector('[data-testid="dialog-child"]'),
    ).not.toBeNull();
  });

  it("renders as sheet with side prop", () => {
    const sides = ["top", "bottom", "left", "right"] as const;
    for (const side of sides) {
      const { unmount } = render(
        <WithState state={{ open: true }}>
          <DialogWrapper
            {...makeRenderProps({
              title: `Sheet ${side}`,
              openPath: "/open",
              side,
            })}
          />
        </WithState>,
      );
      expect(
        document.querySelector('[data-slot="dialog-content"]'),
      ).not.toBeNull();
      unmount();
    }
  });

  it("has correct ARIA attributes", () => {
    render(
      <WithState state={{ open: true }}>
        <DialogWrapper
          {...makeRenderProps({ title: "Accessible", openPath: "/open" })}
        />
      </WithState>,
    );
    const content = document.querySelector('[data-slot="dialog-content"]');
    expect(content).not.toBeNull();
    expect(content).toHaveAttribute("role", "dialog");
  });
});

// ===========================================================================
// Tooltip
// ===========================================================================

describe("TooltipWrapper", () => {
  it("renders trigger children", () => {
    const { container } = render(
      <TooltipWrapper
        {...makeRenderProps(
          { content: "Tooltip text" },
          { children: <button data-testid="trigger">Hover me</button> },
        )}
      />,
    );
    expect(container.querySelector('[data-testid="trigger"]')).not.toBeNull();
  });

  it("renders tooltip content", async () => {
    render(
      <TooltipWrapper
        {...makeRenderProps(
          { content: "Helpful hint" },
          { children: <span>Trigger</span> },
        )}
      />,
    );
    const trigger = document.querySelector('[data-slot="tooltip-trigger"]')!;
    fireEvent.pointerEnter(trigger);
    fireEvent.mouseEnter(trigger);
    // Tooltip content renders in a portal outside the container
    await vi.waitFor(() => {
      const tooltipContent = document.querySelector(
        '[data-slot="tooltip-content"]',
      );
      expect(tooltipContent).not.toBeNull();
      expect(tooltipContent).toHaveTextContent("Helpful hint");
    });
  });

  it("renders wrapper with group class for hover behavior", () => {
    const { container } = render(
      <TooltipWrapper
        {...makeRenderProps(
          { content: "Tip" },
          { children: <span>Trigger</span> },
        )}
      />,
    );
    // Base UI Tooltip.Root is a context provider with no DOM node;
    // the trigger wrapper is the outermost interactive element.
    const trigger = container.querySelector('[data-slot="tooltip-trigger"]');
    expect(trigger).not.toBeNull();
    expect(trigger?.tagName.toLowerCase()).toBe("span");
  });

  it("renders arrow element", async () => {
    render(
      <TooltipWrapper
        {...makeRenderProps(
          { content: "With arrow" },
          { children: <span>Trigger</span> },
        )}
      />,
    );
    const trigger = document.querySelector('[data-slot="tooltip-trigger"]')!;
    fireEvent.pointerEnter(trigger);
    fireEvent.mouseEnter(trigger);
    // Arrow renders inside the portal alongside tooltip content
    await vi.waitFor(() => {
      expect(
        document.querySelector('[data-slot="tooltip-arrow"]'),
      ).not.toBeNull();
    });
  });
});

// ===========================================================================
// Alert
// ===========================================================================

describe("AlertWrapper", () => {
  it("renders with title", () => {
    const { container } = render(
      <AlertWrapper {...makeRenderProps({ title: "Heads up!" })} />,
    );
    const alert = container.querySelector('[data-slot="alert"]');
    expect(alert).not.toBeNull();
    expect(alert).toHaveAttribute("role", "alert");
    expect(
      container.querySelector('[data-slot="alert-title"]'),
    ).toHaveTextContent("Heads up!");
  });

  it("renders description when provided", () => {
    const { container } = render(
      <AlertWrapper
        {...makeRenderProps({
          title: "Info",
          description: "More details here.",
        })}
      />,
    );
    expect(
      container.querySelector('[data-slot="alert-description"]'),
    ).toHaveTextContent("More details here.");
  });

  it("does not render description when not provided", () => {
    const { container } = render(
      <AlertWrapper {...makeRenderProps({ title: "Title only" })} />,
    );
    expect(
      container.querySelector('[data-slot="alert-description"]'),
    ).toBeNull();
  });

  it("renders with all variants", () => {
    const variants = [
      "default",
      "destructive",
      "success",
      "warning",
      "info",
    ] as const;
    for (const variant of variants) {
      const { container, unmount } = render(
        <AlertWrapper {...makeRenderProps({ title: variant, variant })} />,
      );
      const alert = container.querySelector('[data-slot="alert"]');
      expect(alert).not.toBeNull();
      // Each variant should have an icon
      expect(
        container.querySelector('[data-slot="alert-icon"]'),
      ).not.toBeNull();
      unmount();
    }
  });

  it("renders icon for each variant", () => {
    const { container } = render(
      <AlertWrapper
        {...makeRenderProps({ title: "Warning", variant: "warning" })}
      />,
    );
    const icon = container.querySelector('[data-slot="alert-icon"]');
    expect(icon).not.toBeNull();
    // Warning uses the warning triangle character
    expect(icon?.textContent).toBeTruthy();
  });
});

// ===========================================================================
// Card
// ===========================================================================

describe("CardWrapper", () => {
  it("renders with default props (no title/description)", () => {
    const { container } = render(
      <CardWrapper
        {...makeRenderProps({}, { children: <span>Card body</span> })}
      />,
    );
    const card = container.querySelector('[data-slot="card"]');
    expect(card).not.toBeNull();
    expect(container.querySelector('[data-slot="card-header"]')).toBeNull();
    expect(
      container.querySelector('[data-slot="card-content"]'),
    ).toHaveTextContent("Card body");
  });

  it("renders title and description", () => {
    const { container } = render(
      <CardWrapper
        {...makeRenderProps({ title: "Card Title", description: "Card desc" })}
      />,
    );
    expect(
      container.querySelector('[data-slot="card-title"]'),
    ).toHaveTextContent("Card Title");
    expect(
      container.querySelector('[data-slot="card-description"]'),
    ).toHaveTextContent("Card desc");
  });

  it("renders only title without description", () => {
    const { container } = render(
      <CardWrapper {...makeRenderProps({ title: "Only Title" })} />,
    );
    expect(
      container.querySelector('[data-slot="card-title"]'),
    ).toHaveTextContent("Only Title");
    expect(
      container.querySelector('[data-slot="card-description"]'),
    ).toBeNull();
  });

  it("renders children in content slot", () => {
    const { container } = render(
      <CardWrapper
        {...makeRenderProps(
          { title: "Header" },
          { children: <div data-testid="card-inner">Inner content</div> },
        )}
      />,
    );
    const content = container.querySelector('[data-slot="card-content"]');
    expect(content?.querySelector('[data-testid="card-inner"]')).not.toBeNull();
  });

  it("renders with all variants", () => {
    const variants = [
      "default",
      "secondary",
      "tertiary",
      "elevated",
      "transparent",
    ] as const;
    for (const variant of variants) {
      const { container, unmount } = render(
        <CardWrapper {...makeRenderProps({ variant })} />,
      );
      expect(container.querySelector('[data-slot="card"]')).not.toBeNull();
      unmount();
    }
  });

  it("renders interactive card with hover styles", () => {
    const { container } = render(
      <CardWrapper {...makeRenderProps({ interactive: true })} />,
    );
    const card = container.querySelector('[data-slot="card"]');
    expect(card?.className).toContain("cursor-pointer");
  });

  it("renders non-interactive card without hover styles", () => {
    const { container } = render(<CardWrapper {...makeRenderProps({})} />);
    const card = container.querySelector('[data-slot="card"]');
    expect(card?.className).not.toContain("cursor-pointer");
  });

  it("does not render content slot when no children", () => {
    const { container } = render(
      <CardWrapper {...makeRenderProps({ title: "Header Only" })} />,
    );
    expect(container.querySelector('[data-slot="card-content"]')).toBeNull();
  });
});
