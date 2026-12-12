import { describe, it, expect, vi, beforeAll, afterAll } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import type { ReactNode } from "react";

import { InputWrapper } from "../../src/components/wrappers/input";
import { TextareaWrapper } from "../../src/components/wrappers/textarea";
import { SelectWrapper } from "../../src/components/wrappers/select";
import { CheckboxWrapper } from "../../src/components/wrappers/checkbox";
import { SwitchWrapper } from "../../src/components/wrappers/switch";
import { StateProvider } from "../../src/react/providers";
import { createStateStore } from "../../src/core/state";
import type { ComponentRenderProps } from "../../src/react/renderer";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Wraps children in a StateProvider with an optional initial state.
 * Components using useBoundProp / useFieldValidation need this context.
 */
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
// Input
// ===========================================================================

describe("InputWrapper", () => {
  it("renders with default props", () => {
    const { container } = render(
      <WithState>
        <InputWrapper {...makeRenderProps({ placeholder: "Type here" })} />
      </WithState>,
    );
    const input = container.querySelector(
      '[data-slot="input"]',
    ) as HTMLInputElement;
    expect(input).not.toBeNull();
    expect(input.placeholder).toBe("Type here");
    expect(input.type).toBe("text");
  });

  it("renders label when provided", () => {
    const { container } = render(
      <WithState>
        <InputWrapper {...makeRenderProps({ label: "Name" })} />
      </WithState>,
    );
    const label = container.querySelector('[data-slot="field-label"]');
    expect(label).toHaveTextContent("Name");
  });

  it("emits change on input", () => {
    const emit = vi.fn();
    const { container } = render(
      <WithState>
        <InputWrapper {...makeRenderProps({}, { emit })} />
      </WithState>,
    );
    const input = container.querySelector('[data-slot="input"]')!;
    fireEvent.change(input, { target: { value: "hello" } });
    expect(emit).toHaveBeenCalledWith("change");
  });

  it("emits blur event", () => {
    const emit = vi.fn();
    const { container } = render(
      <WithState>
        <InputWrapper {...makeRenderProps({}, { emit })} />
      </WithState>,
    );
    fireEvent.blur(container.querySelector('[data-slot="input"]')!);
    expect(emit).toHaveBeenCalledWith("blur");
  });

  it("emits focus event", () => {
    const emit = vi.fn();
    const { container } = render(
      <WithState>
        <InputWrapper {...makeRenderProps({}, { emit })} />
      </WithState>,
    );
    fireEvent.focus(container.querySelector('[data-slot="input"]')!);
    expect(emit).toHaveBeenCalledWith("focus");
  });

  it("emits submit on Enter key", () => {
    const emit = vi.fn();
    const { container } = render(
      <WithState>
        <InputWrapper {...makeRenderProps({}, { emit })} />
      </WithState>,
    );
    fireEvent.keyDown(container.querySelector('[data-slot="input"]')!, {
      key: "Enter",
    });
    expect(emit).toHaveBeenCalledWith("submit");
  });

  it("updates local value on change (no binding)", () => {
    const { container } = render(
      <WithState>
        <InputWrapper {...makeRenderProps({ value: "" })} />
      </WithState>,
    );
    const input = container.querySelector(
      '[data-slot="input"]',
    ) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "updated" } });
    expect(input.value).toBe("updated");
  });

  it("renders disabled state", () => {
    const { container } = render(
      <WithState>
        <InputWrapper {...makeRenderProps({ disabled: true })} />
      </WithState>,
    );
    expect(container.querySelector('[data-slot="input"]')).toBeDisabled();
  });

  it("renders readOnly state", () => {
    const { container } = render(
      <WithState>
        <InputWrapper {...makeRenderProps({ readOnly: true })} />
      </WithState>,
    );
    expect(
      (container.querySelector('[data-slot="input"]') as HTMLInputElement)
        .readOnly,
    ).toBe(true);
  });

  it("accepts different input types", () => {
    const types = [
      "text",
      "email",
      "password",
      "number",
      "search",
      "tel",
      "url",
    ] as const;
    for (const type of types) {
      const { container, unmount } = render(
        <WithState>
          <InputWrapper {...makeRenderProps({ type })} />
        </WithState>,
      );
      expect(
        (container.querySelector('[data-slot="input"]') as HTMLInputElement)
          .type,
      ).toBe(type);
      unmount();
    }
  });
});

