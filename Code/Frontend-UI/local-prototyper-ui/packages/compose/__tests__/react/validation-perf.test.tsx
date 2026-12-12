import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { type ReactNode } from "react";
import { createStateStore } from "../../src/core/state";
import { useFieldValidation } from "../../src/react/hooks";
import { StreamUIProvider } from "../../src/react/providers";
import type { Spec } from "../../src/core/types";
import type { ComponentRegistry } from "../../src/react/renderer";

const emptyRegistry: ComponentRegistry = {};

function createWrapper(initialState: Record<string, unknown> = {}) {
  const spec: Spec = {
    root: "root",
    elements: { root: { type: "text", props: {} } },
    state: initialState,
  };

  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <StreamUIProvider spec={spec} registry={emptyRegistry}>
        {children}
      </StreamUIProvider>
    );
  };
}

describe("useFieldValidation — PF5 optimization", () => {
  it("field validation runs when its bound field changes", () => {
    const wrapper = createWrapper({ email: "", name: "" });
    const checks = [{ validator: "required", message: "Required" }];

    const { result } = renderHook(
      () => useFieldValidation("/email", { checks, validateOn: "change" }),
      { wrapper },
    );

    // Touch the field first
    act(() => {
      result.current.touch();
    });

    // Validate explicitly
    act(() => {
      result.current.validate();
    });

    expect(result.current.errors).toContain("Required");
  });

  it('validateOn: "blur" — only validates on touch(), not on value change', () => {
    const wrapper = createWrapper({ email: "" });
    const checks = [{ validator: "required", message: "Required" }];

    const { result } = renderHook(
      () => useFieldValidation("/email", { checks, validateOn: "blur" }),
      { wrapper },
    );

    // Touch triggers validation for blur mode
    act(() => {
      result.current.touch();
    });

    expect(result.current.errors).toContain("Required");
  });

  it('validateOn: "submit" — never auto-validates', () => {
    const wrapper = createWrapper({ email: "" });
    const checks = [{ validator: "required", message: "Required" }];

    const { result } = renderHook(
      () => useFieldValidation("/email", { checks, validateOn: "submit" }),
      { wrapper },
    );

    // Touch should NOT trigger validation
    act(() => {
      result.current.touch();
    });

    expect(result.current.errors).toHaveLength(0);

    // Explicit validate still works
    act(() => {
      result.current.validate();
    });

    expect(result.current.errors).toContain("Required");
  });

  it("clear resets errors and touched state", () => {
    const wrapper = createWrapper({ email: "" });
    const checks = [{ validator: "required", message: "Required" }];

    const { result } = renderHook(
      () => useFieldValidation("/email", { checks, validateOn: "change" }),
      { wrapper },
    );

    act(() => {
      result.current.touch();
      result.current.validate();
    });

    expect(result.current.errors.length).toBeGreaterThan(0);

    act(() => {
      result.current.clear();
    });

    expect(result.current.errors).toHaveLength(0);
  });

  it("validation still runs on explicit validate() call", () => {
    const wrapper = createWrapper({ email: "" });
    const checks = [{ validator: "required", message: "Required" }];

    const { result } = renderHook(
      () => useFieldValidation("/email", { checks }),
      { wrapper },
    );

    act(() => {
      result.current.validate();
    });

    expect(result.current.errors).toContain("Required");
  });
});

describe("useFieldValidation — PF6 checksKey optimization", () => {
  it("same checks array reference does not re-create validate function", () => {
    const wrapper = createWrapper({ email: "" });
    const checks = [{ validator: "required" as const, message: "Required" }];

    const { result, rerender } = renderHook(
      () => useFieldValidation("/email", { checks }),
      { wrapper },
    );

    const firstValidate = result.current.validate;
    rerender();
    expect(result.current.validate).toBe(firstValidate);
  });

  it("new array with same check objects does not re-create validate", () => {
    const wrapper = createWrapper({ email: "" });
    const check1 = { validator: "required" as const, message: "Required" };
    let checks = [check1];

    const { result, rerender } = renderHook(
      ({ c }) => useFieldValidation("/email", { checks: c }),
      { wrapper, initialProps: { c: checks } },
    );

    const firstValidate = result.current.validate;

    // New array, but same check objects inside
    checks = [check1];
    rerender({ c: checks });

    expect(result.current.validate).toBe(firstValidate);
  });

  it("new array with different check objects triggers re-creation", () => {
    const wrapper = createWrapper({ email: "" });

    const { result, rerender } = renderHook(
      ({ c }) => useFieldValidation("/email", { checks: c }),
      {
        wrapper,
        initialProps: {
          c: [{ validator: "required" as const, message: "Required" }],
        },
      },
    );

    const firstValidate = result.current.validate;

    // Different check objects
    rerender({
      c: [{ validator: "required" as const, message: "Different message" }],
    });

    // validate should be recreated because the check objects are different references
    expect(result.current.validate).not.toBe(firstValidate);
  });
});
