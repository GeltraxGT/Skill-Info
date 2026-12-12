// =============================================================================
// SpecOp → Yjs Mutations
// =============================================================================
// Applies an array of SpecOps to a Y.Doc inside a single transaction.

import * as Y from "yjs";
import type { SpecOp } from "../types.js";
import { elementToYMap, yDocToTheme } from "./doc-schema.js";
import { generateThemeCSS } from "../theme/generate-css.js";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface OpReceipt {
  op: string;
  key?: string;
  ok: boolean;
  error?: string;
}

export interface ApplyOpsResult {
  applied: number;
  errors: string[];
  receipts: OpReceipt[];
}

// ---------------------------------------------------------------------------
// applyOps
// ---------------------------------------------------------------------------

/**
 * Apply an array of SpecOps to a Y.Doc.
 * All ops run inside a single `doc.transact()` so they appear as one
 * atomic update to connected clients.
 *
 * Returns the count of successfully applied ops, error messages, and
 * per-op receipts for acknowledgment.
 */
export function applyOps(doc: Y.Doc, ops: SpecOp[]): ApplyOpsResult {
  let applied = 0;
  const errors: string[] = [];
  const receipts: OpReceipt[] = [];

  doc.transact(() => {
    for (const op of ops) {
      const key = "key" in op ? (op as { key?: string }).key : undefined;
      try {
        applyOne(doc, op);
        applied++;
        receipts.push({
          op: op.op,
          ...(key !== undefined ? { key } : {}),
          ok: true,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        errors.push(`${op.op}: ${msg}`);
        receipts.push({
          op: op.op,
          ...(key !== undefined ? { key } : {}),
          ok: false,
          error: msg,
        });
      }
    }
  });

  return { applied, errors, receipts };
}

// ---------------------------------------------------------------------------
// Internal: apply a single op
// ---------------------------------------------------------------------------

function getElements(doc: Y.Doc): Y.Map<Y.Map<unknown>> {
  const ySpec = doc.getMap("spec");
  let yElements = ySpec.get("elements") as Y.Map<Y.Map<unknown>> | undefined;
  if (!yElements) {
    yElements = new Y.Map<Y.Map<unknown>>();
    ySpec.set("elements", yElements);
  }
  return yElements;
}

function applyOne(doc: Y.Doc, op: SpecOp): void {
  switch (op.op) {
    case "add_element": {
      const yElements = getElements(doc);

      // Create the element Y.Map
      const yEl = elementToYMap(doc, op.element);
      yElements.set(op.key, yEl);

      // Add to parent's children
      const yParent = yElements.get(op.parentKey);
      if (!yParent) {
        throw new Error(`parent element "${op.parentKey}" not found`);
      }
      let yChildren = yParent.get("children") as Y.Array<string> | undefined;
      if (!yChildren) {
        yChildren = new Y.Array<string>();
        yParent.set("children", yChildren);
      }
      if (
        op.index !== undefined &&
        op.index >= 0 &&
        op.index < yChildren.length
      ) {
        yChildren.insert(op.index, [op.key]);
      } else {
        yChildren.push([op.key]);
      }
      break;
    }

    case "remove_element": {
      const yElements = getElements(doc);
      yElements.delete(op.key);

      // Remove from all parents' children arrays
      yElements.forEach((yEl) => {
        const yChildren = yEl.get("children") as Y.Array<string> | undefined;
        if (yChildren) {
          for (let i = yChildren.length - 1; i >= 0; i--) {
            if (yChildren.get(i) === op.key) {
              yChildren.delete(i, 1);
            }
          }
        }
      });
      break;
    }

    case "update_props": {
      const yElements = getElements(doc);
      const yEl = yElements.get(op.key);
      if (!yEl) {
        throw new Error(`element "${op.key}" not found`);
      }
      let yProps = yEl.get("props") as Y.Map<unknown> | undefined;
      if (!yProps) {
        yProps = new Y.Map<unknown>();
        yEl.set("props", yProps);
      }
      for (const [k, v] of Object.entries(op.props)) {
        yProps.set(k, v);
      }
      break;
    }

    case "set_prop": {
      const yElements = getElements(doc);
      const yEl = yElements.get(op.key);
      if (!yEl) {
        throw new Error(`element "${op.key}" not found`);
      }
      let yProps = yEl.get("props") as Y.Map<unknown> | undefined;
      if (!yProps) {
        yProps = new Y.Map<unknown>();
        yEl.set("props", yProps);
      }
      yProps.set(op.prop, op.value);
      break;
    }

    case "remove_prop": {
      const yElements = getElements(doc);
      const yEl = yElements.get(op.key);
      if (!yEl) {
        throw new Error(`element "${op.key}" not found`);
      }
      const yProps = yEl.get("props") as Y.Map<unknown> | undefined;
      if (yProps) {
        yProps.delete(op.prop);
      }
      break;
    }

    case "reorder_children": {
      const yElements = getElements(doc);
      const yEl = yElements.get(op.key);
      if (!yEl) {
        throw new Error(`element "${op.key}" not found`);
      }
      let yChildren = yEl.get("children") as Y.Array<string> | undefined;
      if (!yChildren) {
        yChildren = new Y.Array<string>();
        yEl.set("children", yChildren);
      }
      // Replace entire array
      if (yChildren.length > 0) {
        yChildren.delete(0, yChildren.length);
      }
      if (op.children.length > 0) {
        yChildren.push(op.children);
      }
      break;
    }

    case "set_root": {
      const ySpec = doc.getMap("spec");
      ySpec.set("root", op.root);
      break;
    }

    case "replace_spec": {
      const ySpec = doc.getMap("spec");
      ySpec.set("root", op.spec.root);

      // Replace elements map
      const yElements = new Y.Map<Y.Map<unknown>>();
      for (const [key, element] of Object.entries(op.spec.elements)) {
        yElements.set(key, elementToYMap(doc, element));
      }
      ySpec.set("elements", yElements);
      break;
    }

    case "set_theme": {
      const yTheme = doc.getMap("theme");
      for (const [k, v] of Object.entries(op.theme)) {
        if (v !== undefined) {
          yTheme.set(k, v);
        }
      }

      // Auto-generate CSS from updated theme
      const themeParams = yDocToTheme(doc);
      const css = generateThemeCSS(themeParams);
      const yThemeCSS = doc.getText("themeCSS");
      if (yThemeCSS.length > 0) {
        yThemeCSS.delete(0, yThemeCSS.length);
      }
      yThemeCSS.insert(0, css);
      break;
    }

    case "set_theme_css": {
      const yCSS = doc.getText("themeCSS");
      if (yCSS.length > 0) {
        yCSS.delete(0, yCSS.length);
      }
      yCSS.insert(0, op.css);
      break;
    }
  }
}
