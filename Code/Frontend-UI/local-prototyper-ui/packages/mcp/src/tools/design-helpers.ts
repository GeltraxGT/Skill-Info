import { getStore } from "../session/shared.js";
import type { DesignSession, Spec, JsonPatch } from "../session/types.js";
import type { BridgeClient } from "@prototyperco/bridge-client";

/**
 * Wrap an async operation with presence lifecycle.
 * Sets "working" at start, "done" on success, "error" on failure.
 * All presence calls are best-effort — failures are silently ignored
 * so the actual tool operation is never blocked by presence issues.
 */
export async function withPresence<T>(
  client: BridgeClient,
  sessionId: string,
  summary: string,
  fn: () => Promise<T>,
): Promise<T> {
  try {
    await client
      .setPresence(sessionId, {
        agentId: "claude",
        status: "working",
        summary,
        name: "Claude",
      })
      .catch(() => {});
    const result = await fn();
    await client
      .setPresence(sessionId, {
        agentId: "claude",
        status: "done",
        summary: "Complete",
        name: "Claude",
      })
      .catch(() => {});
    return result;
  } catch (err) {
    await client
      .setPresence(sessionId, {
        agentId: "claude",
        status: "error",
        summary: String(err),
        name: "Claude",
      })
      .catch(() => {});
    throw err;
  }
}

/**
 * Require an explicit session id when operating against the Bridge.
 * The file-backed fallback can still use the local active session, but the
 * Bridge transport does not have a shared "active" alias.
 */
export function requireBridgeSessionId(
  sessionId: string | undefined,
  toolName: string,
): string {
  if (!sessionId) {
    throw new Error(
      `Bridge-backed ${toolName} requires an explicit sessionId. Call design_create first and pass the returned sessionId.`,
    );
  }

  return sessionId;
}

/**
 * Resolve a session by explicit id or fall back to the active session.
 * Throws with a user-friendly message if neither is available.
 */
export function resolveSession(sessionId?: string): DesignSession {
  const store = getStore();
  if (sessionId) {
    const session = store.get(sessionId);
    if (!session) throw new Error(`Session not found: ${sessionId}`);
    return session;
  }
  const active = store.getActive();
  if (!active)
    throw new Error("No active session. Create one with design_create first.");
  return active;
}

/**
 * Convert a session name to PascalCase for use as a React component name.
 * "Login Page" -> "LoginPage", "my-form" -> "MyForm"
 */
