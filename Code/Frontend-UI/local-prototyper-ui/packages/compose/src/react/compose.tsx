"use client";

import {
  useState,
  useMemo,
  useCallback,
  useRef,
  useEffect,
  type ReactNode,
} from "react";
import type { Spec, StateModel, ActionConfirm } from "../core/types";
import type { ActionHandler } from "../core/actions";
import type { ComputedFunction } from "../core/props";
import type { ComponentRegistry } from "./renderer";
import { Renderer } from "./renderer";
import { useUIStream } from "./hooks";
import { prototyperComponents } from "../components";

// =============================================================================
// Compose — All-in-one component
// =============================================================================

/** Props for the `<Compose>` component. */
export interface ComposeProps {
  /** The spec to render (static mode). */
  spec?: Spec | null;
  /** API endpoint for streaming (streaming mode — mutually exclusive with `spec`). */
  endpoint?: string;
  /** Additional component renderers merged with the built-in registry. */
  components?: ComponentRegistry;
  /** Custom action handlers merged with built-in actions. */
  actions?: Record<string, ActionHandler>;
  /** Custom computed functions. */
  functions?: Record<string, ComputedFunction>;
  /** Called when the user triggers a navigate action. */
  onNavigate?: (url: string) => void;
  /** Called when state changes. */
  onStateChange?: (state: StateModel) => void;
  /** Called when streaming completes with a valid spec. */
  onComplete?: (spec: Spec) => void;
  /** Called on error (render or stream). */
  onError?: (error: Error) => void;
  /**
   * Custom confirmation dialog renderer.
   * Defaults to `window.confirm()`.
   */
  renderConfirm?: (confirm: ActionConfirm) => Promise<boolean>;
  /** Show a loading skeleton while streaming (default: `true`). */
  showLoading?: boolean;
  /** CSS class for the wrapper element. */
  className?: string;
  /** Prompt input for streaming mode — when set, auto-sends to the endpoint. */
  prompt?: string;
}

/**
 * All-in-one streaming UI component. Supports two modes:
 *
 * - **Static mode** — pass a `spec` prop to render a prebuilt UI spec.
 * - **Streaming mode** — pass an `endpoint` prop to stream a spec from an API.
 *
 * @param props - {@link ComposeProps}
 * @returns The rendered UI tree.
 *
 * @example
 * ```tsx
 * // Static mode
 * <Compose spec={mySpec} />
 *
 * // Streaming mode
 * <Compose endpoint="/api/compose" prompt="Build a todo app" />
 * ```
 */
export function Compose(props: ComposeProps): ReactNode {
  const {
    spec,
    endpoint,
    components,
    actions,
    functions,
    onNavigate,
    onStateChange,
    onComplete,
    onError,
    renderConfirm,
    showLoading,
    className,
    prompt,
  } = props;

  // Merge component registries
  const mergedRegistry = useMemo<ComponentRegistry>(
    () => ({ ...prototyperComponents, ...components }),
    [components],
  );

  // Default confirm handler using window.confirm
  const confirmHandler = useMemo(() => {
    if (renderConfirm) return renderConfirm;
    return (confirm: ActionConfirm): Promise<boolean> => {
      const message =
        confirm.title + (confirm.message ? "\n" + confirm.message : "");
      return Promise.resolve(window.confirm(message));
    };
  }, [renderConfirm]);

  // Dev warning: both spec and endpoint provided
  if (process.env.NODE_ENV !== "production") {
    if (spec !== undefined && endpoint) {
      console.warn(
        '[compose] <Compose> received both "spec" and "endpoint" props. Using "spec" (static mode).',
      );
    }
  }

  // Static mode: spec provided or no endpoint
  if (spec !== undefined || !endpoint) {
    return (
      <div data-slot="compose" className={className}>
        <Renderer
          spec={spec ?? null}
          registry={mergedRegistry}
          handlers={actions}
          functions={functions}
          navigate={onNavigate}
          onConfirm={confirmHandler}
          onStateChange={onStateChange}
        />
      </div>
    );
  }

  // Streaming mode
  return (
    <ComposeStreaming
      endpoint={endpoint}
      prompt={prompt}
      mergedRegistry={mergedRegistry}
      actions={actions}
      functions={functions}
      onNavigate={onNavigate}
      onStateChange={onStateChange}
      onComplete={onComplete}
      onError={onError}
      confirmHandler={confirmHandler}
      showLoading={showLoading}
      className={className}
    />
  );
}

// =============================================================================
// Internal: Streaming mode component (avoids conditional hook calls)
// =============================================================================

interface ComposeStreamingProps {
  endpoint: string;
  prompt?: string;
  mergedRegistry: ComponentRegistry;
  actions?: Record<string, ActionHandler>;
  functions?: Record<string, ComputedFunction>;
  onNavigate?: (url: string) => void;
  onStateChange?: (state: StateModel) => void;
  onComplete?: (spec: Spec) => void;
  onError?: (error: Error) => void;
  confirmHandler: (confirm: ActionConfirm) => Promise<boolean>;
  showLoading?: boolean;
  className?: string;
}

