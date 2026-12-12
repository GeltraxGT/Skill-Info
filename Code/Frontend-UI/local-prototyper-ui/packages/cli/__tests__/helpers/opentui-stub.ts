/**
 * Stub for @opentui/core and @opentui/react.
 *
 * These packages depend on .scm (tree-sitter) files that Node.js cannot parse.
 * Tests that actually render OpenTUI widgets are gated with `it.skipIf(!isBun)`.
 * This stub provides the minimum surface so that modules that *import* from
 * @opentui can be loaded without crashing vitest's module resolver.
 */

// @opentui/core exports
export const createCliRenderer = () => {
  throw new Error("@opentui/core is not available in Node.js tests");
};
export const CliRenderEvents = {};
export const renderLayout = createCliRenderer;
export const renderScreen = createCliRenderer;
export const createScreen = createCliRenderer;
export const createLayout = createCliRenderer;
export const renderText = createCliRenderer;
export const renderBox = createCliRenderer;
export const selectMenu = createCliRenderer;
export const promptInput = createCliRenderer;
export const renderTable = createCliRenderer;
export const renderScrollable = createCliRenderer;
export const renderProgress = createCliRenderer;
export const waitForKey = createCliRenderer;

// @opentui/react exports
export const useKeyboard = () => {};
export const useTerminalDimensions = () => ({ columns: 80, rows: 24 });
export const useMouse = () => {};
export const useInput = () => {};
export const render = createCliRenderer;

// Type stubs (for `import type` — these are erased at runtime but
// the module still needs to resolve)
export type CliRenderer = unknown;
export type SelectRenderable = unknown;
export type MouseEvent = unknown;
