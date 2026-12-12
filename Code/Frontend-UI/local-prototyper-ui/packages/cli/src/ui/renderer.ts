/**
 * OpenTUI renderer wrapper for CLI views.
 *
 * Provides a `withRenderer()` helper that manages the lifecycle of an
 * OpenTUI CliRenderer instance with mouse support enabled by default.
 *
 * IMPORTANT: @opentui/core uses Bun-only APIs (bun: protocol). All imports
 * are dynamic so non-TUI paths can avoid loading the renderer dependency tree.
 */

import type { CliRenderer, CliRendererConfig } from "@opentui/core";

export type { CliRenderer };

export interface WithRendererOptions {
  /** Enable mouse input (default: true) */
  mouse?: boolean;
  /** Additional renderer configuration */
  config?: Partial<CliRendererConfig>;
}

/**
 * Create a new renderer with mouse enabled by default.
 */
export async function getRenderer(
  options: WithRendererOptions = {},
): Promise<CliRenderer> {
  const { createCliRenderer } = await import("@opentui/core");
  const mouse = options.mouse ?? true;

  const renderer = await createCliRenderer({
    useMouse: mouse,
    enableMouseMovement: mouse,
    screenMode: "alternate-screen",
    ...options.config,
  });

  return renderer;
}

/**
 * Run a callback with a managed OpenTUI renderer.
 *
 * - Creates the renderer with mouse support enabled by default
 * - Starts the render loop before calling `fn`
 * - Destroys the renderer when `fn` resolves or rejects
 *
 * @example
 * ```ts
 * export async function renderCustomScreen(items: Item[]) {
 *   return withRenderer(async (renderer) => {
 *     // Mouse is already enabled — click, scroll, hover work on renderables
 *     const select = new SelectRenderable(renderer, { ... })
 *     renderer.root.add(select)
 *     // ...
 *   })
 * }
 * ```
 */
export async function withRenderer<T>(
  fn: (renderer: CliRenderer) => T | Promise<T>,
  options: WithRendererOptions = {},
): Promise<T> {
  const renderer = await getRenderer(options);

  try {
    renderer.start();
    const result = await fn(renderer);
    return result;
  } finally {
    renderer.destroy();
  }
}

/**
 * Enable mouse support on a renderer that was created without it.
 * Convenience wrapper around `renderer.useMouse = true`.
 */
export function enableMouse(renderer: CliRenderer): void {
  renderer.useMouse = true;
}

/**
 * Disable mouse support on a renderer.
 */
export function disableMouse(renderer: CliRenderer): void {
  renderer.useMouse = false;
}

/**
 * Check if the terminal supports rich output (TUI, colors, unicode).
 */
export function isRichTerminal(): boolean {
  if (!process.stdout.isTTY) return false;
  if (process.env.CI) return false;
  if (process.env.NO_COLOR) return false;
  if (process.env.TERM === "dumb") return false;
  return true;
}

/**
 * Check if running under Bun runtime (required for OpenTUI).
 */
export function isBunRuntime(): boolean {
  return typeof (globalThis as Record<string, unknown>).Bun !== "undefined";
}

/**
 * Get terminal width, defaulting to 80 columns.
 */
export function terminalWidth(): number {
  return process.stdout.columns || 80;
}

/**
 * Destroy a renderer safely.
 */
export async function destroyRenderer(renderer: CliRenderer): Promise<void> {
  renderer.destroy();
}