export function toPascalCase(name: string): string {
  return name
    .replace(/[^a-zA-Z0-9\s-_]/g, "")
    .split(/[\s\-_]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("");
}

/**
 * Convert a PascalCase or camelCase name to kebab-case.
 * "Card" -> "card", "NumberField" -> "number-field"
 */
export function toKebabCase(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

/**
 * Apply a limited set of JSON Patch (RFC 6902) operations to a spec.
 * Supports add/replace/remove on:
 *   /elements/<key>
 *   /elements/<key>/props/<prop>
 *   /elements/<key>/children
 *   /root
 *   /state
 *   /state/<key>
 *
 * Returns { spec, warnings } where warnings lists unsupported paths.
 */
export function applyPatches(
  original: Spec,
  patches: JsonPatch[],
): { spec: Spec; warnings: string[] } {
  const spec: Spec = structuredClone(original);
  const warnings: string[] = [];

  for (const patch of patches) {
    const segments = patch.path.split("/").filter(Boolean);

    try {
      if (segments[0] === "root" && segments.length === 1) {
        if (patch.op === "replace" || patch.op === "add") {
          spec.root = patch.value as string;
        } else if (patch.op === "remove") {
          warnings.push(`Cannot remove /root — it is required`);
        }
        continue;
      }

      if (segments[0] === "state") {
        if (segments.length === 1) {
          if (patch.op === "add" || patch.op === "replace") {
            spec.state = patch.value as Record<string, unknown>;
          } else if (patch.op === "remove") {
            delete spec.state;
          }
        } else if (segments.length === 2) {
          const stateKey = segments[1];
          if (patch.op === "add" || patch.op === "replace") {
            if (!spec.state) spec.state = {};
            spec.state[stateKey] = patch.value;
          } else if (patch.op === "remove") {
            if (spec.state) delete spec.state[stateKey];
          }
        } else {
          warnings.push(`Unsupported deep state path: ${patch.path}`);
        }
        continue;
      }

      if (segments[0] !== "elements") {
        warnings.push(`Unsupported path: ${patch.path}`);
        continue;
      }

      const elementKey = segments[1];
      if (!elementKey) {
        warnings.push(`Unsupported path: ${patch.path}`);
        continue;
      }

      // /elements/<key>
      if (segments.length === 2) {
        if (patch.op === "add" || patch.op === "replace") {
          spec.elements[elementKey] = patch.value as Spec["elements"][string];
        } else if (patch.op === "remove") {
          delete spec.elements[elementKey];
        }
        continue;
      }

      // /elements/<key>/props/<prop>
      if (segments.length === 4 && segments[2] === "props") {
        const propKey = segments[3];
        const el = spec.elements[elementKey];
        if (!el) {
          warnings.push(`Element not found: ${elementKey}`);
          continue;
        }
        if (patch.op === "add" || patch.op === "replace") {
          el.props[propKey] = patch.value;
        } else if (patch.op === "remove") {
          delete el.props[propKey];
        }
        continue;
      }

      // /elements/<key>/children
      if (segments.length === 3 && segments[2] === "children") {
        const el = spec.elements[elementKey];
        if (!el) {
          warnings.push(`Element not found: ${elementKey}`);
          continue;
        }
        if (patch.op === "add" || patch.op === "replace") {
          el.children = patch.value as string[];
        } else if (patch.op === "remove") {
          delete el.children;
        }
        continue;
      }

      // /elements/<key>/type, /elements/<key>/visible, etc.
      if (segments.length === 3) {
        const el = spec.elements[elementKey];
        if (!el) {
          warnings.push(`Element not found: ${elementKey}`);
          continue;
        }
        const field = segments[2] as keyof typeof el;
        if (patch.op === "add" || patch.op === "replace") {
          (el as unknown as Record<string, unknown>)[field] = patch.value;
        } else if (patch.op === "remove") {
          delete (el as unknown as Record<string, unknown>)[field];
        }
        continue;
      }

      warnings.push(`Unsupported deep path: ${patch.path}`);
    } catch (e) {
      warnings.push(
        `Error applying patch at ${patch.path}: ${e instanceof Error ? e.message : String(e)}`,
      );
    }
  }

  return { spec, warnings };
}

/**
 * Recursively convert a Compose spec into JSX source code.
 */
export function specToJSX(spec: Spec, indent = 2): string {
  function renderElement(key: string, depth: number): string {
    const el = spec.elements[key];
    if (!el) return "";
    const pad = " ".repeat(depth * 2);
    const propsStr = Object.entries(el.props || {})
      .filter(([k]) => k !== "children")
      .map(([k, v]) => {
        if (typeof v === "string") return `${k}="${v}"`;
        return `${k}={${JSON.stringify(v)}}`;
      })
      .join(" ");

    const childrenProp = el.props?.children;
    const childKeys = el.children || [];

    if (childKeys.length === 0 && typeof childrenProp === "string") {
      return propsStr
        ? `${pad}<${el.type} ${propsStr}>${childrenProp}</${el.type}>`
        : `${pad}<${el.type}>${childrenProp}</${el.type}>`;
    }
    if (childKeys.length === 0 && !childrenProp) {
      return propsStr
        ? `${pad}<${el.type} ${propsStr} />`
        : `${pad}<${el.type} />`;
    }

    const childJSX = childKeys
      .map((k) => renderElement(k, depth + 1))
      .filter(Boolean)
      .join("\n");
    const opening = propsStr
      ? `${pad}<${el.type} ${propsStr}>`
      : `${pad}<${el.type}>`;

    if (childJSX) {
      return `${opening}\n${childJSX}\n${pad}</${el.type}>`;
    }
    return `${opening}</${el.type}>`;
  }

  return renderElement(spec.root, indent);
}

/**
 * Collect all unique element types used in a spec.
 */
export function collectElementTypes(spec: Spec): string[] {
  const types = new Set<string>();
  for (const el of Object.values(spec.elements)) {
    types.add(el.type);
  }
  return Array.from(types).sort();
}

/**
 * Generate a complete React component from a spec.
 */
export function generateComponentCode(
  spec: Spec,
  componentName: string,
  importPrefix: string,
): string {
  const types = collectElementTypes(spec);
  const imports = types
    .map((t) => `import { ${t} } from "${importPrefix}/${toKebabCase(t)}";`)
    .join("\n");

  const jsx = specToJSX(spec);

  return `"use client";

${imports}

export function ${componentName}() {
  return (
${jsx}
  );
}
`;
}
