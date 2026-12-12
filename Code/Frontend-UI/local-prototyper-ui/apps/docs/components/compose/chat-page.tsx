"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { Spec } from "@prototyperco/compose/core";
import { createStreamCompiler } from "@prototyperco/compose/core";
import { ScrollArea } from "@/registry/ui/scroll-area";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/ui/segmented-control";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip";
import { Separator } from "@/registry/ui/separator";
import { Send, Square, Trash2, Pause, Play, CircleDot } from "lucide-react";
import { cn } from "@/lib/utils";
import { ChatMessage } from "./chat-message";
import { useDemoPlayer } from "./chat-demo-player";
import { demoSequences } from "./demo-sequences";
import type {
  ChatMessage as ChatMessageType,
  ChatMode,
} from "./chat-thread-types";

export function ChatPage() {
  const [mode, setMode] = useState<ChatMode>("demo");
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [input, setInput] = useState("");
  const [apiKey, setApiKey] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("compose-api-key") || "";
    }
    return "";
  });
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Demo player
  const demo = useDemoPlayer({
    sequences: demoSequences,
    autoPlay: mode === "demo",
    onMessagesChange: setMessages,
    onStreamingChange: setIsStreaming,
  });

  // Auto-scroll on message changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Save API key to localStorage
  const handleApiKeyChange = useCallback((value: string) => {
    setApiKey(value);
    if (typeof window !== "undefined") {
      localStorage.setItem("compose-api-key", value);
    }
  }, []);

  // Mode switch
  const handleModeChange = useCallback(
    (value: string) => {
      const newMode = value as ChatMode;
      setMode(newMode);
      demo.clearAndReset();
      setMessages([]);
      setIsStreaming(false);
      setInput("");
    },
    [demo],
  );

  // Live mode: send message
  const handleSend = useCallback(async () => {
    const trimmed = input.trim();
    if (!trimmed || isStreaming) return;

    setInput("");

    const userMsg: ChatMessageType = {
      id: `live-${Date.now()}-user`,
      role: "user",
      text: trimmed,
      timestamp: Date.now(),
    };
    const assistantMsg: ChatMessageType = {
      id: `live-${Date.now()}-assistant`,
      role: "assistant",
      isStreaming: true,
      timestamp: Date.now(),
    };

    const newMessages = [...messages, userMsg, assistantMsg];
    setMessages(newMessages);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/compose/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(apiKey ? { "x-api-key": apiKey } : {}),
        },
        body: JSON.stringify({
          message: trimmed,
          history: messages
            .filter((m) => m.text)
            .map((m) => ({ role: m.role, text: m.text })),
        }),
        signal: controller.signal,
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      if (!response.body) {
        const text = await response.text();
        setMessages((prev) => {
          const next = [...prev];
          const last = next.length - 1;
          next[last] = { ...next[last], text, isStreaming: false };
          return next;
        });
      } else {
        const reader = response.body
          .pipeThrough(new TextDecoderStream())
          .getReader();
        let accumulated = "";
        const compiler = createStreamCompiler();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          accumulated += value;

          // Try to parse spec patches from accumulated text
          let spec: Spec | null = null;
          let text = accumulated;
          try {
            const jsonMatch = accumulated.match(/```json\n([\s\S]*?)\n```/);
            if (jsonMatch) {
              const parsed = JSON.parse(jsonMatch[1]);
              if (parsed.root && parsed.elements) {
                spec = parsed as Spec;
                text = accumulated.replace(
                  /```json\n[\s\S]*?\n```/,
                  "[UI generated]",
                );
              }
            }
          } catch {
            // Try line-by-line JSONL patches
            const specResult = compiler.push(value);
            if (specResult) spec = specResult;
          }

          setMessages((prev) => {
            const next = [...prev];
            const last = next.length - 1;
            next[last] = {
              ...next[last],
              text: text || undefined,
              ...(spec ? { spec } : {}),
              isStreaming: true,
            };
            return next;
          });
        }
      }

      // Mark complete
      setMessages((prev) => {
        const next = [...prev];
        const last = next.length - 1;
        next[last] = { ...next[last], isStreaming: false };
        return next;
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        // User cancelled
      } else {
        setMessages((prev) => {
          const next = [...prev];
          const last = next.length - 1;
          next[last] = {
            ...next[last],
            text: `Error: ${err instanceof Error ? err.message : "Failed to send"}`,
            isStreaming: false,
          };
          return next;
        });
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  }, [input, isStreaming, messages, apiKey]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend],
  );

  const handleAbort = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const handleClear = useCallback(() => {
    if (mode === "demo") {
      demo.clearAndReset();
    }
    setMessages([]);
    setIsStreaming(false);
  }, [mode, demo]);

  // Find last assistant message index for thinking indicator
  const lastAssistantIdx = messages.reduce(
    (acc, msg, i) => (msg.role === "assistant" ? i : acc),
    -1,
  );

  return (
    <div data-slot="chat-page" className="flex min-h-0 flex-1 flex-col">
      {/* Top bar */}
      <div
        data-slot="chat-top-bar"
        className="flex h-12 shrink-0 items-center gap-3 bg-surface px-4"
      >
        <SegmentedControl value={mode} onValueChange={handleModeChange}>
          <SegmentedControlItem value="demo">Demo</SegmentedControlItem>
          <SegmentedControlItem value="live">Live AI</SegmentedControlItem>
        </SegmentedControl>

        {mode === "demo" && (
          <>
            <Separator orientation="vertical" className="h-5" />
            <Select
              value={
                demo.currentIndex >= 0
                  ? demoSequences[demo.currentIndex].id
                  : ""
              }
              onValueChange={(val) => {
                const idx = demoSequences.findIndex((s) => s.id === val);
                if (idx >= 0) demo.jumpToSequence(idx);
              }}
            >
              <SelectTrigger className="h-7 w-44 text-xs">
                <SelectValue placeholder="Pick a demo..." />
              </SelectTrigger>
              <SelectContent>
                {demoSequences.map((seq) => (
                  <SelectItem key={seq.id} value={seq.id}>
                    {seq.prompt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center gap-1">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      onClick={demo.togglePause}
                      aria-label={demo.isPaused ? "Resume" : "Pause"}
                    />
                  }
                >
                  {demo.isPaused ? (
                    <Play className="size-3" />
                  ) : (
                    <Pause className="size-3" />
                  )}
                </TooltipTrigger>
                <TooltipContent>
                  {demo.isPaused ? "Resume" : "Pause"}
                </TooltipContent>
              </Tooltip>
            </div>
          </>
        )}

        {mode === "live" && (
          <>
            <Separator orientation="vertical" className="h-5" />
            <Input
              value={apiKey}
              onChange={(e) => handleApiKeyChange(e.target.value)}
              placeholder="API key (optional)"
              type="password"
              className="h-7 w-48 text-xs"
            />
          </>
        )}

        <div className="ml-auto flex items-center gap-2">
          {isStreaming && (
            <span className="flex items-center gap-1.5 text-xs text-success">
              <CircleDot className="size-3 motion-safe:animate-pulse motion-reduce:animate-none" />
              Streaming
            </span>
          )}
          {messages.length > 0 && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    onClick={handleClear}
                    aria-label="Clear chat"
                  />
                }
              >
                <Trash2 className="size-3" />
              </TooltipTrigger>
              <TooltipContent>Clear chat</TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>

      {/* Message area */}
      <ScrollArea data-slot="chat-messages" className="flex-1 min-h-0">
        <div
          ref={scrollRef}
          className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-6"
          aria-live="polite"
        >
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16">
              <p className="text-sm text-muted-foreground">
                {mode === "demo"
                  ? "A demo will start automatically..."
                  : "Send a message to generate UI"}
              </p>
              <p className="mt-1 text-xs text-muted-foreground/60">
                {mode === "live" && "Cmd+Enter to send"}
              </p>
            </div>
          )}

          {messages.map((msg, i) => (
            <ChatMessage
              key={msg.id}
              message={msg}
              isLastAssistant={i === lastAssistantIdx}
            />
          ))}
        </div>
      </ScrollArea>

      {/* Input area */}
      <div data-slot="chat-input-area" className="bg-surface px-4 py-3">
        <div className="mx-auto flex max-w-2xl items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              mode === "demo"
                ? "Switch to Live AI mode to chat..."
                : "Describe the UI you want to build..."
            }
            className="h-9 flex-1 text-sm"
            disabled={mode === "demo" || isStreaming}
          />
          {isStreaming && mode === "live" ? (
            <Button
              size="icon-sm"
              variant="destructive"
              onClick={handleAbort}
              aria-label="Stop generating"
            >
              <Square className="size-3.5" />
            </Button>
          ) : (
            <Button
              size="icon-sm"
              onClick={handleSend}
              disabled={mode === "demo" || !input.trim()}
              aria-label="Send message"
            >
              <Send className="size-3.5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
