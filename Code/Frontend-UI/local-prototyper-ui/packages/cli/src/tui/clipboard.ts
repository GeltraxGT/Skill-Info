import { execSync } from "node:child_process";

export function copyTextToClipboard(text: string): boolean {
  try {
    if (process.platform === "darwin") {
      execSync("pbcopy", { input: text });
      return true;
    }
  } catch {}

  try {
    if (process.stdout?.write) {
      const encoded = Buffer.from(text).toString("base64");
      process.stdout.write(`\x1b]52;c;${encoded}\x07`);
      return true;
    }
  } catch {}

  return false;
}