function ComposeStreaming({
  endpoint,
  prompt,
  mergedRegistry,
  actions,
  functions,
  onNavigate,
  onStateChange,
  onComplete,
  onError,
  confirmHandler,
  showLoading,
  className,
}: ComposeStreamingProps): ReactNode {
  const stream = useUIStream({ url: endpoint });
  const wasStreamingRef = useRef(false);

  // Track onComplete/onError in refs to avoid stale closures
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const onErrorRef = useRef(onError);
  onErrorRef.current = onError;

  // Auto-send when prompt changes
  const prevPromptRef = useRef<string | undefined>(undefined);
  const sendRef = useRef(stream.send);
  sendRef.current = stream.send;
  useEffect(() => {
    if (prompt && prompt !== prevPromptRef.current) {
      prevPromptRef.current = prompt;
      sendRef.current({ prompt });
    }
  }, [prompt]);

  // Fire onComplete when streaming transitions from true → false with a spec
  useEffect(() => {
    if (wasStreamingRef.current && !stream.isStreaming && stream.spec) {
      onCompleteRef.current?.(stream.spec);
    }
    wasStreamingRef.current = stream.isStreaming;
  }, [stream.isStreaming, stream.spec]);

  // Fire onError when stream errors
  useEffect(() => {
    if (stream.error) {
      onErrorRef.current?.(stream.error);
    }
  }, [stream.error]);

  // Error state
  if (stream.error) {
    return (
      <div data-slot="compose" className={className}>
        <div className="rounded-md border border-destructive/50 bg-destructive/10 p-4">
          <p className="text-sm font-medium text-destructive">
            Failed to load UI
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {stream.error.message}
          </p>
        </div>
      </div>
    );
  }

  // Loading skeleton
  if (showLoading !== false && stream.isStreaming && !stream.spec) {
    return (
      <div data-slot="compose" className={className}>
        <div className="animate-pulse space-y-3 p-4">
          <div className="h-4 w-3/4 rounded bg-muted" />
          <div className="h-4 w-1/2 rounded bg-muted" />
          <div className="h-8 w-full rounded bg-muted" />
        </div>
      </div>
    );
  }

  return (
    <div data-slot="compose" className={className}>
      <Renderer
        spec={stream.spec}
        registry={mergedRegistry}
        handlers={actions}
        functions={functions}
        navigate={onNavigate}
        onConfirm={confirmHandler}
        onStateChange={onStateChange}
        loading={stream.isStreaming}
      />
    </div>
  );
}

// =============================================================================
// ComposeChat — Minimal chat + UI combo
// =============================================================================

/** Props for the `<ComposeChat>` component. */
export interface ComposeChatProps {
  /** API endpoint for streaming. */
  endpoint: string;
  /** Placeholder text for the input field. */
  placeholder?: string;
  /** Additional component renderers. */
  components?: ComponentRegistry;
  /** Custom action handlers. */
  actions?: Record<string, ActionHandler>;
  /** Navigate handler. */
  onNavigate?: (url: string) => void;
  /** CSS class for the wrapper element. */
  className?: string;
}

interface ChatEntry {
  role: "user" | "assistant";
  text?: string;
  spec?: Spec | null;
}

/**
 * A minimal chat interface that sends prompts to a compose endpoint
 * and renders the resulting UI specs inline.
 *
 * @param props - {@link ComposeChatProps}
 * @returns A chat interface with input, message list, and rendered UI.
 *
 * @example
 * ```tsx
 * <ComposeChat endpoint="/api/compose" placeholder="Describe a UI..." />
 * ```
 */
export function ComposeChat({
  endpoint,
  placeholder = "Describe a UI...",
  components,
  actions,
  onNavigate,
  className,
}: ComposeChatProps): ReactNode {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatEntry[]>([]);
  const stream = useUIStream({ url: endpoint });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Merge component registries
  const mergedRegistry = useMemo<ComponentRegistry>(
    () => ({ ...prototyperComponents, ...components }),
    [components],
  );

  // Track streaming state to know when to update assistant message
  const wasStreamingRef = useRef(false);
  useEffect(() => {
    if (stream.spec) {
      setMessages((prev) => {
        const next = [...prev];
        const last = next[next.length - 1];
        if (last?.role === "assistant") {
          next[next.length - 1] = { ...last, spec: stream.spec };
        }
        return next;
      });
    }
    if (wasStreamingRef.current && !stream.isStreaming && stream.spec) {
      // streaming done — final spec already set above
    }
    wasStreamingRef.current = stream.isStreaming;
  }, [stream.spec, stream.isStreaming]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = input.trim();
      if (!trimmed) return;

      setMessages((prev) => [
        ...prev,
        { role: "user", text: trimmed },
        { role: "assistant" },
      ]);
      stream.send({ prompt: trimmed });
      setInput("");
    },
    [input, stream.send],
  );

  return (
    <div
      data-slot="compose-chat"
      className={`flex flex-col ${className ?? ""}`}
    >
      {/* Message list */}
      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                msg.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground"
              }`}
            >
              {msg.text && <p>{msg.text}</p>}
              {msg.spec && (
                <div className="mt-2">
                  <Compose
                    spec={msg.spec}
                    components={mergedRegistry}
                    actions={actions}
                    onNavigate={onNavigate}
                  />
                </div>
              )}
              {msg.role === "assistant" &&
                !msg.text &&
                !msg.spec &&
                stream.isStreaming && (
                  <div className="animate-pulse flex space-x-1">
                    <div className="h-2 w-2 rounded-full bg-current opacity-60" />
                    <div className="h-2 w-2 rounded-full bg-current opacity-40" />
                    <div className="h-2 w-2 rounded-full bg-current opacity-20" />
                  </div>
                )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex gap-2 border-t p-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          disabled={stream.isStreaming}
          className="flex-1 rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          type="submit"
          disabled={stream.isStreaming || !input.trim()}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
}

// =============================================================================
// Deprecated aliases
// =============================================================================

/** @deprecated Use `ComposeProps` instead. */
export type StreamUIProps = ComposeProps;

/** @deprecated Use `Compose` instead. */
export const StreamUI = Compose;

/** @deprecated Use `ComposeChatProps` instead. */
export type StreamUIChatProps = ComposeChatProps;

/** @deprecated Use `ComposeChat` instead. */
export const StreamUIChat = ComposeChat;
