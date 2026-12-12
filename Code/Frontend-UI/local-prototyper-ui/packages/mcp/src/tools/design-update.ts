import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { getStore } from "../session/shared.js";
import {
  applyPatches,
  requireBridgeSessionId,
  resolveSession,
  withPresence,
} from "./design-helpers.js";
import type { Spec, JsonPatch } from "../session/types.js";
import {
  getBridgeClient,
  useBridge,
  appendBridgeHint,
} from "../bridge/client.js";
import type { SpecOp } from "@prototyperco/bridge-client";

/**
 * Convert JSON Patches (RFC 6902) to SpecOps for the bridge server.
 * Best-effort mapping — complex deep patches fall back to replace_spec.
 */
function patchesToOps(patches: JsonPatch[], currentSpec: Spec): SpecOp[] {
  const ops: SpecOp[] = [];

  for (const patch of patches) {
    const segments = patch.path.split("/").filter(Boolean);

    // /root
    if (segments[0] === "root" && segments.length === 1) {
      if (patch.op === "replace" || patch.op === "add") {
        ops.push({ op: "set_root", root: patch.value as string });
      }
      continue;
    }

    // /elements/<key> — add or replace whole element
    if (
      segments[0] === "elements" &&
      segments.length === 2 &&
      (patch.op === "add" || patch.op === "replace")
    ) {
      const key = segments[1];
      const element = patch.value as {
        type: string;
        props: Record<string, unknown>;
        children?: string[];
      };
      // For "add" we need a parentKey, but RFC 6902 doesn't carry one.
      // Fall through to replace_spec for safety.
      ops.push({
        op: "replace_spec",
        spec: (() => {
          const s = structuredClone(currentSpec);
          s.elements[key] = element;
          return s;
        })(),
      });
      continue;
    }

    // /elements/<key> — remove
    if (
      segments[0] === "elements" &&
      segments.length === 2 &&
      patch.op === "remove"
    ) {
      ops.push({ op: "remove_element", key: segments[1] });
      continue;
    }

    // /elements/<key>/props/<prop>
    if (
      segments[0] === "elements" &&
      segments.length === 4 &&
      segments[2] === "props"
    ) {
      const key = segments[1];
      const prop = segments[3];
      if (patch.op === "add" || patch.op === "replace") {
        ops.push({ op: "set_prop", key, prop, value: patch.value });
      } else if (patch.op === "remove") {
        ops.push({ op: "remove_prop", key, prop });
      }
      continue;
    }

    // /elements/<key>/children
    if (
      segments[0] === "elements" &&
      segments.length === 3 &&
      segments[2] === "children" &&
      (patch.op === "add" || patch.op === "replace")
    ) {
      ops.push({
        op: "reorder_children",
        key: segments[1],
        children: patch.value as string[],
      });
      continue;
    }

    // Anything else — apply patches locally and replace_spec
    const patched = structuredClone(currentSpec);
    const { spec: fullPatched } = applyPatches(patched, [patch]);
    ops.push({ op: "replace_spec", spec: fullPatched });
  }

  return ops;
}

