import { beforeEach, afterEach, describe, expect, it } from "vitest";
import { BridgeServer } from "@prototyperco/bridge";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import os from "node:os";
import path from "node:path";
import fs from "node:fs";

import { register as registerDesignCreate } from "../src/tools/design-create.js";
import { register as registerDesignUpdate } from "../src/tools/design-update.js";
import { register as registerDesignGet } from "../src/tools/design-get.js";
import { register as registerDesignTheme } from "../src/tools/design-theme.js";
import { register as registerDesignExport } from "../src/tools/design-export.js";
import { register as registerDesignClose } from "../src/tools/design-close.js";
import { _resetBridgeCheck, _setBridgeClient } from "../src/bridge/client.js";

type ToolResult = {
  content?: Array<{ type: "text"; text: string }>;
  isError?: boolean;
};

let server: BridgeServer;
let baseUrl: string;
let tmpDir: string;

beforeEach(async () => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "mcp-bridge-runtime-"));
  server = new BridgeServer({ port: 0, persistDir: tmpDir });
  const port = await server.start();
  baseUrl = `http://127.0.0.1:${port}`;

  process.env.PROTOTYPER_BRIDGE_URL = baseUrl;
  process.env.PROTOTYPER_PREVIEW_BASE_URL = "https://prototyper-ui.com";
  _resetBridgeCheck();
  _setBridgeClient(null);
});

afterEach(() => {
  server.stop();
  fs.rmSync(tmpDir, { recursive: true, force: true });
  delete process.env.PROTOTYPER_BRIDGE_URL;
  delete process.env.PROTOTYPER_PREVIEW_BASE_URL;
  _resetBridgeCheck();
  _setBridgeClient(null);
});

describe("@prototyperco/mcp bridge runtime", () => {
  it("runs the Bridge-backed golden path: create -> update -> get -> theme -> export -> close", async () => {
    const mcp = new McpServer({ name: "Prototyper UI", version: "test" });
    registerDesignCreate(mcp);
    registerDesignUpdate(mcp);
    registerDesignGet(mcp);
    registerDesignTheme(mcp);
    registerDesignExport(mcp);
    registerDesignClose(mcp);

    const create = await callTool(mcp, "design_create", {
      name: "Runtime Login",
      description: "A login form for runtime validation",
      spec: JSON.stringify({
        root: "card",
        elements: {
          card: {
            type: "Card",
            props: { className: "p-6 max-w-md mx-auto" },
            children: ["heading", "submit"],
          },
          heading: {
            type: "Heading",
            props: { children: "Log in" },
          },
          submit: {
            type: "Button",
            props: { children: "Sign in" },
          },
        },
      }),
    });

    expect(create.isError).not.toBe(true);
    const createBody = parseJsonContent(create);
    expect(createBody.source).toBe("bridge");
    expect(createBody.sessionId).toBeTruthy();

    const sessionId = createBody.sessionId as string;

    const update = await callTool(mcp, "design_update", {
      sessionId,
      description: "Tightened card spacing",
      patches: JSON.stringify([
        {
          op: "replace",
          path: "/elements/card/props/className",
          value: "p-8 max-w-sm mx-auto",
        },
      ]),
    });

    expect(update.isError).not.toBe(true);

    const get = await callTool(mcp, "design_get", {
      sessionId,
      include: "summary",
    });

    const summary = parseJsonContent(get);
    expect(summary.source).toBe("bridge");
    expect(summary.id).toBe(sessionId);
    expect(summary.componentCount).toBe(3);
    expect(summary.elementNames).toEqual(
      expect.arrayContaining(["card", "heading", "submit"]),
    );

    const bridgeState = await fetch(
      `${baseUrl}/api/sessions/${sessionId}/state`,
    ).then(
      (res) =>
        res.json() as Promise<{
          spec: {
            elements: Record<string, { props: Record<string, unknown> }>;
          };
        }>,
    );
    expect(bridgeState.spec.elements.card.props.className).toBe(
      "p-8 max-w-sm mx-auto",
    );

    const theme = await callTool(mcp, "design_theme", {
      sessionId,
      hue: 120,
      chroma: 0.2,
      radius: 10,
      description: "green and rounded",
    });
    expect(theme.isError).not.toBe(true);
    const themeBody = parseJsonContent(theme);
    expect(themeBody.source).toBe("bridge");
    expect(themeBody.theme).toMatchObject({
      hue: 120,
      chroma: 0.2,
      radius: 10,
    });

    const themedBridgeState = await fetch(
      `${baseUrl}/api/sessions/${sessionId}/state`,
    ).then(
      (res) =>
        res.json() as Promise<{
          theme: { hue: number; chroma: number; radius: number };
          themeCSS: string;
        }>,
    );
    expect(themedBridgeState.theme.hue).toBe(120);
    expect(themedBridgeState.theme.chroma).toBe(0.2);
    expect(themedBridgeState.theme.radius).toBe(10);
    expect(themedBridgeState.themeCSS).toContain(":root {");

    const exported = await callTool(mcp, "design_export", {
      sessionId,
      componentName: "RuntimeLoginCard",
      includeTheme: true,
      format: "react",
    });
    expect(exported.isError).not.toBe(true);
    const exportBody = parseJsonContent(exported);
    expect(exportBody.source).toBe("bridge");
    expect(exportBody.code).toContain("export function RuntimeLoginCard()");
    expect(exportBody.themeCSS).toContain(":root {");
    expect(exportBody.files).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          path: "components/runtime-login-card.tsx",
        }),
        expect.objectContaining({
          path: "styles/theme-tokens.css",
        }),
      ]),
    );

    const close = await callTool(mcp, "design_close", {
      sessionId,
      exportFirst: true,
    });
    expect(close.isError).not.toBe(true);
    const closeBody = parseJsonContent(close);
    expect(closeBody.source).toBe("bridge");
    expect(closeBody.closed).toBe(true);
    expect(closeBody.exported).toMatchObject({
      code: expect.stringContaining("export function RuntimeLogin()"),
      themeCSS: expect.stringContaining(":root {"),
    });

    const afterClose = await fetch(
      `${baseUrl}/api/sessions/${sessionId}/state`,
    );
    expect(afterClose.status).toBe(404);
  });
});

async function callTool(
  mcp: McpServer,
  name: string,
  args: Record<string, unknown>,
): Promise<ToolResult> {
  const tool = (
    mcp as unknown as {
      _registeredTools: Record<
        string,
        {
          handler: (
            input: Record<string, unknown>,
            extra: unknown,
          ) => Promise<ToolResult> | ToolResult;
        }
      >;
    }
  )._registeredTools[name];

  if (!tool) {
    throw new Error(`Missing tool: ${name}`);
  }

  return tool.handler(args, {});
}

function parseJsonContent(result: ToolResult): Record<string, unknown> {
  const text = result.content?.[0]?.text ?? "";
  const jsonStart = text.indexOf("{");
  if (jsonStart === -1) {
    throw new Error(`Tool response did not contain JSON: ${text}`);
  }

  return JSON.parse(text.slice(jsonStart)) as Record<string, unknown>;
}
