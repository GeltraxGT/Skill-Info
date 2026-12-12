"use client";

import { useEffect, useRef } from "react";
import type { HocuspocusProvider } from "@hocuspocus/provider";
import type { Spec } from "@prototyperco/compose/core";

interface RPCRequest {
  type: "rpc.request";
  requestId: string;
  method: string;
  params?: unknown;
}

export function useRPCHandler(
  provider: HocuspocusProvider | null,
  spec: Spec | null,
) {
  const specRef = useRef(spec);
  specRef.current = spec;

  useEffect(() => {
    if (!provider) return;

    function handleStateless({ payload }: { payload: string }) {
      let msg: RPCRequest;
      try {
        msg = JSON.parse(payload);
      } catch {
        return;
      }

      if (msg.type !== "rpc.request" || !msg.requestId) return;

      const result = executeRPC(msg.method, msg.params, specRef.current);

      provider!.sendStateless(
        JSON.stringify({
          type: "rpc.response",
          requestId: msg.requestId,
          ok: true,
          result,
        }),
      );
    }

    provider.on("stateless", handleStateless);
    return () => {
      provider.off("stateless", handleStateless);
    };
  }, [provider]);
}

function executeRPC(
  method: string,
  _params: unknown,
  spec: Spec | null,
): unknown {
  switch (method) {
    case "preview.validate": {
      if (!spec) return { valid: false, errors: ["No spec loaded"] };
      const errors: string[] = [];
      const elements = spec.elements || {};
      for (const [key, el] of Object.entries(elements)) {
        if (el.children) {
          for (const childKey of el.children) {
            if (!elements[childKey]) {
              errors.push(
                `Element "${key}" references missing child "${childKey}"`,
              );
            }
          }
        }
      }
      if (!elements[spec.root])
        errors.push(`Root element "${spec.root}" not found`);
      return {
        valid: errors.length === 0,
        errors,
        elementCount: Object.keys(elements).length,
      };
    }

    case "preview.getState": {
      return {
        hasSpec: !!spec,
        elementCount: spec ? Object.keys(spec.elements).length : 0,
        root: spec?.root,
        elementKeys: spec ? Object.keys(spec.elements) : [],
      };
    }

    case "preview.getAccessibilityTree": {
      const previewEl = document.querySelector("[data-slot='preview-content']");
      if (!previewEl) return { error: "Preview area not found" };

      let totalElements = 0;
      const tree = buildA11yTree(previewEl, 0, 8, () => totalElements++);
      return { tree, totalElements };
    }

    default:
      return { error: `Unknown RPC method: ${method}` };
  }
}

interface A11yNode {
  role: string;
  slot?: string;
  text?: string;
  children?: A11yNode[];
}

function buildA11yTree(
  el: Element,
  depth: number,
  maxDepth: number,
  countFn: () => void,
): A11yNode | null {
  if (depth >= maxDepth) return null;

  countFn();

  const role = el.getAttribute("role") || el.tagName.toLowerCase();
  const slot = el.getAttribute("data-slot") || undefined;

  // Extract direct text content (only from text nodes, not child elements)
  let text: string | undefined;
  for (const node of el.childNodes) {
    if (node.nodeType === Node.TEXT_NODE) {
      const t = node.textContent?.trim();
      if (t) {
        text = t.length > 80 ? t.slice(0, 77) + "..." : t;
        break;
      }
    }
  }

  const children: A11yNode[] = [];
  for (const child of el.children) {
    const tree = buildA11yTree(child, depth + 1, maxDepth, countFn);
    if (tree) children.push(tree);
  }

  return {
    role,
    ...(slot ? { slot } : {}),
    ...(text ? { text } : {}),
    ...(children.length ? { children } : {}),
  };
}
