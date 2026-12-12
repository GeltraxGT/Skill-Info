"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { Spec } from "@prototyperco/compose/core";
import { Renderer } from "@prototyperco/compose/react";
import { prototyperComponents } from "@prototyperco/compose/components";
import { ScrollArea } from "@/registry/ui/scroll-area";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
import {
  Send,
  Square,
  Loader2,
  ArrowDownToLine,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessage {
  role: "user" | "assistant";
  text?: string;
  spec?: Spec;
}

interface PlaygroundChatProps {
  /** Current spec from editor (for context) */
  currentSpec: Spec | null;
  /** Callback to apply a spec from AI response to the editor */
  onApplySpec?: (spec: Spec) => void;
  /** Chat API endpoint URL */
  apiUrl?: string;
}

export function PlaygroundChat({
  currentSpec,
  onApplySpec,
  apiUrl = "/api/compose/chat",
}: PlaygroundChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = useCallback(async () => {
    const trimmed = input.trim();
    if (!trimmed || isStreaming) return;

    setInput("");
    setError(null);

    const userMsg: ChatMessage = { role: "user", text: trimmed };
    const assistantMsg: ChatMessage = { role: "assistant" };
    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          currentSpec,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      if (!response.body) {
        // Non-streaming response — treat entire body as text
        const text = await response.text();
        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = { ...next[next.length - 1], text };
          return next;
        });
      } else {
        // Streaming response
        const reader = response.body
          .pipeThrough(new TextDecoderStream())
          .getReader();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          accumulated += value;

          // Try to extract spec from accumulated text
          let spec: Spec | undefined;
          let text = accumulated;
          try {
            // Check if response contains a JSON spec block
            const jsonMatch = accumulated.match(/```json\n([\s\S]*?)\n```/);
            if (jsonMatch) {
              const parsed = JSON.parse(jsonMatch[1]);
              if (parsed.root && parsed.elements) {
                spec = parsed as Spec;
                text = accumulated.replace(
                  /```json\n[\s\S]*?\n```/,
                  "[Spec generated]",
                );
              }
            }
          } catch {
            /* not valid JSON yet */
          }

          setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = {
              ...next[next.length - 1],
              text,
              ...(spec ? { spec } : {}),
            };
            return next;
          });
        }
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        // User cancelled — keep partial messages as-is
      } else {
        setError(err instanceof Error ? err.message : "Failed to send message");
        // Remove the empty assistant message on error
        setMessages((prev) => prev.slice(0, -1));
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  }, [input, isStreaming, apiUrl, currentSpec, messages]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend],
  );

  const handleClear = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  const handleAbort = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  return (
    <div data-slot="playground-chat" className="flex h-full flex-col">
      {/* Messages area */}
      <ScrollArea data-slot="playground-chat-messages" className="flex-1">
        <div
          ref={scrollRef}
          className="flex flex-col gap-3 p-4"
          aria-live="polite"
        >
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center py-8">
              <p className="text-xs text-muted-foreground/60">
                Ask AI to generate or modify your UI spec.
              </p>
              <p className="mt-1 text-[10px] text-muted-foreground/40">
                Cmd+L to focus &middot; Cmd+Enter to send
              </p>
            </div>
          )}
          {messages.map((msg, i) => (
            <div
              key={i}
              className={cn(
                "flex",
                msg.role === "user" ? "justify-end" : "justify-start",
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] rounded-xl px-3 py-2 text-sm",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-surface-secondary text-foreground",
                )}
              >
                {msg.text && <p className="whitespace-pre-wrap">{msg.text}</p>}
                {msg.spec && (
                  <div className="mt-2 rounded-lg border border-border bg-surface p-3">
                    <div className="mb-2 max-h-40 overflow-hidden">
                      <Renderer
                        spec={msg.spec}
                        registry={prototyperComponents}
                      />
                    </div>
                    {onApplySpec && (
                      <Button
                        variant="outline"
                        size="xs"
                        className="mt-1 w-full gap-1.5"
                        onClick={() => onApplySpec(msg.spec!)}
                      >
                        <ArrowDownToLine className="size-3" />
                        Apply to Editor
                      </Button>
                    )}
                  </div>
                )}
                {msg.role === "assistant" &&
                  !msg.text &&
                  !msg.spec &&
                  isStreaming &&
                  i === messages.length - 1 && (
                    <div className="flex items-center gap-1 py-1">
                      <span
                        className="inline-flex items-center gap-0.5"
                        aria-label="Thinking"
                      >
                        <span
                          className="size-1.5 animate-bounce motion-reduce:animate-none rounded-full bg-muted-foreground"
                          style={{
                            animationDelay: "0ms",
                            animationDuration: "600ms",
                          }}
                        />
                        <span
                          className="size-1.5 animate-bounce motion-reduce:animate-none rounded-full bg-muted-foreground"
                          style={{
                            animationDelay: "150ms",
                            animationDuration: "600ms",
                          }}
                        />
                        <span
                          className="size-1.5 animate-bounce motion-reduce:animate-none rounded-full bg-muted-foreground"
                          style={{
                            animationDelay: "300ms",
                            animationDuration: "600ms",
                          }}
                        />
                      </span>
                    </div>
                  )}
              </div>
            </div>
          ))}
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-xs text-destructive"
            >
              {error}
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input area */}
      <div data-slot="playground-chat-input-area" className="bg-surface p-2">
        <div className="flex items-center gap-2">
          {messages.length > 0 && (
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={handleClear}
              aria-label="Clear chat"
            >
              <RefreshCw className="size-3" />
            </Button>
          )}
          <Input
            data-slot="playground-chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask AI to build or modify UI..."
            className="h-8 flex-1 text-xs"
            disabled={isStreaming}
          />
          {isStreaming ? (
            <Button
              size="icon-xs"
              variant="destructive"
              onClick={handleAbort}
              aria-label="Stop generating"
            >
              <Square className="size-3" />
            </Button>
          ) : (
            <Button
              size="icon-xs"
              onClick={handleSend}
              disabled={!input.trim()}
              aria-label="Send message"
            >
              <Send className="size-3" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
