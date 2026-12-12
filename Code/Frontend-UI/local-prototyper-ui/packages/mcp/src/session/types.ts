// =============================================================================
// Session Types — Live Canvas session management
// =============================================================================

// ---------------------------------------------------------------------------
// Minimal types from @prototyperco/compose (defined locally to avoid
// requiring the compose package to be built for MCP to compile)
// ---------------------------------------------------------------------------

/** A single UI element in the flat spec format. */
export interface UIElement {
  type: string;
  props: Record<string, unknown>;
  children?: string[];
  visible?: unknown;
  on?: Record<string, unknown>;
  repeat?: unknown;
  watch?: Record<string, unknown>;
}

/** Flat UI spec — the canonical format for compose rendering. */
export interface Spec {
  root: string;
  elements: Record<string, UIElement>;
  state?: Record<string, unknown>;
}

/** A single RFC 6902 JSON Patch operation. */
export interface JsonPatch {
  op: "add" | "replace" | "remove" | "move" | "copy" | "test";
  path: string;
  value?: unknown;
  from?: string;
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
// Design Session
// ---------------------------------------------------------------------------

export interface DesignSession {
  id: string; // UUID v4 (crypto.randomUUID())
  name: string;
  description?: string;
  spec: Spec;
  theme: ThemeParams;
  themeCSS: string; // Generated OKLCH token CSS
  revision: number; // Incremented on every mutation
  createdAt: string; // ISO 8601
  updatedAt: string;
  history: Array<{
    // Undo stack
    spec: Spec;
    revision: number;
    timestamp: string;
  }>;
}

// ---------------------------------------------------------------------------
// Session Event
// ---------------------------------------------------------------------------

export interface SessionEvent {
  type: "spec.updated" | "theme.updated" | "session.created" | "session.closed";
  sessionId: string;
  revision: number;
  timestamp: string;
  patches?: JsonPatch[]; // For incremental spec updates
}

// ---------------------------------------------------------------------------
// Defaults & Constants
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

export const MAX_HISTORY = 50;
