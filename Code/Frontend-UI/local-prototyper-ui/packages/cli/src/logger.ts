import pc from "picocolors";

/**
 * Structured logger for the Prototyper UI CLI.
 * Uses picocolors for consistent colored output across commands.
 */
export const logger = {
  error(...args: unknown[]) {
    console.log(pc.red(args.join(" ")));
  },
  warn(...args: unknown[]) {
    console.log(pc.yellow(args.join(" ")));
  },
  info(...args: unknown[]) {
    console.log(pc.cyan(args.join(" ")));
  },
  success(...args: unknown[]) {
    console.log(pc.green(args.join(" ")));
  },
  log(...args: unknown[]) {
    console.log(args.join(" "));
  },
  break() {
    console.log("");
  },
};
