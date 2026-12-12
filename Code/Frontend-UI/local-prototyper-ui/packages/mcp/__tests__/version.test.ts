import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";
import { USER_AGENT } from "../src/constants.js";
import { VERSION } from "../src/version.js";

const require = createRequire(import.meta.url);
const pkg = require("../package.json") as { version: string };

describe("mcp version contract", () => {
  it("VERSION matches package.json", () => {
    expect(VERSION).toBe(pkg.version);
  });

  it("USER_AGENT includes the package version", () => {
    expect(USER_AGENT).toBe(`PrototyperUI-MCP/${pkg.version}`);
  });
});
