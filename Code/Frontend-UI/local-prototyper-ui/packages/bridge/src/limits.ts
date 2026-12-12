import type { IncomingMessage } from "node:http";
import type { Spec, SpecOp } from "./types.js";

const DEFAULT_MAX_JSON_BODY_BYTES = 1024 * 1024;
const DEFAULT_MAX_SPEC_BYTES = 512 * 1024;
const DEFAULT_MAX_OPS_PER_REQUEST = 100;
const DEFAULT_RATE_LIMIT_WINDOW_MS = 60 * 1000;
const DEFAULT_CREATE_RATE_LIMIT = 60;
const DEFAULT_OPS_RATE_LIMIT = 300;

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

export interface RateLimitResult {
  ok: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
}

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
    public code: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export class RateLimiter {
  private buckets = new Map<string, RateLimitBucket>();

  constructor(
    private readonly limit: number,
    private readonly windowMs: number,
  ) {}

  check(key: string, now = Date.now()): RateLimitResult {
    let bucket = this.buckets.get(key);

    if (!bucket || bucket.resetAt <= now) {
      bucket = { count: 0, resetAt: now + this.windowMs };
      this.buckets.set(key, bucket);
    }

    if (bucket.count >= this.limit) {
      return {
        ok: false,
        limit: this.limit,
        remaining: 0,
        resetAt: bucket.resetAt,
      };
    }

    bucket.count += 1;

    return {
      ok: true,
      limit: this.limit,
      remaining: Math.max(0, this.limit - bucket.count),
      resetAt: bucket.resetAt,
    };
  }

  clear(): void {
    this.buckets.clear();
  }
}

export const LIMITS = {
  maxJsonBodyBytes: readPositiveInt(
    "BRIDGE_MAX_JSON_BODY_BYTES",
    DEFAULT_MAX_JSON_BODY_BYTES,
  ),
  maxSpecBytes: readPositiveInt(
    "BRIDGE_MAX_SPEC_BYTES",
    DEFAULT_MAX_SPEC_BYTES,
  ),
  maxOpsPerRequest: readPositiveInt(
    "BRIDGE_MAX_OPS_PER_REQUEST",
    DEFAULT_MAX_OPS_PER_REQUEST,
  ),
  rateLimitWindowMs: readPositiveInt(
    "BRIDGE_RATE_LIMIT_WINDOW_MS",
    DEFAULT_RATE_LIMIT_WINDOW_MS,
  ),
  createRateLimit: readPositiveInt(
    "BRIDGE_CREATE_RATE_LIMIT",
    DEFAULT_CREATE_RATE_LIMIT,
  ),
  opsRateLimit: readPositiveInt(
    "BRIDGE_OPS_RATE_LIMIT",
    DEFAULT_OPS_RATE_LIMIT,
  ),
};

export function getClientIp(req: IncomingMessage): string {
  const forwardedFor = headerValue(req.headers["x-forwarded-for"]);
  if (forwardedFor) return forwardedFor.split(",")[0]?.trim() || "unknown";

  const flyClientIp = headerValue(req.headers["fly-client-ip"]);
  if (flyClientIp) return flyClientIp;

  const realIp = headerValue(req.headers["x-real-ip"]);
  if (realIp) return realIp;

  return req.socket.remoteAddress ?? "unknown";
}

export function assertSpecWithinLimit(spec: Spec | undefined): void {
  if (!spec) return;

  const bytes = byteLengthOfJson(spec);
  if (bytes > LIMITS.maxSpecBytes) {
    throw new HttpError(
      413,
      `Spec is too large. Limit is ${LIMITS.maxSpecBytes} bytes.`,
      "SPEC_TOO_LARGE",
    );
  }
}

export function assertOpsWithinLimit(ops: SpecOp[] | undefined): void {
  if (!Array.isArray(ops)) {
    throw new HttpError(400, "Body must include an ops array.", "INVALID_OPS");
  }

  if (ops.length > LIMITS.maxOpsPerRequest) {
    throw new HttpError(
      413,
      `Too many operations. Limit is ${LIMITS.maxOpsPerRequest} per request.`,
      "TOO_MANY_OPS",
    );
  }

  for (const op of ops) {
    if (op.op === "replace_spec") {
      assertSpecWithinLimit(op.spec);
    }
  }
}

export function rateLimitError(result: RateLimitResult): HttpError {
  return new HttpError(
    429,
    `Rate limit exceeded. Try again after ${new Date(result.resetAt).toISOString()}.`,
    "RATE_LIMITED",
  );
}

function byteLengthOfJson(value: unknown): number {
  return Buffer.byteLength(JSON.stringify(value), "utf8");
}

function headerValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function readPositiveInt(name: string, fallback: number): number {
  const raw = process.env[name];
  if (!raw) return fallback;

  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback;
}