export function register(server: McpServer): void {
  server.tool(
    "design_update",
    "Update the spec of an active design session. Prefer compact JSON Patch operations (RFC 6902) for iterative refinements. Use full replacement spec only for wholesale rewrites.",
    {
      sessionId: z
        .string()
        .optional()
        .describe(
          "Session id for this design session. In file-backed mode, omitting it uses the local active session.",
        ),
      spec: z
        .string()
        .optional()
        .describe(
          "Full replacement spec as JSON string. Avoid this for small edits because clients may echo the entire payload in transcripts. Reserve it for major restructures.",
        ),
      patches: z
        .string()
        .optional()
        .describe(
          "Preferred for most follow-up edits. Compact JSON Patch array (RFC 6902) as JSON string for targeted changes instead of replacing the whole spec.",
        ),
      description: z
        .string()
        .optional()
        .describe(
          'Short change summary, e.g. "Tightened spacing in header". Keep this concise.',
        ),
    },
    { readOnlyHint: false, destructiveHint: false, openWorldHint: false },
    async ({ sessionId, spec: specStr, patches: patchesStr, description }) => {
      try {
        // Validate: exactly one of spec or patches
        if (specStr && patchesStr) {
          return {
            content: [
              {
                type: "text" as const,
                text: "Provide either spec or patches, not both.",
              },
            ],
            isError: true,
          };
        }
        if (!specStr && !patchesStr) {
          return {
            content: [
              {
                type: "text" as const,
                text: "Provide either spec (full replacement) or patches (JSON Patch array).",
              },
            ],
            isError: true,
          };
        }

        // --- Bridge path ---
        if (await useBridge()) {
          const client = getBridgeClient();
          const id = requireBridgeSessionId(sessionId, "design_update");
          const presenceSummary = description || "Updating spec";

          return withPresence(client, id, presenceSummary, async () => {
            let ops: SpecOp[];

            if (specStr) {
              let parsedSpec: Spec;
              try {
                parsedSpec = JSON.parse(specStr) as Spec;
              } catch (e) {
                return {
                  content: [
                    {
                      type: "text" as const,
                      text: `Invalid JSON in spec: ${e instanceof Error ? e.message : String(e)}`,
                    },
                  ],
                  isError: true,
                };
              }

              if (!parsedSpec.root || !parsedSpec.elements) {
                return {
                  content: [
                    {
                      type: "text" as const,
                      text: 'Invalid spec: must contain "root" and "elements" properties.',
                    },
                  ],
                  isError: true,
                };
              }

              ops = [{ op: "replace_spec", spec: parsedSpec }];
            } else {
              let parsedPatches: JsonPatch[];
              try {
                parsedPatches = JSON.parse(patchesStr!) as JsonPatch[];
              } catch (e) {
                return {
                  content: [
                    {
                      type: "text" as const,
                      text: `Invalid JSON in patches: ${e instanceof Error ? e.message : String(e)}`,
                    },
                  ],
                  isError: true,
                };
              }

              if (!Array.isArray(parsedPatches)) {
                return {
                  content: [
                    {
                      type: "text" as const,
                      text: "Patches must be a JSON array of RFC 6902 operations.",
                    },
                  ],
                  isError: true,
                };
              }

              // Get current state to convert patches
              const state = await client.getSession(id);
              ops = patchesToOps(parsedPatches, state.spec);
            }

            const idempotencyKey = crypto.randomUUID();
            const result = await client.applyOps(id, {
              ops,
              agentId: "claude",
              idempotencyKey,
            });

            // Try RPC validation — best-effort
            let validation: { ok: boolean; error?: string } | undefined;
            try {
              const state = await client.getSession(id);
              const rpcRes = await client.rpc(id, "preview.validate", {
                spec: state.spec,
              });
              if (rpcRes.ok) {
                validation = { ok: true };
              } else {
                validation = {
                  ok: false,
                  error: "error" in rpcRes ? rpcRes.error : "Unknown",
                };
              }
            } catch {
              // No viewers connected or RPC failed — skip validation
            }

            // Best-effort a11y tree snapshot for visual feedback
            let renderedSummary: string | undefined;
            try {
              const a11yRes = await client.rpc(
                id,
                "preview.getAccessibilityTree",
                {},
                5_000,
              );
              if (a11yRes.ok) {
                const { tree, totalElements } = a11yRes.result as {
                  tree: A11yNode;
                  totalElements: number;
                };
                renderedSummary = formatA11ySummary(tree, totalElements);
              }
            } catch {
              // No viewers connected or RPC failed — skip
            }

            const responseData: Record<string, unknown> = {
              revision: result.revision,
              applied: result.applied,
              errors: result.errors,
              idempotencyKey,
              source: "bridge",
            };

            if (validation) {
              responseData.validation = validation;
            }

            // Update done summary with op count
            await client
              .setPresence(id, {
                agentId: "claude",
                status: "done",
                summary: `Applied ${result.applied} operation${result.applied !== 1 ? "s" : ""}`,
                name: "Claude",
              })
              .catch(() => {});

            const content: Array<{ type: "text"; text: string }> = [
              {
                type: "text" as const,
                text: JSON.stringify(responseData, null, 2),
              },
            ];

            if (renderedSummary) {
              content.push({
                type: "text" as const,
                text: renderedSummary,
              });
            }

            return { content };
          });
        }

        // --- File-based fallback ---
        const session = resolveSession(sessionId);
        const store = getStore();

        let newSpec: Spec;
        let parsedPatches: JsonPatch[] | undefined;
        const validationIssues: string[] = [];

        if (specStr) {
          // Full replacement
          try {
            newSpec = JSON.parse(specStr) as Spec;
          } catch (e) {
            return {
              content: [
                {
                  type: "text" as const,
                  text: `Invalid JSON in spec: ${e instanceof Error ? e.message : String(e)}`,
                },
              ],
              isError: true,
            };
          }

          if (!newSpec.root || !newSpec.elements) {
            return {
              content: [
                {
                  type: "text" as const,
                  text: 'Invalid spec: must contain "root" and "elements" properties.',
                },
              ],
              isError: true,
            };
          }

          store.updateSpec(session.id, newSpec);
        } else {
          // JSON Patch mode
          try {
            parsedPatches = JSON.parse(patchesStr!) as JsonPatch[];
          } catch (e) {
            return {
              content: [
                {
                  type: "text" as const,
                  text: `Invalid JSON in patches: ${e instanceof Error ? e.message : String(e)}`,
                },
              ],
              isError: true,
            };
          }

          if (!Array.isArray(parsedPatches)) {
            return {
              content: [
                {
                  type: "text" as const,
                  text: "Patches must be a JSON array of RFC 6902 operations.",
                },
              ],
              isError: true,
            };
          }

          const { spec: patchedSpec, warnings } = applyPatches(
            session.spec,
            parsedPatches,
          );
          validationIssues.push(...warnings);
          newSpec = patchedSpec;
          store.updateSpec(session.id, newSpec, parsedPatches);
        }

        // Update description if provided
        if (description) {
          session.description = description;
          store.persist(session);
        }

        const updated = store.get(session.id)!;
        const componentCount = Object.keys(updated.spec.elements).length;

        const content: Array<{ type: "text"; text: string }> = [
          {
            type: "text" as const,
            text: JSON.stringify(
              {
                revision: updated.revision,
                componentCount,
                validationIssues,
              },
              null,
              2,
            ),
          },
        ];

        return { content: appendBridgeHint(content, false) };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error updating session: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}

// ---------------------------------------------------------------------------
// A11y tree types & summary formatter
// ---------------------------------------------------------------------------

interface A11yNode {
  role: string;
  slot?: string;
  text?: string;
  children?: A11yNode[];
}

/**
 * Flatten the a11y tree into a human-readable summary.
 * Produces output like:
 *   Rendered: 24 elements
 *   - h1: "Ship beautiful products"
 *   - Button: "Get started free"
 *   - p: "Build faster with ..."
 */
function formatA11ySummary(tree: A11yNode, totalElements: number): string {
  const lines: string[] = [`Rendered: ${totalElements} elements`];
  collectSummaryLines(tree, lines, 0);
  return lines.join("\n");
}

/** Recursively collect notable elements (those with text or a data-slot). */
function collectSummaryLines(
  node: A11yNode,
  lines: string[],
  depth: number,
): void {
  // Use the component type from data-slot if available, otherwise the role/tag
  const label = node.slot || node.role;

  if (node.text) {
    const indent = "  ".repeat(depth);
    lines.push(`${indent}- ${label}: "${node.text}"`);
  } else if (node.slot) {
    // Include slotted components even without text
    const indent = "  ".repeat(depth);
    lines.push(`${indent}- ${label}`);
  }

  if (node.children) {
    for (const child of node.children) {
      collectSummaryLines(
        child,
        lines,
        node.slot || node.text ? depth + 1 : depth,
      );
    }
  }
}
