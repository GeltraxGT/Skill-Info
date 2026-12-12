"use client";

import { useState, useCallback, useRef, useEffect } from "react";

import type { Spec, ValidationCheck } from "../core/types";
import type { ComposeTransform } from "../core/ai-sdk";
import { createStreamCompiler } from "../core/stream";
import { createMixedStreamParser } from "../core/mixed-stream";
import { createComposeTransform } from "../core/ai-sdk";
import { runValidation } from "../core/validation";
import { autoFixSpec } from "../core/spec-validator";
import { getByPath } from "../core/path";
import { useComposeState, useComposeStateOptional } from "./providers";

// =============================================================================
// useUIStream
// =============================================================================

export interface UseUIStreamOptions {
  url: string;
  method?: "GET" | "POST";
  headers?: Record<string, string>;
  body?: unknown;
  autoStart?: boolean;
  /** When true, auto-fix common spec issues after streaming completes. Default: false. */
  autoFix?: boolean;
}

export interface UseUIStreamReturn {
  spec: Spec | null;
  isStreaming: boolean;
  error: Error | null;
  send: (body?: unknown) => void;
  clear: () => void;
}

export function useUIStream(options: UseUIStreamOptions): UseUIStreamReturn {
  const {
    url,
    method = "POST",
    headers,
    body,
    autoStart = false,
    autoFix = false,
  } = options;

  const [spec, setSpec] = useState<Spec | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const compilerRef = useRef(createStreamCompiler());

  const send = useCallback(
    async (sendBody?: unknown) => {
      // Abort any existing stream
      if (abortRef.current) {
        abortRef.current.abort();
      }

      const controller = new AbortController();
      abortRef.current = controller;

      // Reset compiler
      compilerRef.current.reset();
      setError(null);
      setIsStreaming(true);

      try {
        const reqBody = sendBody ?? body;
        const response = await fetch(url, {
          method,
          headers: {
            "Content-Type": "application/json",
            ...headers,
          },
          body: reqBody !== undefined ? JSON.stringify(reqBody) : undefined,
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        if (!response.body) {
          throw new Error("Response has no body");
        }

        const reader = response.body
          .pipeThrough(new TextDecoderStream())
          .getReader();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const result = compilerRef.current.push(value);
          if (result) {
            setSpec(result);
          }
        }

        // Flush any remaining buffer by pushing a newline
        const finalResult = compilerRef.current.push("\n");
        if (finalResult) {
          setSpec(finalResult);
        }

        // Auto-fix common spec issues after streaming completes
        if (autoFix) {
          const currentSpec = compilerRef.current.getSpec();
          if (currentSpec) {
            const { spec: fixedSpec } = autoFixSpec(currentSpec);
            setSpec(fixedSpec);
          }
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError(err instanceof Error ? err : new Error(String(err)));
        }
      } finally {
        setIsStreaming(false);
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
      }
    },
    [url, method, headers, body, autoFix],
  );

  const clear = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    compilerRef.current.reset();
    setSpec(null);
    setError(null);
    setIsStreaming(false);
  }, []);

  // Auto-start
  useEffect(() => {
    if (autoStart) {
      send();
    }
    return () => {
      if (abortRef.current) {
        abortRef.current.abort();
      }
    };
    // Only run on mount
  }, []);

  return { spec, isStreaming, error, send, clear };
}

// =============================================================================
// useBoundProp
// =============================================================================

export function useBoundProp<T>(
  propValue: T | undefined,
  bindingPath: string | undefined,
): [value: T | undefined, setValue: (v: T) => void] {
  const stateCtx = useComposeStateOptional();
  const [localValue, setLocalValue] = useState<T | undefined>(propValue);

  const storeValue =
    bindingPath && stateCtx
      ? (getByPath(stateCtx.snapshot, bindingPath) as T | undefined)
      : undefined;
  const hasBinding = !!(bindingPath && stateCtx);

  useEffect(() => {
    if (!hasBinding) {
      setLocalValue(propValue);
    }
  }, [propValue, hasBinding]);

  const setBoundValue = useCallback(
    (v: T) => {
      if (hasBinding && stateCtx) {
        stateCtx.store.set(bindingPath!, v);
      } else {
        setLocalValue(v);
      }
    },
    [hasBinding, stateCtx, bindingPath],
  );

  if (hasBinding) {
    return [storeValue, setBoundValue];
  }

  return [localValue, setBoundValue];
}

// =============================================================================
// useStateBinding
// =============================================================================

