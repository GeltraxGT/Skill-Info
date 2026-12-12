import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { requireBridgeSessionId, resolveSession } from "./design-helpers.js";
import {
  getBridgeClient,
  useBridge,
  appendBridgeHint,
} from "../bridge/client.js";

export function register(server: McpServer): void {
  server.tool(
    "design_get",
    "Get details about a design session at varying levels of detail. Prefer summary when planning incremental edits; use spec-only or full only when you truly need the full tree.",
    {
      sessionId: z
        .string()
        .optional()
        .describe(
          "Session id for this design session. In file-backed mode, omitting it uses the local active session.",
        ),
      include: z
        .enum(["full", "summary", "spec-only", "theme-only"])
        .optional()
        .default("summary")
        .describe(
          "Level of detail to return. Summary is preferred before planning patch-based updates.",
        ),
    },
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async ({ sessionId, include }) => {
      try {
        const level = include ?? "summary";

        // --- Bridge path ---
        if (await useBridge()) {
          const client = getBridgeClient();
          const id = requireBridgeSessionId(sessionId, "design_get");
          const state = await client.getSession(id);

          // Try to get live browser state via RPC (best-effort)
          let browserState: unknown | undefined;
          try {
            const rpcRes = await client.rpc(id, "preview.getState");
            if (rpcRes.ok && "result" in rpcRes) {
              browserState = rpcRes.result;
            }
          } catch {
            // No viewers connected or RPC failed — use server state only
          }

          let result: Record<string, unknown>;

          switch (level) {
            case "summary":
              result = {
                id: state.meta.id,
                name: state.meta.name,
                description: state.meta.description,
                revision: state.meta.revision,
                componentCount: Object.keys(state.spec.elements).length,
                elementNames: Object.keys(state.spec.elements),
                theme: state.theme,
                source: "bridge",
              };
              if (browserState) result.browserState = browserState;
              break;

            case "full":
              result = {
                id: state.meta.id,
                name: state.meta.name,
                description: state.meta.description,
                revision: state.meta.revision,
                componentCount: Object.keys(state.spec.elements).length,
                spec: state.spec,
                theme: state.theme,
                themeCSS: state.themeCSS,
                source: "bridge",
              };
              if (browserState) result.browserState = browserState;
              break;

            case "spec-only":
              result = {
                spec: state.spec,
              };
              if (browserState) result.browserState = browserState;
              break;

            case "theme-only":
              result = {
                theme: state.theme,
                themeCSS: state.themeCSS,
              };
              break;

            default:
              result = {
                id: state.meta.id,
                name: state.meta.name,
                revision: state.meta.revision,
              };
          }

          return {
            content: [
              {
                type: "text" as const,
                text: JSON.stringify(result, null, 2),
              },
            ],
          };
        }

        // --- File-based fallback ---
        const session = resolveSession(sessionId);

        let result: Record<string, unknown>;

        switch (level) {
          case "summary":
            result = {
              id: session.id,
              name: session.name,
              description: session.description,
              revision: session.revision,
              componentCount: Object.keys(session.spec.elements).length,
              elementNames: Object.keys(session.spec.elements),
              theme: session.theme,
              createdAt: session.createdAt,
              updatedAt: session.updatedAt,
            };
            break;

          case "full":
            result = {
              id: session.id,
              name: session.name,
              description: session.description,
              revision: session.revision,
              componentCount: Object.keys(session.spec.elements).length,
              spec: session.spec,
              theme: session.theme,
              themeCSS: session.themeCSS,
              createdAt: session.createdAt,
              updatedAt: session.updatedAt,
              historyLength: session.history.length,
            };
            break;

          case "spec-only":
            result = {
              spec: session.spec,
            };
            break;

          case "theme-only":
            result = {
              theme: session.theme,
              themeCSS: session.themeCSS,
            };
            break;

          default:
            result = {
              id: session.id,
              name: session.name,
              revision: session.revision,
            };
        }

        const content: Array<{ type: "text"; text: string }> = [
          {
            type: "text" as const,
            text: JSON.stringify(result, null, 2),
          },
        ];

        return { content: appendBridgeHint(content, false) };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error getting session: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
