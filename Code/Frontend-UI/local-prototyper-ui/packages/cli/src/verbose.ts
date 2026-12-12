import pc from "picocolors";

let _verbose = false;

/** Enable or disable verbose logging */
export function setVerbose(enabled: boolean): void {
  _verbose = enabled;
}

/** Returns whether verbose mode is enabled */
export function isVerbose(): boolean {
  return _verbose;
}

/** Log a message only when --verbose is set */
export function verbose(tag: string, msg: string): void {
  if (_verbose) {
    console.error(pc.dim(`[${tag}] ${msg}`));
  }
}
