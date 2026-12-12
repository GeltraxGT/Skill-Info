import { describe, it, expect, vi } from "vitest";
import type { Spec } from "../../src/core/types";
import {
  buildRepairPrompt,
  runRepairLoop,
  type RepairInvoker,
} from "../../src/server/repair";
import type { SpecIssue } from "../../src/core/spec-validator";

// =============================================================================
// Helpers
// =============================================================================

const validSpec: Spec = {
  root: "main",
  elements: {
    main: { type: "Card", props: {}, children: [] },
  },
  state: {},
};

/**
 * Invalid spec: root references a non-existent element.
 * autoFixSpec cannot fix "root-not-found" — only the AI can.
 */
const unfixableSpec: Spec = {
  root: "nonexistent",
  elements: {
    main: { type: "Card", props: {}, children: [] },
  },
  state: {},
};

/**
 * Spec with missing child reference — auto-fixable by removing the dead ref.
 * This is an error that autoFixSpec resolves.
 */
const autoFixableSpec: Spec = {
  root: "main",
  elements: {
    main: {
      type: "Card",
      props: {},
      children: ["missing-child"],
    },
  },
  state: {},
};

/**
 * Spec with misplaced key in props — autoFixSpec moves it to element level.
 * Note: misplaced keys are warnings, not errors, so the spec is already
 * "valid" before auto-fix. But autoFixSpec still produces fix descriptions.
 */
const misplacedKeySpec: Spec = {
  root: "main",
  elements: {
    main: {
      type: "Card",
      props: {
        visible: { $state: "/show" },
      } as Record<string, unknown>,
      children: [],
    },
  },
  state: {},
};

// =============================================================================
// buildRepairPrompt
// =============================================================================

describe("buildRepairPrompt", () => {
  const issues: SpecIssue[] = [
    {
      code: "missing-child",
      message:
        "Element 'main' references child 'missing-child' which does not exist",
      severity: "error",
      elementKey: "main",
    },
  ];

  it("includes issues in the prompt", () => {
    const prompt = buildRepairPrompt(autoFixableSpec, issues);
    expect(prompt).toContain("missing-child");
    expect(prompt).toContain("ISSUES:");
  });

  it("includes the spec JSON", () => {
    const prompt = buildRepairPrompt(autoFixableSpec, issues);
    expect(prompt).toContain("CURRENT (INVALID) SPEC:");
    expect(prompt).toContain(JSON.stringify(autoFixableSpec, null, 2));
  });

  it("contains instruction to fix", () => {
    const prompt = buildRepairPrompt(autoFixableSpec, issues);
    expect(prompt).toContain("Fix all the issues listed above");
  });
});

// =============================================================================
// runRepairLoop
// =============================================================================

describe("runRepairLoop", () => {
  it("returns valid spec immediately if spec is valid", async () => {
    const invoker: RepairInvoker = vi.fn();

    const result = await runRepairLoop(validSpec, invoker);

    expect(result.valid).toBe(true);
    expect(result.retries).toBe(0);
    expect(result.spec).toEqual(validSpec);
    expect(invoker).not.toHaveBeenCalled();
  });

  it("auto-fixes minor issues (missing child references)", async () => {
    const invoker: RepairInvoker = vi.fn();

    const result = await runRepairLoop(autoFixableSpec, invoker);

    expect(result.valid).toBe(true);
    expect(result.fixes.length).toBeGreaterThan(0);
    expect(result.fixes.some((f) => f.includes("missing-child"))).toBe(true);
    // Auto-fix resolves it — no need for the invoker
    expect(invoker).not.toHaveBeenCalled();
  });

  it("calls invoker when auto-fix doesn't resolve errors", async () => {
    const invoker: RepairInvoker = vi.fn().mockResolvedValue(validSpec);

    const result = await runRepairLoop(unfixableSpec, invoker);

    expect(result.valid).toBe(true);
    expect(invoker).toHaveBeenCalledTimes(1);
    expect(result.retries).toBe(1);
  });

  it("respects maxRetries limit", async () => {
    // Invoker always returns the same unfixable spec
    const invoker: RepairInvoker = vi.fn().mockResolvedValue(unfixableSpec);

    const result = await runRepairLoop(unfixableSpec, invoker, {
      maxRetries: 2,
    });

    expect(result.valid).toBe(false);
    expect(invoker).toHaveBeenCalledTimes(2);
    expect(result.retries).toBe(2);
  });

  it("calls onValidation callback on each attempt", async () => {
    const invoker: RepairInvoker = vi.fn().mockResolvedValue(validSpec);
    const onValidation = vi.fn();

    await runRepairLoop(unfixableSpec, invoker, { onValidation });

    // Called at least twice: once for the initial invalid spec (attempt 0),
    // once for the repaired spec from the invoker (attempt 1)
    expect(onValidation).toHaveBeenCalled();
    expect(onValidation.mock.calls.length).toBeGreaterThanOrEqual(2);

    // First call should be attempt 0
    expect(onValidation.mock.calls[0]![0]).toMatchObject({
      attempt: 0,
    });
  });

  it("handles invoker failures gracefully", async () => {
    const invoker: RepairInvoker = vi
      .fn()
      .mockRejectedValue(new Error("AI service unavailable"));

    const result = await runRepairLoop(unfixableSpec, invoker);

    expect(result.valid).toBe(false);
    expect(result.issues.length).toBeGreaterThan(0);
    // Should not throw — error is caught internally
  });

  it("returns after successful repair on retry", async () => {
    // First call returns unfixable, second returns valid
    const invoker: RepairInvoker = vi
      .fn()
      .mockResolvedValueOnce(unfixableSpec)
      .mockResolvedValueOnce(validSpec);

    const result = await runRepairLoop(unfixableSpec, invoker, {
      maxRetries: 3,
    });

    expect(result.valid).toBe(true);
    expect(invoker).toHaveBeenCalledTimes(2);
    expect(result.retries).toBe(2);
  });

  it("does not call invoker if auto-fix resolves all errors", async () => {
    const invoker: RepairInvoker = vi.fn();

    // autoFixableSpec has a dead child ref — autoFix removes it, making spec valid
    const result = await runRepairLoop(autoFixableSpec, invoker);

    expect(result.valid).toBe(true);
    expect(invoker).not.toHaveBeenCalled();
    expect(result.fixes.length).toBeGreaterThan(0);
  });
});
