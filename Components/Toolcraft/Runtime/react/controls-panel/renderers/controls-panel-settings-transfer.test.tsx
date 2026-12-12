import * as React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { defineToolcraft } from "../../../schema/define-toolcraft";
import { createToolcraftState } from "../../../state/create-template-state";
import { createToolcraftExternalStore } from "../../../composition/public-state";
import { ToolcraftStoreContext } from "../../app-shell/toolcraft-store-context";
import { ToolcraftDefaultsAuthoringProvider } from "../../app-shell/toolcraft-defaults-authoring";
import { createToolcraftSettingsPayload } from "../../app-shell/settings-transfer";
import { renderSettingsTransferControl } from "./controls-panel-settings-transfer-renderer";

function fixture() {
  const store = createToolcraftExternalStore(
    createToolcraftState(
      defineToolcraft({
        base: {
          identity: { id: "transfer", title: "Transfer" },
          canvas: { enabled: false },
          panels: {
            controls: {
              title: "Controls",
              sections: [
                {
                  id: "text",
                  controls: {
                    title: {
                      type: "text",
                      target: "title",
                      label: "Title",
                      defaultValue: "Initial",
                      applicability: { mode: "always" },
                    },
                  },
                },
              ],
            },
          },
        },
        modules: [],
      }),
    ),
  );
  const payload = {
    ...createToolcraftSettingsPayload(store.getState()),
    values: { title: "Imported" },
  };
  const save = vi.fn(async (_defaults: unknown) => {});
  function view(id = "actions") {
    return (
      <ToolcraftStoreContext.Provider value={store}>
        <ToolcraftDefaultsAuthoringProvider value={{ kind: "workspace", save }}>
          {renderSettingsTransferControl({ id, getState: store.getState })}
        </ToolcraftDefaultsAuthoringProvider>
      </ToolcraftStoreContext.Provider>
    );
  }
  return { store, payload, save, view };
}
function delayedFile() {
  let resolve!: (text: string) => void;
  vi.spyOn(HTMLInputElement.prototype, "click").mockImplementation(
    function (this: HTMLInputElement) {
      Object.defineProperty(this, "files", {
        value: {
          item: () => ({
            text: () =>
              new Promise<string>((done) => {
                resolve = done;
              }),
          }),
        },
      });
      this.dispatchEvent(new Event("change"));
    },
  );
  return async (text: string) => {
    await waitFor(() => expect(resolve).toBeDefined());
    await act(async () => resolve(text));
  };
}
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name });
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("holds all actions across a panel remount, then saves the imported current state", async () => {
  const f = fixture(),
    finish = delayedFile();
  const ui = render(f.view());
  fireEvent.click(button("Import Settings"));
  ui.rerender(f.view("remounted"));
  expect(button("Import Settings").disabled).toBe(true);
  expect(button("Export Settings").disabled).toBe(true);
  expect(button("Save State as Default").disabled).toBe(true);
  fireEvent.click(button("Save State as Default"));
  expect(f.save).not.toHaveBeenCalled();
  await finish(JSON.stringify(f.payload));
  expect(f.store.getState().values.title).toBe("Imported");
  fireEvent.click(button("Save State as Default"));
  await waitFor(() => expect(f.save).toHaveBeenCalledOnce());
  expect(f.save.mock.calls[0]![0]).toMatchObject({ state: { values: { title: "Imported" } } });
});

it("blocks file actions throughout a pending source write, including a remount", async () => {
  const f = fixture();
  let finish!: () => void;
  f.save.mockImplementation(
    () =>
      new Promise<void>((resolve) => {
        finish = resolve;
      }),
  );
  const ui = render(f.view());
  fireEvent.click(button("Save State as Default"));
  ui.rerender(f.view("remounted"));
  expect(button("Import Settings").disabled).toBe(true);
  expect(button("Export Settings").disabled).toBe(true);
  expect(button("Saving Defaults…").disabled).toBe(true);
  await act(async () => finish());
  expect(button("Import Settings").disabled).toBe(false);
});

it("releases cancelled and invalid imports without modifying defaults", async () => {
  const f = fixture();
  vi.spyOn(HTMLInputElement.prototype, "click").mockImplementation(
    function (this: HTMLInputElement) {
      this.dispatchEvent(new Event("cancel"));
    },
  );
  render(f.view());
  fireEvent.click(button("Import Settings"));
  await waitFor(() => expect(button("Import Settings").disabled).toBe(false));
  const finish = delayedFile();
  vi.spyOn(window, "alert").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  fireEvent.click(button("Import Settings"));
  await finish(JSON.stringify({ ...f.payload, appId: "another-app" }));
  expect(button("Save State as Default").disabled).toBe(false);
  expect(f.store.getState().values.title).toBe("Initial");
  expect(f.store.getState().history.undo).toHaveLength(0);
  expect(window.alert).toHaveBeenCalledOnce();
  expect(f.save).not.toHaveBeenCalled();
});

it("exports the latest values at click time", async () => {
  const f = fixture();
  const blobs: Blob[] = [];
  vi.stubGlobal("URL", {
    createObjectURL: vi.fn((blob: Blob) => {
      blobs.push(blob);
      return "blob:settings";
    }),
    revokeObjectURL: vi.fn(),
  });
  const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  render(f.view());
  f.store.dispatch({ type: "controls.setValue", target: "title", value: "Latest" });
  fireEvent.click(button("Export Settings"));
  expect(click).toHaveBeenCalledOnce();
  expect(blobs).toHaveLength(1);
  const text = await new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.readAsText(blobs[0]!);
  });
  expect(JSON.parse(text).values.title).toBe("Latest");
  await waitFor(() => expect(URL.revokeObjectURL).toHaveBeenCalledExactlyOnceWith("blob:settings"));
});
