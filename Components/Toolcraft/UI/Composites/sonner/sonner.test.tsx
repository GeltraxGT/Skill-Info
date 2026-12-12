// @vitest-environment jsdom
import * as React from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { toast } from "sonner";
import { Toaster } from "./sonner";

beforeEach(() => {
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
});
afterEach(() => { act(() => { toast.dismiss(); }); cleanup(); vi.unstubAllGlobals(); });

it.each(["dot", "icon", "none"] as const)("renders the %s indicator mode with the native toast lifecycle", async indicator => {
  render(<Toaster theme="dark" indicator={indicator} />);
  act(() => { toast.error(`Error with ${indicator}`, { id: indicator, duration: Infinity }); });
  const item = (await screen.findByText(`Error with ${indicator}`)).closest('[data-sonner-toast]')!;
  expect(Boolean(item.querySelector('[data-slot="toast-status-dot"]'))).toBe(indicator === "dot");
  expect(Boolean(item.querySelector('[data-icon] svg'))).toBe(indicator === "icon");
  expect(Boolean(item.querySelector('[data-icon]'))).toBe(indicator !== "none");
});

it("defaults to a dot, while preserving per-toast icon overrides and no-indicator requests", async () => {
  render(<Toaster theme="dark" />);
  act(() => {
    toast.error("Default marker", { id: "default", duration: Infinity });
    toast.error("No marker", { id: "none-override", icon: null, duration: Infinity });
    toast.info("Custom marker", { id: "custom", icon: <svg data-testid="custom-toast-icon" />, duration: Infinity });
  });
  expect((await screen.findByText("Default marker")).closest('[data-sonner-toast]')!.querySelector('[data-slot="toast-status-dot"]')).toBeTruthy();
  expect((await screen.findByText("No marker")).closest('[data-sonner-toast]')!.querySelector('[data-icon]')).toBeNull();
  expect((await screen.findByText("Custom marker")).closest('[data-sonner-toast]')!.querySelector('[data-slot="toast-status-dot"]')).toBeNull();
  expect(screen.getByTestId("custom-toast-icon")).toBeTruthy();
});

it("keeps design-system hooks when callers add toast options and classes", async () => {
  const { container } = render(<Toaster theme="dark" className="custom-host" style={{ opacity: 0.9 }}
    toastOptions={{ closeButton: true, classNames: { toast: "custom-toast", description: "custom-description" } }} />);
  act(() => { toast.error("Merged options", { id: "merged", description: "Details", duration: Infinity }); });
  const item = (await screen.findByText("Merged options")).closest('[data-sonner-toast]')!;
  expect(item.classList.contains("cn-toast")).toBe(true);
  expect(item.classList.contains("custom-toast")).toBe(true);
  expect(screen.getByText("Details").classList.contains("custom-description")).toBe(true);
  expect(screen.getByRole("button", { name: "Close toast" })).toBeTruthy();
  const host = container.querySelector('[data-sonner-toaster]') as HTMLElement;
  expect(host.classList.contains("toaster")).toBe(true);
  expect(host.classList.contains("custom-host")).toBe(true);
  expect(host.style.opacity).toBe("0.9");
  expect(host.style.getPropertyValue("--normal-bg")).toBe("var(--popover)");
});
