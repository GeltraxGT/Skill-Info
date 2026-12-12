import { theme, color } from "../theme.js";
import { renderBox, type BoxOptions } from "./box.js";

export interface StatusCheck {
  name: string;
  status: "pass" | "warn" | "fail" | "info";
  message: string;
  fix?: string;
}

/** Render a categorized status panel as a bordered box with check indicators. */
export function renderStatusPanel(
  title: string,
  checks: StatusCheck[],
  options?: BoxOptions,
): string {
  const content: string[] = [];

  for (const check of checks) {
    const icon = statusIcon(check.status);
    content.push(` ${icon} ${check.message}`);

    if (check.status === "fail" && check.fix) {
      content.push(
        `   ${color("Fix:", theme.dim)} ${color(check.fix, theme.cyan)}`,
      );
    }
  }

  const borderColor = checks.some((c) => c.status === "fail")
    ? theme.error
    : checks.some((c) => c.status === "warn")
      ? theme.warning
      : theme.muted;

  return renderBox(title, content, { ...options, borderColor });
}

function statusIcon(status: StatusCheck["status"]): string {
  switch (status) {
    case "pass":
      return color(theme.icons.pass, theme.success);
    case "warn":
      return color(theme.icons.warn, theme.warning);
    case "fail":
      return color(theme.icons.fail, theme.error);
    case "info":
      return color(theme.icons.info, theme.info);
  }
}
