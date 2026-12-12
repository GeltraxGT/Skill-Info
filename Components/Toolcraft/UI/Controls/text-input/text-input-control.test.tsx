// @vitest-environment jsdom
import * as React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { TextInput } from "../index";
afterEach(cleanup);
it("disables one grouped field and does not commit a draft on disable", () => {
  const commit = vi.fn();
  const { rerender } = render(<TextInput name="Height" value="600" commitOnBlur onValueChange={commit} />);
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "900" } });
  rerender(<TextInput name="Height" value="600" commitOnBlur disabled onValueChange={commit} />);
  fireEvent.blur(screen.getByRole("textbox"));
  expect((screen.getByRole("textbox") as HTMLInputElement).disabled).toBe(true);
  expect(commit).not.toHaveBeenCalled();
  rerender(<TextInput inputs={[
    { name: "Width", value: "800" }, { name: "Height", value: "600", disabled: true },
  ]} />);
  expect((screen.getByRole("textbox", { name: "Width" }) as HTMLInputElement).disabled).toBe(false);
  expect((screen.getByRole("textbox", { name: "Height" }) as HTMLInputElement).disabled).toBe(true);
});
it("associates each visible grouped label with its own input", () => {
  render(<TextInput inputs={[
    { name: "Website width", value: "1920" },
    { name: "Website height", value: "8000" },
  ]} />);
  const width = screen.getByRole("textbox", { name: "Website width" }) as HTMLInputElement;
  const height = screen.getByRole("textbox", { name: "Website height" }) as HTMLInputElement;
  expect(screen.getByLabelText("Website width")).toBe(width);
  expect(screen.getByLabelText("Website height")).toBe(height);
  expect(width.id).not.toBe(height.id);
  expect(width.labels?.[0]?.htmlFor).toBe(width.id);
  expect(height.labels?.[0]?.htmlFor).toBe(height.id);
});
it("reconciles a committed draft when the authority clamps it to the unchanged value", () => {
  const commit = vi.fn();
  render(
    <TextInput name="Height" showLabel={false} value="600" commitOnBlur onValueChange={commit} />,
  );
  const input = screen.getByRole("textbox", { name: "Height" });
  fireEvent.change(input, { target: { value: "999999" } });
  fireEvent.blur(input);
  expect(commit).toHaveBeenCalledWith("999999");
  expect((input as HTMLInputElement).value).toBe("600");
});
it("shows accepted committed values and preserves uncommitted drafts", () => {
  function Controlled() {
    const [value, setValue] = React.useState("600");
    return (
      <TextInput
        name="Height"
        showLabel={false}
        value={value}
        commitOnBlur
        onValueChange={(next) => setValue(String(Math.min(800, Number(next))))}
      />
    );
  }
  render(<Controlled />);
  const input = screen.getByRole("textbox", { name: "Height" });
  fireEvent.change(input, { target: { value: "999999" } });
  expect((input as HTMLInputElement).value).toBe("999999");
  fireEvent.blur(input);
  expect((input as HTMLInputElement).value).toBe("800");
});
