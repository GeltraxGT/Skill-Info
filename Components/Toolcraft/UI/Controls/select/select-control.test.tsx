// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Select } from "../../../index";
afterEach(cleanup);
it("propagates disabled admission through the public Select and restores interaction", () => {
  const onValueChange = vi.fn();
  const props = {
    name: "Font",
    showLabel: false,
    value: "a",
    options: [
      { value: "a", label: "Arial" },
      { value: "g", label: "Georgia" },
    ],
    onValueChange,
  };
  const view = render(<Select {...props} disabled />);
  const trigger = screen.getByRole("combobox") as HTMLButtonElement;
  expect(trigger.disabled).toBe(true);
  fireEvent.click(trigger);
  expect(screen.queryByRole("option", { name: "Georgia" })).toBeNull();
  expect(onValueChange).not.toHaveBeenCalled();
  view.rerender(<Select {...props} disabled={false} />);
  expect((screen.getByRole("combobox") as HTMLButtonElement).disabled).toBe(false);
});

it("shows an unlisted value without creating an option or falsely selecting the first one", async () => {
  const onValueChange = vi.fn();
  render(<Select name="Page" value="/docs/installation" unlistedValueLabel="/docs/installation"
    options={[{ value: "/", label: "Home" }, { value: "/docs/introduction", label: "Docs" }]} onValueChange={onValueChange} />);
  const trigger = screen.getByRole("combobox");
  expect(trigger.textContent).toContain("/docs/installation");
  expect(onValueChange).not.toHaveBeenCalled();
  fireEvent.click(trigger);
  const choices = await screen.findAllByRole("option");
  expect(choices.map((option) => option.textContent)).toEqual(["Home", "Docs"]);
  expect(choices.every((option) => option.getAttribute("aria-selected") !== "true")).toBe(true);
  const docs = screen.getByRole("option", { name: "Docs" });
  fireEvent.focus(docs);
  await waitFor(() => expect(docs.getAttribute("tabindex")).toBe("0"));
  fireEvent.click(docs);
  expect(onValueChange).toHaveBeenCalledWith("/docs/introduction");
  expect(trigger.textContent).toContain("Docs");
});
it("keeps the existing first-option fallback unless an unlisted label is supplied", () => {
  render(<Select name="Font" value="missing" options={[{ value: "a", label: "Arial" }]} />);
  expect(screen.getByRole("combobox").textContent).toContain("Arial");
});