export function useStateBinding<T>(
  path: string,
): [value: T | undefined, setValue: (v: T) => void] {
  const { store, snapshot } = useComposeState();

  const value = (path ? getByPath(snapshot, path) : undefined) as T | undefined;

  const setValue = useCallback(
    (v: T) => {
      store.set(path, v);
    },
    [store, path],
  );

  return [value, setValue];
}

// =============================================================================
// useFieldValidation
// =============================================================================

export interface UseFieldValidationOptions {
  checks: ValidationCheck[];
  validateOn?: "change" | "blur" | "submit";
}

export interface UseFieldValidationReturn {
  errors: string[];
  validate: () => void;
  touch: () => void;
  clear: () => void;
}

export function useFieldValidation(
  bindingPath: string,
  config?: UseFieldValidationOptions,
): UseFieldValidationReturn {
  const { store, snapshot } = useComposeState();
  const [errors, setErrors] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);

  // Stabilize checks reference — only update when checks actually change (shallow array comparison)
  const stableChecksRef = useRef(config?.checks);
  const incomingChecks = config?.checks;
  if (incomingChecks !== stableChecksRef.current) {
    const prev = stableChecksRef.current;
    const next = incomingChecks;
    const changed =
      !prev ||
      !next ||
      prev.length !== next.length ||
      prev.some((c, i) => c !== next[i]);
    if (changed) {
      stableChecksRef.current = next;
    }
  }
  const stableChecks = stableChecksRef.current;

  const configRef = useRef(config);
  configRef.current = config;

  const validate = useCallback(() => {
    const cfg = configRef.current;
    if (!cfg?.checks || cfg.checks.length === 0) {
      setErrors([]);
      return;
    }

    const value = store.get(bindingPath);
    const ctx = {
      stateModel: store.getSnapshot(),
      getFieldValue: (path: string) => store.get(path),
    };

    const result = runValidation(cfg.checks, value, undefined, ctx);
    setErrors(result.errors);
  }, [bindingPath, stableChecks, store]);

  const validateOn = config?.validateOn;

  const touch = useCallback(() => {
    setTouched(true);
    if (validateOn === "blur") {
      validate();
    }
  }, [validateOn, validate]);

  const clear = useCallback(() => {
    setErrors([]);
    setTouched(false);
  }, []);

  // Track previous field value to avoid re-validating when unrelated state changes
  const prevFieldValueRef = useRef<unknown>(undefined);

  // Auto-validate on change when touched
  useEffect(() => {
    if (!touched || validateOn === "submit" || validateOn === "blur") return;

    // Only validate if OUR field actually changed
    const currentValue = bindingPath ? store.get(bindingPath) : undefined;
    if (currentValue === prevFieldValueRef.current) return;
    prevFieldValueRef.current = currentValue;

    validate();
  }, [snapshot, touched, validateOn, validate, bindingPath, store]);

  return { errors, validate, touch, clear };
}

// =============================================================================
// useChatStream
// =============================================================================

export interface ChatMessage {
  role: "user" | "assistant";
  text?: string;
  spec?: Spec;
}

export interface UseChatStreamOptions {
  url: string;
  method?: "GET" | "POST";
  headers?: Record<string, string>;
}

export interface UseChatStreamReturn {
  messages: ChatMessage[];
  isStreaming: boolean;
  error: Error | null;
  send: (message: string) => void;
  clear: () => void;
}

/**
 * Chat-oriented streaming hook that handles mixed text + JSONL patch streams.
 *
 * On `send(message)`:
 * 1. Appends a user message to the messages array.
 * 2. POSTs to the configured URL with `{ message, history }`.
 * 3. Streams the response through `createMixedStreamParser`:
 *    - `onText` accumulates into the assistant message's `text` field.
 *    - `onPatch` feeds into a stream compiler, updating the assistant message's `spec`.
 * 4. Supports abort on unmount or when a new `send()` is called.
 */