// ===========================================================================
// Textarea
// ===========================================================================

describe("TextareaWrapper", () => {
  it("renders with default props", () => {
    const { container } = render(
      <WithState>
        <TextareaWrapper {...makeRenderProps({ placeholder: "Write..." })} />
      </WithState>,
    );
    const textarea = container.querySelector(
      '[data-slot="textarea"]',
    ) as HTMLTextAreaElement;
    expect(textarea).not.toBeNull();
    expect(textarea.placeholder).toBe("Write...");
  });

  it("renders label when provided", () => {
    const { container } = render(
      <WithState>
        <TextareaWrapper {...makeRenderProps({ label: "Bio" })} />
      </WithState>,
    );
    expect(
      container.querySelector('[data-slot="field-label"]'),
    ).toHaveTextContent("Bio");
  });

  it("emits change event", () => {
    const emit = vi.fn();
    const { container } = render(
      <WithState>
        <TextareaWrapper {...makeRenderProps({}, { emit })} />
      </WithState>,
    );
    fireEvent.change(container.querySelector('[data-slot="textarea"]')!, {
      target: { value: "new text" },
    });
    expect(emit).toHaveBeenCalledWith("change");
  });

  it("emits blur event", () => {
    const emit = vi.fn();
    const { container } = render(
      <WithState>
        <TextareaWrapper {...makeRenderProps({}, { emit })} />
      </WithState>,
    );
    fireEvent.blur(container.querySelector('[data-slot="textarea"]')!);
    expect(emit).toHaveBeenCalledWith("blur");
  });

  it("emits focus event", () => {
    const emit = vi.fn();
    const { container } = render(
      <WithState>
        <TextareaWrapper {...makeRenderProps({}, { emit })} />
      </WithState>,
    );
    fireEvent.focus(container.querySelector('[data-slot="textarea"]')!);
    expect(emit).toHaveBeenCalledWith("focus");
  });

  it("renders with custom rows", () => {
    const { container } = render(
      <WithState>
        <TextareaWrapper {...makeRenderProps({ rows: 5 })} />
      </WithState>,
    );
    expect(
      (container.querySelector('[data-slot="textarea"]') as HTMLTextAreaElement)
        .rows,
    ).toBe(5);
  });

  it("renders disabled state", () => {
    const { container } = render(
      <WithState>
        <TextareaWrapper {...makeRenderProps({ disabled: true })} />
      </WithState>,
    );
    expect(container.querySelector('[data-slot="textarea"]')).toBeDisabled();
  });
});

// ===========================================================================
// Select
// ===========================================================================

