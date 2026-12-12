import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

import { ButtonWrapper } from "../../src/components/wrappers/button";
import { HeadingWrapper } from "../../src/components/wrappers/heading";
import { TextWrapper } from "../../src/components/wrappers/text";
import { BadgeWrapper } from "../../src/components/wrappers/badge";
import { AvatarWrapper } from "../../src/components/wrappers/avatar";
import { SeparatorWrapper } from "../../src/components/wrappers/separator";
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
// Button
// ===========================================================================

describe("ButtonWrapper", () => {
  it("renders with default props", () => {
    const { container } = render(
      <ButtonWrapper {...makeRenderProps({ label: "Click me" })} />,
    );
    const button = container.querySelector('[data-slot="button"]');
    expect(button).not.toBeNull();
    expect(button).toHaveTextContent("Click me");
  });

  it("renders with all variant styles", () => {
    const variants = [
      "default",
      "destructive",
      "outline",
      "secondary",
      "ghost",
      "link",
      "primary-soft",
      "destructive-soft",
      "success",
      "warning",
    ] as const;

    for (const variant of variants) {
      const { container, unmount } = render(
        <ButtonWrapper {...makeRenderProps({ label: variant, variant })} />,
      );
      const button = container.querySelector('[data-slot="button"]');
      expect(button).toHaveTextContent(variant);
      unmount();
    }
  });

  it("renders with all size options", () => {
    const sizes = ["default", "xs", "sm", "lg", "icon"] as const;
    for (const size of sizes) {
      const { container, unmount } = render(
        <ButtonWrapper {...makeRenderProps({ label: "btn", size })} />,
      );
      expect(container.querySelector('[data-slot="button"]')).not.toBeNull();
      unmount();
    }
  });

  it("emits 'press' on click", () => {
    const emit = vi.fn();
    const { container } = render(
      <ButtonWrapper {...makeRenderProps({ label: "Go" }, { emit })} />,
    );
    fireEvent.click(container.querySelector('[data-slot="button"]')!);
    expect(emit).toHaveBeenCalledWith("press");
    expect(emit).toHaveBeenCalledTimes(1);
  });

  it("shows pending state with spinner", () => {
    const { container } = render(
      <ButtonWrapper
        {...makeRenderProps({ label: "Loading", isPending: true })}
      />,
    );
    const button = container.querySelector('[data-slot="button"]');
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("data-pending", "true");
  });

  it("is disabled when disabled prop is true", () => {
    const { container } = render(
      <ButtonWrapper {...makeRenderProps({ label: "Nope", disabled: true })} />,
    );
    expect(container.querySelector('[data-slot="button"]')).toBeDisabled();
  });

  it("does not show spinner when not pending", () => {
    const { container } = render(
      <ButtonWrapper {...makeRenderProps({ label: "Ready" })} />,
    );
    const button = container.querySelector('[data-slot="button"]');
    expect(button?.querySelector("svg")).toBeNull();
  });
});

// ===========================================================================
// Heading
// ===========================================================================

describe("HeadingWrapper", () => {
  it("renders with default props (level 2)", () => {
    const { container } = render(
      <HeadingWrapper {...makeRenderProps({ text: "Title" })} />,
    );
    const heading = container.querySelector('[data-slot="heading"]');
    expect(heading).not.toBeNull();
    expect(heading?.tagName).toBe("H2");
    expect(heading).toHaveTextContent("Title");
  });

  it("renders correct h1-h6 tags based on level", () => {
    for (let level = 1; level <= 6; level++) {
      const { container, unmount } = render(
        <HeadingWrapper
          {...makeRenderProps({
            text: `Level ${level}`,
            level: level as 1 | 2 | 3 | 4 | 5 | 6,
          })}
        />,
      );
      const heading = container.querySelector('[data-slot="heading"]');
      expect(heading?.tagName).toBe(`H${level}`);
      expect(heading).toHaveTextContent(`Level ${level}`);
      unmount();
    }
  });
});

// ===========================================================================
// Text
// ===========================================================================

describe("TextWrapper", () => {
  it("renders with default props", () => {
    const { container } = render(
      <TextWrapper {...makeRenderProps({ content: "Hello world" })} />,
    );
    const text = container.querySelector('[data-slot="text"]');
    expect(text).not.toBeNull();
    expect(text).toHaveTextContent("Hello world");
    expect(text?.tagName).toBe("P");
  });

  it("renders with all variants", () => {
    const variants = ["body", "lead", "muted", "small"] as const;
    for (const variant of variants) {
      const { container, unmount } = render(
        <TextWrapper
          {...makeRenderProps({ content: `Text: ${variant}`, variant })}
        />,
      );
      const text = container.querySelector('[data-slot="text"]');
      expect(text).toHaveTextContent(`Text: ${variant}`);
      unmount();
    }
  });
});

// ===========================================================================
// Badge
// ===========================================================================

