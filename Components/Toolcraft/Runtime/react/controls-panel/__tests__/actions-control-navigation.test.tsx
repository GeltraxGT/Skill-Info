import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { ActionsControl } from "@repo/ui";
import { afterEach, expect, it, vi } from "vitest";

afterEach(cleanup);
const actions = Array.from({ length: 10 }, (_, i) => ({
  value: `action-${i}`,
  label: `Action ${i + 1}`,
}));

it.each([1, 2, 3, 4] as const)(
  "changes presentation only above four rows with %i columns",
  (buttonColumns) => {
    const options = Array.from({ length: buttonColumns * 4 + 1 }, (_, i) => `Action ${i}`);
    const view = render(
      <ActionsControl
        name="Recipes"
        actions={options.slice(0, -1)}
        buttonColumns={buttonColumns}
      />,
    );
    expect(screen.queryByRole("button", { name: "Next Recipes action" })).toBeNull();
    expect(
      view.container.querySelectorAll('[data-slot="actions-control-buttons"] button'),
    ).toHaveLength(buttonColumns * 4);
    view.rerender(
      <ActionsControl name="Recipes" actions={options} buttonColumns={buttonColumns} />,
    );
    expect(screen.getByRole("button", { name: "Next Recipes action" })).toBeTruthy();
    expect(view.container.querySelector('[data-slot="actions-control-buttons"]')).toBeNull();
  },
);

it("starts without executing, advances in order and stops at both ends", () => {
  const onAction = vi.fn();
  render(<ActionsControl name="Recipes" actions={actions} onAction={onAction} />);
  const previous = screen.getByRole("button", {
    name: "Previous Recipes action",
  }) as HTMLButtonElement;
  const next = screen.getByRole("button", { name: "Next Recipes action" }) as HTMLButtonElement;
  expect(onAction).not.toHaveBeenCalled();
  expect(previous.disabled).toBe(true);
  expect(screen.getByRole("button", { name: "Choose Recipes action" }).textContent).toContain(
    "Choose action",
  );
  for (const action of actions) fireEvent.click(next);
  expect(onAction.mock.calls.map(([value]) => value)).toEqual(actions.map(({ value }) => value));
  expect(next.disabled).toBe(true);
  fireEvent.click(previous);
  expect(onAction).toHaveBeenLastCalledWith("action-8");
  expect(screen.getByRole("button", { name: "Choose Recipes action" }).textContent).toContain(
    "Action 9",
  );
});

it("executes a menu command again when the same item is chosen", async () => {
  const onAction = vi.fn();
  render(<ActionsControl name="Recipes" actions={actions} onAction={onAction} showLabel={false} />);
  const trigger = screen.getByRole("button", { name: "Choose Recipes action" });
  for (let i = 0; i < 2; i += 1) {
    fireEvent.click(trigger);
    fireEvent.click(await screen.findByRole("menuitem", { name: "Action 4" }));
  }
  expect(onAction.mock.calls).toEqual([["action-3"], ["action-3"]]);
  fireEvent.click(screen.getByRole("button", { name: "Next Recipes action" }));
  expect(onAction).toHaveBeenLastCalledWith("action-4");
});

it("skips unavailable commands and reconciles navigation against the current list", () => {
  const onAction = vi.fn();
  const props = {
    name: "Recipes",
    actions,
    onAction,
    actionStates: { "action-0": { disabled: true }, "action-2": { loading: true } },
  };
  const view = render(<ActionsControl {...props} />);
  const next = screen.getByRole("button", { name: "Next Recipes action" });
  fireEvent.click(next);
  fireEvent.click(next);
  expect(onAction.mock.calls).toEqual([["action-1"], ["action-3"]]);
  fireEvent.click(screen.getByRole("button", { name: "Previous Recipes action" }));
  expect(onAction).toHaveBeenLastCalledWith("action-1");
  view.rerender(
    <ActionsControl {...props} actions={actions.filter(({ value }) => value !== "action-1")} />,
  );
  expect(screen.getByRole("button", { name: "Choose Recipes action" }).textContent).toContain(
    "Choose action",
  );
  fireEvent.click(next);
  expect(onAction).toHaveBeenLastCalledWith("action-3");
});

it("disables navigation and the menu when every action is unavailable", () => {
  render(
    <ActionsControl
      name="Recipes"
      actions={actions}
      actionStates={Object.fromEntries(actions.map(({ value }) => [value, { loading: true }]))}
    />,
  );
  for (const button of screen.getAllByRole("button"))
    expect((button as HTMLButtonElement).disabled).toBe(true);
});
