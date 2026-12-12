export type MachineViewMode = "human" | "machine";
export type MachineRenderMode = "rendered" | "raw";

export function parseMachineViewMode(
  value: string | null,
  machineViewValue = "machine",
): MachineViewMode | null {
  if (value === "human") return "human";
  if (value === machineViewValue) return "machine";
  return null;
}

export function parseMachineRenderMode(
  value: string | null,
): MachineRenderMode | null {
  if (value === "rendered" || value === "raw") return value;
  return null;
}

export function isEditableElementTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;

  const tag = target.tagName.toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return true;
  return target.isContentEditable;
}