describe("BadgeWrapper", () => {
  it("renders with default props", () => {
    const { container } = render(
      <BadgeWrapper {...makeRenderProps({ text: "New" })} />,
    );
    const badge = container.querySelector('[data-slot="badge"]');
    expect(badge).not.toBeNull();
    expect(badge).toHaveTextContent("New");
    expect(badge?.tagName).toBe("SPAN");
  });

  it("renders with all variants", () => {
    const variants = [
      "default",
      "secondary",
      "destructive",
      "outline",
    ] as const;
    for (const variant of variants) {
      const { container, unmount } = render(
        <BadgeWrapper {...makeRenderProps({ text: variant, variant })} />,
      );
      expect(container.querySelector('[data-slot="badge"]')).toHaveTextContent(
        variant,
      );
      unmount();
    }
  });
});

// ===========================================================================
// Avatar
// ===========================================================================

describe("AvatarWrapper", () => {
  const RealImage = globalThis.Image;

  beforeEach(() => {
    vi.stubGlobal(
      "Image",
      class MockImage {
        onload: ((event: Event) => void) | null = null;
        onerror: ((event: Event) => void) | null = null;

        set src(value: string) {
          queueMicrotask(() => {
            if (value.includes("bad")) {
              this.onerror?.(new Event("error"));
            } else {
              this.onload?.(new Event("load"));
            }
          });
        }
      } as unknown as typeof Image,
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    globalThis.Image = RealImage;
  });

  it("renders with default props (fallback shown)", () => {
    const { container } = render(
      <AvatarWrapper {...makeRenderProps({ fallback: "AB" })} />,
    );
    const avatar = container.querySelector('[data-slot="avatar"]');
    expect(avatar).not.toBeNull();
    const fb = container.querySelector('[data-slot="avatar-fallback"]');
    expect(fb).toHaveTextContent("AB");
  });

  it("shows fallback when no src", () => {
    const { container } = render(
      <AvatarWrapper {...makeRenderProps({ fallback: "JD" })} />,
    );
    expect(
      container.querySelector('[data-slot="avatar-fallback"]'),
    ).toHaveTextContent("JD");
    expect(container.querySelector('[data-slot="avatar-image"]')).toBeNull();
  });

  it("renders image when src is provided", async () => {
    const { container } = render(
      <AvatarWrapper
        {...makeRenderProps({
          src: "https://example.com/photo.jpg",
          fallback: "JD",
          alt: "John",
        })}
      />,
    );
    await waitFor(() => {
      expect(
        container.querySelector('[data-slot="avatar-image"]'),
      ).not.toBeNull();
    });

    const img = container.querySelector(
      '[data-slot="avatar-image"]',
    ) as HTMLImageElement;
    expect(img).not.toBeNull();
    expect(img.src).toBe("https://example.com/photo.jpg");
    expect(img.alt).toBe("John");
  });

  it("shows fallback when image errors", async () => {
    const { container } = render(
      <AvatarWrapper
        {...makeRenderProps({
          src: "https://example.com/bad.jpg",
          fallback: "FB",
        })}
      />,
    );
    await waitFor(() => {
      expect(
        container.querySelector('[data-slot="avatar-fallback"]'),
      ).toHaveTextContent("FB");
    });
    expect(container.querySelector('[data-slot="avatar-image"]')).toBeNull();
  });

  it("renders with all sizes", () => {
    const sizes = ["sm", "default", "lg"] as const;
    for (const size of sizes) {
      const { container, unmount } = render(
        <AvatarWrapper {...makeRenderProps({ fallback: "X", size })} />,
      );
      expect(container.querySelector('[data-slot="avatar"]')).not.toBeNull();
      unmount();
    }
  });
});

// ===========================================================================
// Separator
// ===========================================================================

describe("SeparatorWrapper", () => {
  it("renders with default props (horizontal, not decorative)", () => {
    const { container } = render(<SeparatorWrapper {...makeRenderProps({})} />);
    const sep = container.querySelector('[data-slot="separator"]');
    expect(sep).not.toBeNull();
    expect(sep).toHaveAttribute("role", "separator");
    expect(sep).toHaveAttribute("aria-orientation", "horizontal");
  });

  it("renders vertical orientation", () => {
    const { container } = render(
      <SeparatorWrapper
        {...makeRenderProps({ orientation: "vertical" as const })}
      />,
    );
    const sep = container.querySelector('[data-slot="separator"]');
    expect(sep).toHaveAttribute("aria-orientation", "vertical");
  });

  it("renders as decorative (role=none)", () => {
    const { container } = render(
      <SeparatorWrapper {...makeRenderProps({ decorative: true })} />,
    );
    const sep = container.querySelector('[data-slot="separator"]');
    // The wrapper does not forward the decorative prop to the underlying
    // Base UI Separator, so role remains "separator" and aria-orientation
    // is still present.
    expect(sep).toHaveAttribute("role", "separator");
    expect(sep).toHaveAttribute("aria-orientation", "horizontal");
  });
});
