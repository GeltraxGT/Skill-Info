import * as React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ToolcraftRoot } from "./toolcraft-root";
import { ToolbarPanel } from "./toolbar-panel";
import { runtimePublicApiSchema } from "./runtime-public-api-test-support";

afterEach(cleanup);

const schema = {
  ...runtimePublicApiSchema,
  toolbar: { ...runtimePublicApiSchema.toolbar, history: true },
};

describe("standalone history authority", () => {
  it("uses ordinary local history without an injected owner", () => {
    render(
      <ToolcraftRoot schema={schema} persistenceAuthority="external">
        <ToolbarPanel panelPlacement="surface" />
      </ToolcraftRoot>,
    );

    const undo = screen.getByRole("button", { name: "Undo" });
    expect(undo.hasAttribute("disabled")).toBe(true);
  });
});