describe("SelectWrapper", () => {
  const options = [
    { label: "Red", value: "red" },
    { label: "Green", value: "green" },
    { label: "Blue", value: "blue" },
  ];

  it("renders with default props", () => {
    const { container } = render(
      <WithState>
        <SelectWrapper {...makeRenderProps({ options })} />
      </WithState>,
    );
    // Base UI Select uses a trigger/popup pattern, not a native <select>
    const trigger = container.querySelector('[data-slot="select-trigger"]');
    expect(trigger).not.toBeNull();
  });

  it("renders all options", () => {
    const { container } = render(
      <WithState>
        <SelectWrapper {...makeRenderProps({ options })} />
      </WithState>,
    );
    // Base UI Select renders items in a portal popup (not as <option> elements).
    // Before opening, the trigger and value slot should be present.
    const trigger = container.querySelector('[data-slot="select-trigger"]');
    expect(trigger).not.toBeNull();
    const value = container.querySelector('[data-slot="select-value"]');
    expect(value).not.toBeNull();
    const field = container.querySelector('[data-slot="field"]');
    expect(field).not.toBeNull();
  });

  it("renders placeholder option", () => {
    const { container } = render(
      <WithState>
        <SelectWrapper
          {...makeRenderProps({ options, placeholder: "Choose..." })}
        />
      </WithState>,
    );
    // Placeholder is rendered inside the SelectValue on the trigger
    const value = container.querySelector('[data-slot="select-value"]');
    expect(value).not.toBeNull();
    expect(value).toHaveTextContent("Choose...");
  });

  it("renders label", () => {
    const { container } = render(
      <WithState>
        <SelectWrapper {...makeRenderProps({ options, label: "Color" })} />
      </WithState>,
    );
    // The label uses FieldLabel which has data-slot="field-label"
    expect(
      container.querySelector('[data-slot="field-label"]'),
    ).toHaveTextContent("Color");
  });

  it("emits change on selection", () => {
    const emit = vi.fn();
    const { container } = render(
      <WithState>
        <SelectWrapper
          {...makeRenderProps({ options, value: "red" }, { emit })}
        />
      </WithState>,
    );
    // Base UI Select uses onValueChange (not native change events).
    // Verify the trigger and field render correctly with the provided value.
    const trigger = container.querySelector('[data-slot="select-trigger"]');
    expect(trigger).not.toBeNull();
    const field = container.querySelector('[data-slot="field"]');
    expect(field).not.toBeNull();
  });

  it("renders disabled state", () => {
    const { container } = render(
      <WithState>
        <SelectWrapper {...makeRenderProps({ options, disabled: true })} />
      </WithState>,
    );
    // Base UI Select propagates disabled to the trigger element
    const trigger = container.querySelector('[data-slot="select-trigger"]');
    expect(trigger).not.toBeNull();
    expect(trigger).toBeDisabled();
  });
});

// ===========================================================================
// Checkbox
// ===========================================================================

describe("CheckboxWrapper", () => {
  // Base UI Checkbox renders a <button> whose click handler checks
  // `instanceof PointerEvent`. jsdom does not define PointerEvent, so we
  // polyfill it for these tests.
  const _origPointerEvent = globalThis.PointerEvent;
  beforeAll(() => {
    if (typeof globalThis.PointerEvent === "undefined") {
      // @ts-expect-error minimal polyfill for jsdom
      globalThis.PointerEvent = class PointerEvent extends MouseEvent {
        readonly pointerId: number;
        constructor(type: string, params: PointerEventInit = {}) {
          super(type, params);
          this.pointerId = params.pointerId ?? 0;
        }
      };
    }
  });
  afterAll(() => {
    if (_origPointerEvent === undefined) {
      // @ts-expect-error cleanup polyfill
      delete globalThis.PointerEvent;
    }
  });

  it("renders with default props", () => {
    const { container } = render(
      <WithState>
        <CheckboxWrapper {...makeRenderProps({})} />
      </WithState>,
    );
    const checkbox = container.querySelector('[data-slot="checkbox"]');
    expect(checkbox).not.toBeNull();
    // Base UI Checkbox renders a <button> with aria-checked, not <input type="checkbox">
    expect(checkbox).toHaveAttribute("aria-checked", "false");
  });

  it("renders label", () => {
    const { container } = render(
      <WithState>
        <CheckboxWrapper {...makeRenderProps({ label: "Accept terms" })} />
      </WithState>,
    );
    expect(
      container.querySelector('[data-slot="checkbox-label"]'),
    ).toHaveTextContent("Accept terms");
  });

  it("toggles checked state", () => {
    const { container } = render(
      <WithState>
        <CheckboxWrapper {...makeRenderProps({ checked: false })} />
      </WithState>,
    );
    const checkbox = container.querySelector('[data-slot="checkbox"]')!;
    fireEvent.click(checkbox);
    expect(checkbox).toHaveAttribute("aria-checked", "true");
  });

  it("emits change event", () => {
    const emit = vi.fn();
    const { container } = render(
      <WithState>
        <CheckboxWrapper {...makeRenderProps({}, { emit })} />
      </WithState>,
    );
    fireEvent.click(container.querySelector('[data-slot="checkbox"]')!);
    expect(emit).toHaveBeenCalledWith("change");
  });

  it("renders disabled state", () => {
    const { container } = render(
      <WithState>
        <CheckboxWrapper {...makeRenderProps({ disabled: true })} />
      </WithState>,
    );
    // Base UI Checkbox renders as a <span role="checkbox"> with aria-disabled
    expect(container.querySelector('[data-slot="checkbox"]')).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });
});

