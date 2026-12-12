import { theme, color } from "../theme.js";

export interface ProgressStep {
  label: string;
  status: "pending" | "active" | "done" | "failed";
}

/** Render a visual step indicator list. */
export function renderProgressSteps(steps: ProgressStep[]): string {
  const lines: string[] = [];

  for (const step of steps) {
    const icon = stepIcon(step.status);
    const label = stepLabel(step.label, step.status);
    lines.push(` ${icon} ${label}`);
  }

  return lines.join("\n");
}

function stepIcon(status: ProgressStep["status"]): string {
  switch (status) {
    case "done":
      return color(theme.icons.pass, theme.success);
    case "active":
      return color("\u25CF", theme.primary); // ●
    case "pending":
      return color("\u25CB", theme.muted); // ○
    case "failed":
      return color(theme.icons.fail, theme.error);
  }
}

function stepLabel(label: string, status: ProgressStep["status"]): string {
  switch (status) {
    case "done":
      return color(label, theme.dim);
    case "active":
      return color(label, theme.bold);
    case "pending":
      return color(label, theme.dim);
    case "failed":
      return color(label, theme.error);
  }
}
