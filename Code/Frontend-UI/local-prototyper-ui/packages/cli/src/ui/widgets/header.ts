import { theme, color } from "../theme.js";

/** Render a branded header line for a CLI command. */
export function renderHeader(command: string, version: string): string {
  const diamond = color(theme.icons.diamond, theme.primary);
  const name = color("Prototyper UI", theme.bold);
  const ver = color(`v${version}`, theme.dim);
  const cmd = color(`\u2014 ${command}`, theme.muted);
  return ` ${diamond} ${name} ${ver} ${cmd}`;
}
