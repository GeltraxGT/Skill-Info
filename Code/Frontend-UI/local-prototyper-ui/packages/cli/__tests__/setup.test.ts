import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { configureAIToolingMock, updateConfigWithAIMock } = vi.hoisted(() => ({
  configureAIToolingMock: vi.fn(),
  updateConfigWithAIMock: vi.fn(),
}));

vi.mock("../src/ai-setup.js", () => ({
  configureAITooling: configureAIToolingMock,
  updateConfigWithAI: updateConfigWithAIMock,
}));

import { setupPlatform } from "../src/setup.js";

describe("setupPlatform", () => {
  let tmpDir: string;
  let originalCwd: string;

  beforeEach(() => {
    originalCwd = process.cwd();
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-setup-"));
    process.chdir(tmpDir);
    configureAIToolingMock.mockReset();
    updateConfigWithAIMock.mockReset();
  });

  afterEach(() => {
    process.chdir(originalCwd);
    fs.rmSync(tmpDir, { recursive: true, force: true });
    vi.restoreAllMocks();
  });

  it("prints combined MCP and skills results in json mode", async () => {
    fs.writeFileSync(path.join(tmpDir, "prototyper.json"), "{}");

    configureAIToolingMock.mockResolvedValue({
      mcp: [{ name: "Claude Code", detected: true, configured: true }],
      skills: [{ name: "Claude Code", downloaded: 5, total: 5 }],
    });

    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    await setupPlatform({ json: true });

    expect(configureAIToolingMock).toHaveBeenCalledWith(process.cwd(), {
      skipSkills: undefined,
    });
    expect(updateConfigWithAIMock).toHaveBeenCalledWith(
      path.join(process.cwd(), "prototyper.json"),
      { mcp: true, skills: true },
    );

    const payload = JSON.parse(String(logSpy.mock.calls[0][0]));
    expect(payload.summary.configuredMcp).toEqual(["Claude Code"]);
    expect(payload.summary.syncedSkills).toEqual(["Claude Code"]);
  });
});
