import { execFileSync } from "node:child_process";

export function openExternal(target: string): boolean {
  try {
    if (process.platform === "darwin") {
      execFileSync("open", [target], { stdio: "ignore" });
    } else if (process.platform === "win32") {
      execFileSync("cmd", ["/c", "start", "", target], { stdio: "ignore" });
    } else {
      execFileSync("xdg-open", [target], { stdio: "ignore" });
    }
    return true;
  } catch {
    return false;
  }
}
