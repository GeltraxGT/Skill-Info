import { describe, it, expect } from "vitest";
import React from "react";
import { ElementErrorBoundary } from "../../src/react/error-boundary";

/**
 * ElementErrorBoundary tests.
 * Note: React 19 + jsdom doesn't allow error boundaries to silently catch
 * render errors in tests — errors still propagate. We test the component's
 * structure and non-error behavior, plus the class API.
 */

describe("ElementErrorBoundary", () => {
  it("is a React class component", () => {
    expect(ElementErrorBoundary.prototype).toBeInstanceOf(React.Component);
  });

  it("has getDerivedStateFromError static method", () => {
    expect(typeof ElementErrorBoundary.getDerivedStateFromError).toBe(
      "function",
    );
  });

  it("getDerivedStateFromError returns hasError: true", () => {
    const result = ElementErrorBoundary.getDerivedStateFromError();
    expect(result).toEqual({ hasError: true });
  });

  it("has getDerivedStateFromProps static method", () => {
    expect(typeof ElementErrorBoundary.getDerivedStateFromProps).toBe(
      "function",
    );
  });

  it("getDerivedStateFromProps resets error when children change", () => {
    const props = {
      elementType: "Text",
      elementKey: "t1",
      children: <div>new</div>,
    };
    const state = {
      hasError: true,
      lastValidChildren: null,
      erroredChildren: <div>old</div>,
    };

    const result = ElementErrorBoundary.getDerivedStateFromProps(props, state);
    expect(result).toEqual({ hasError: false, erroredChildren: undefined });
  });

  it("getDerivedStateFromProps returns null when no error", () => {
    const props = { elementType: "Text", elementKey: "t1", children: <div /> };
    const state = {
      hasError: false,
      lastValidChildren: null,
      erroredChildren: undefined,
    };

    const result = ElementErrorBoundary.getDerivedStateFromProps(props, state);
    expect(result).toBeNull();
  });

  it("getDerivedStateFromProps returns null when same errored children", () => {
    const child = <div>same</div>;
    const props = { elementType: "Text", elementKey: "t1", children: child };
    const state = {
      hasError: true,
      lastValidChildren: null,
      erroredChildren: child,
    };

    const result = ElementErrorBoundary.getDerivedStateFromProps(props, state);
    expect(result).toBeNull();
  });

  it("initial state is correct", () => {
    const instance = new ElementErrorBoundary({
      elementType: "Button",
      elementKey: "b1",
    });

    expect(instance.state).toEqual({
      hasError: false,
      lastValidChildren: null,
      erroredChildren: undefined,
    });
  });

  it("render returns children when no error", () => {
    const child = <div>content</div>;
    const instance = new ElementErrorBoundary({
      elementType: "Text",
      elementKey: "t1",
      children: child,
    });
    instance.state = {
      hasError: false,
      lastValidChildren: null,
      erroredChildren: undefined,
    };

    expect(instance.render()).toBe(child);
  });

  it("render returns lastValidChildren when error", () => {
    const lastValid = <div>last good</div>;
    const instance = new ElementErrorBoundary({
      elementType: "Text",
      elementKey: "t1",
      children: <div>broken</div>,
    });
    instance.state = {
      hasError: true,
      lastValidChildren: lastValid,
      erroredChildren: undefined,
    };

    expect(instance.render()).toBe(lastValid);
  });

  it("render returns null when error and no lastValidChildren", () => {
    const instance = new ElementErrorBoundary({
      elementType: "Text",
      elementKey: "t1",
      children: <div>broken</div>,
    });
    instance.state = {
      hasError: true,
      lastValidChildren: null,
      erroredChildren: undefined,
    };

    expect(instance.render()).toBeNull();
  });
});