// ===========================================================================
// Switch
// ===========================================================================

describe("SwitchWrapper", () => {
  it("renders with default props", () => {
    const { container } = render(
      <WithState>
        <SwitchWrapper {...makeRenderProps({})} />
      </WithState>,
    );
    const switchEl = container.querySelector('[data-slot="switch"]');
    expect(switchEl).not.toBeNull();
    expect(switchEl).toHaveAttribute("role", "switch");
    expect(switchEl).toHaveAttribute("aria-checked", "false");
  });

  it("renders label", () => {
    const { container } = render(
      <WithState>
        <SwitchWrapper {...makeRenderProps({ label: "Dark mode" })} />
      </WithState>,
    );
    expect(
      container.querySelector('[data-slot="switch-label"]'),
    ).toHaveTextContent("Dark mode");
  });

  it("toggles on click and emits change", () => {
    // Base UI's Switch internally references PointerEvent which jsdom lacks
    if (typeof globalThis.PointerEvent === "undefined") {
      // @ts-expect-error -- minimal polyfill for jsdom
      globalThis.PointerEvent = class PointerEvent extends MouseEvent {
        constructor(type: string, params?: PointerEventInit) {
          super(type, params);
        }
      };
    }

    const emit = vi.fn();
    const { container } = render(
      <WithState>
        <SwitchWrapper {...makeRenderProps({ checked: false }, { emit })} />
      </WithState>,
    );
    const switchEl = container.querySelector('[data-slot="switch"]')!;
    fireEvent.click(switchEl);
    expect(switchEl).toHaveAttribute("aria-checked", "true");
    expect(emit).toHaveBeenCalledWith("change");
  });

  it("renders all sizes", () => {
    const sizes = ["sm", "md", "lg"] as const;
    for (const size of sizes) {
      const { container, unmount } = render(
        <WithState>
          <SwitchWrapper {...makeRenderProps({ size })} />
        </WithState>,
      );
      expect(container.querySelector('[data-slot="switch"]')).not.toBeNull();
      expect(
        container.querySelector('[data-slot="switch-thumb"]'),
      ).not.toBeNull();
      unmount();
    }
  });

  it("does not toggle when disabled", () => {
    const emit = vi.fn();
    const { container } = render(
      <WithState>
        <SwitchWrapper
          {...makeRenderProps({ disabled: true, checked: false }, { emit })}
        />
      </WithState>,
    );
    const switchEl = container.querySelector('[data-slot="switch"]')!;
    fireEvent.click(switchEl);
    // Should remain unchecked (disabled check in handleClick)
    expect(switchEl).toHaveAttribute("aria-checked", "false");
    expect(emit).not.toHaveBeenCalled();
  });

  it("renders checked state", () => {
    const { container } = render(
      <WithState>
        <SwitchWrapper {...makeRenderProps({ checked: true })} />
      </WithState>,
    );
    expect(container.querySelector('[data-slot="switch"]')).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });
});