export function useChatStream(
  options: UseChatStreamOptions,
): UseChatStreamReturn {
  const { url, method = "POST", headers } = options;

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  const send = useCallback(
    async (message: string) => {
      // Abort any existing stream
      if (abortRef.current) {
        abortRef.current.abort();
      }

      const controller = new AbortController();
      abortRef.current = controller;

      setError(null);
      setIsStreaming(true);

      // Add user message and prepare assistant message
      const userMessage: ChatMessage = { role: "user", text: message };
      const assistantMessage: ChatMessage = { role: "assistant" };

      setMessages((prev) => [...prev, userMessage, assistantMessage]);

      // Create a fresh compiler for this response
      const compiler = createStreamCompiler();
      const textParts: string[] = [];

      const parser = createMixedStreamParser({
        onText: (text) => {
          textParts.push(text);
          const accumulatedText = textParts.join("\n");
          setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = {
              ...next[next.length - 1],
              text: accumulatedText,
            };
            return next;
          });
        },
        onPatch: (patch) => {
          const result = compiler.push(JSON.stringify(patch) + "\n");
          if (result) {
            setMessages((prev) => {
              const next = [...prev];
              next[next.length - 1] = {
                ...next[next.length - 1],
                spec: result,
              };
              return next;
            });
          }
        },
        onError: (err) => {
          // Log but don't fail the stream for individual patch errors
          if (process.env.NODE_ENV !== "production") {
            console.warn("[compose] patch parse error:", err.message);
          }
        },
      });

      try {
        const response = await fetch(url, {
          method,
          headers: {
            "Content-Type": "application/json",
            ...headers,
          },
          body: JSON.stringify({ message }),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        if (!response.body) {
          throw new Error("Response has no body");
        }

        const reader = response.body
          .pipeThrough(new TextDecoderStream())
          .getReader();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          parser.push(value);
        }

        parser.flush();
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError(err instanceof Error ? err : new Error(String(err)));
        }
      } finally {
        setIsStreaming(false);
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
      }
    },
    [url, method, headers],
  );

  const clear = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setMessages([]);
    setError(null);
    setIsStreaming(false);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortRef.current) {
        abortRef.current.abort();
      }
    };
  }, []);

  return { messages, isStreaming, error, send, clear };
}

// =============================================================================
// useAIStreamUI
// =============================================================================

/** Options for the `useAICompose` hook. */
export interface UseAIComposeOptions {
  /** Called when finish() is invoked with a valid spec. */
  onFinish?: (spec: Spec) => void;
}

/** Return type of the `useAICompose` hook. */
export interface UseAIComposeReturn {
  /** The current compiled spec, or null if no patches received. */
  spec: Spec | null;
  /** Whether the stream is currently receiving data. */
  isStreaming: boolean;
  /** Feed a text chunk into the transform. Call this for each chunk from an AI SDK stream. */
  feed: (chunk: string) => void;
  /** Signal that the stream is complete. Flushes buffers and fires onFinish. */
  finish: () => void;
  /** Reset all state to initial values. */
  reset: () => void;
}

/**
 * React hook for manually feeding AI SDK stream chunks into a compose
 * transform. Unlike `useUIStream`, this hook does not manage fetching —
 * you call `feed(chunk)` for each chunk and `finish()` when done.
 *
 * @param options - Optional callbacks (e.g. `onFinish`).
 * @returns An object with `spec`, `isStreaming`, `feed`, `finish`, and `reset`.
 *
 * @example
 * ```tsx
 * const { spec, isStreaming, feed, finish, reset } = useAICompose({
 *   onFinish: (spec) => console.log("Final spec:", spec),
 * })
 *
 * // In your AI SDK callback:
 * onChunk: (chunk) => feed(chunk),
 * onComplete: () => finish(),
 * ```
 */
export function useAICompose(
  options?: UseAIComposeOptions,
): UseAIComposeReturn {
  const [spec, setSpec] = useState<Spec | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);

  const transformRef = useRef<ComposeTransform>(createComposeTransform());
  const onFinishRef = useRef(options?.onFinish);
  onFinishRef.current = options?.onFinish;

  const streamingRef = useRef(false);

  const feed = useCallback((chunk: string) => {
    if (!streamingRef.current) {
      streamingRef.current = true;
      setIsStreaming(true);
    }
    const result = transformRef.current.push(chunk);
    if (result) setSpec(result);
  }, []);

  const finish = useCallback(() => {
    const result = transformRef.current.flush();
    if (result) {
      setSpec(result);
      onFinishRef.current?.(result);
    }
    streamingRef.current = false;
    setIsStreaming(false);
  }, []);

  const reset = useCallback(() => {
    transformRef.current.reset();
    setSpec(null);
    streamingRef.current = false;
    setIsStreaming(false);
  }, []);

  return { spec, isStreaming, feed, finish, reset };
}

// =============================================================================
// Deprecated aliases
// =============================================================================

/** @deprecated Use `UseAIComposeOptions` instead. */
export type UseAIStreamUIOptions = UseAIComposeOptions;

/** @deprecated Use `UseAIComposeReturn` instead. */
export type UseAIStreamUIReturn = UseAIComposeReturn;

/** @deprecated Use `useAICompose` instead. */
export const useAIStreamUI = useAICompose;
