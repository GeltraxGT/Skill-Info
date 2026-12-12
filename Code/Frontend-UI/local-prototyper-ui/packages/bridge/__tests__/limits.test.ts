import { describe, expect, it } from "vitest";
import {
  HttpError,
  LIMITS,
  RateLimiter,
  assertOpsWithinLimit,
  assertSpecWithinLimit,
} from "../src/limits.js";
import type { SpecOp } from "../src/types.js";

describe("bridge limits", () => {
  it("rejects specs above the configured byte limit", () => {
    expect(() =>
      assertSpecWithinLimit({
        root: "root",
        elements: {
          root: {
            type: "Text",
            props: { children: "x".repeat(LIMITS.maxSpecBytes) },
          },
        },
      }),
    ).toThrow(HttpError);
  });

  it("rejects operation batches above the configured count limit", () => {
    const ops: SpecOp[] = Array.from(
      { length: LIMITS.maxOpsPerRequest + 1 },
      (_, index) => ({
        op: "set_prop",
        key: "root",
        prop: `data-${index}`,
        value: index,
      }),
    );

    expect(() => assertOpsWithinLimit(ops)).toThrow(HttpError);
  });

  it("rejects replace_spec operations above the configured byte limit", () => {
    expect(() =>
      assertOpsWithinLimit([
        {
          op: "replace_spec",
          spec: {
            root: "root",
            elements: {
              root: {
                type: "Text",
                props: { children: "x".repeat(LIMITS.maxSpecBytes) },
              },
            },
          },
        },
      ]),
    ).toThrow(HttpError);
  });

  it("limits repeated calls per key within a window", () => {
    const limiter = new RateLimiter(2, 1000);

    expect(limiter.check("client", 100).ok).toBe(true);
    expect(limiter.check("client", 200).ok).toBe(true);

    const blocked = limiter.check("client", 300);
    expect(blocked.ok).toBe(false);
    expect(blocked.remaining).toBe(0);

    expect(limiter.check("client", 1200).ok).toBe(true);
  });
});
