// "use client" is injected via tsup banner (see tsup.config.ts)

export {
  isEditableElementTarget,
  parseMachineRenderMode,
  parseMachineViewMode,
  type MachineRenderMode,
  type MachineViewMode,
} from "./client/machine-view";
export {
  MachineModeProvider,
  useMachineMode,
  useMode,
  type MachineModeConfig,
  type MachineModeProviderProps,
} from "./client/mode-provider";
export { MachineGate } from "./client/machine-gate";
export { MachineShell } from "./client/machine-shell";
export { ModeToggle } from "./client/mode-toggle";
export {
  renderMachineMarkdown,
  type MachineMarkdownRenderResult,
} from "./client/machine-markdown";
export {
  fetchCachedText,
  getCachedText,
  setCachedText,
} from "./client/client-text-cache";
export {
  machineSegmentsToWebsitePathname,
  normalizeMachineBasePath,
  normalizeWebsitePathname,
  toMachineEndpointPath,
} from "./shared/pathname";
