// =============================================================================
// Bridge Types — Shared types for the Yjs-powered Live Canvas
// =============================================================================
// Defined locally to avoid circular deps with @prototyperco/mcp or compose.

// ---------------------------------------------------------------------------
// Spec / UI Elements
// ---------------------------------------------------------------------------

/** A single UI element in the flat spec format. */
export interface UIElement {
  type: string;
  props: Record<string, unknown>;
  children?: string[];
}

/** Flat UI spec — the canonical format for stream-ui rendering. */
export interface Spec {
  root: string;
  elements: Record<string, UIElement>;
  state?: Record<string, unknown>;
}

// ---------------------------------------------------------------------------
// Theme
// ---------------------------------------------------------------------------

export interface ThemeParams {
  hue: number; // 0-360
  chroma: number; // 0-0.4
  lightness?: number; // 0-1
  grayChroma: number; // 0-0.03
  radius: number; // px
  font?: string;
}

// ---------------------------------------------------------------------------
// Session Metadata
// ---------------------------------------------------------------------------

export interface SessionMeta {
  id: string;
  name: string;
  description: string;
  revision: number;
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

// ---------------------------------------------------------------------------
// Spec Operations
// ---------------------------------------------------------------------------

export type SpecOp =
  | {
      op: "add_element";
      key: string;
      element: UIElement;
      parentKey: string;
      index?: number;
    }
  | { op: "remove_element"; key: string }
  | { op: "update_props"; key: string; props: Record<string, unknown> }
  | { op: "set_prop"; key: string; prop: string; value: unknown }
  | { op: "remove_prop"; key: string; prop: string }
  | { op: "reorder_children"; key: string; children: string[] }
  | { op: "set_root"; root: string }
  | { op: "replace_spec"; spec: Spec }
  | { op: "set_theme"; theme: Partial<ThemeParams> }
  | { op: "set_theme_css"; css: string };

// ---------------------------------------------------------------------------
// Defaults
// ---------------------------------------------------------------------------

export const DEFAULT_THEME: ThemeParams = {
  hue: 253.83,
  chroma: 0.195,
  lightness: 0.6204,
  grayChroma: 0.0015,
  radius: 8,
};

export const DEFAULT_SPEC: Spec = {
  root: "container",
  elements: {
    container: {
      type: "Card",
      props: { className: "p-6" },
      children: ["heading"],
    },
    heading: {
      type: "Heading",
      props: { level: 2, children: "New Design" },
    },
  },
};
