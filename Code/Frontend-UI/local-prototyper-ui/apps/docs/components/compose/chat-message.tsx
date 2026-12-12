"use client";

import type { ChatMessage as ChatMessageType } from "./chat-thread-types";
import { Renderer } from "@prototyperco/compose/react";
import { prototyperComponents } from "@prototyperco/compose/components";
import { cn } from "@/lib/utils";

interface ChatMessageProps {
  message: ChatMessageType;
  isLastAssistant?: boolean;
}

export function ChatMessage({ message, isLastAssistant }: ChatMessageProps) {
  const isUser = message.role === "user";
  const showThinking =
    !isUser &&
    !message.text &&
    !message.spec &&
    message.isStreaming &&
    isLastAssistant;

  return (
    <div
      data-slot="chat-message"
      data-role={message.role}
      className={cn(
        "flex animate-in fade-in-0 slide-in-from-bottom-2 duration-200 motion-reduce:animate-none",
        isUser ? "justify-end" : "justify-start",
      )}
    >
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-2.5 md:max-w-lg",
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-surface-secondary text-foreground",
        )}
      >
        {message.text && (
          <p className="text-sm whitespace-pre-wrap">{message.text}</p>
        )}

        {message.spec && (
          <div
            data-slot="chat-spec-card"
            className={cn(
              "mt-3 rounded-lg border bg-surface p-4 shadow-surface",
              message.isStreaming
                ? "border-primary/30 motion-safe:animate-pulse motion-reduce:animate-none"
                : "border-border",
            )}
          >
            <Renderer spec={message.spec} registry={prototyperComponents} />
          </div>
        )}

        {showThinking && (
          <div className="flex items-center gap-1 py-1">
            <span
              className="inline-flex items-center gap-0.5"
              aria-label="Thinking"
            >
              <span
                className="size-1.5 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none"
                style={{ animationDelay: "0ms", animationDuration: "600ms" }}
              />
              <span
                className="size-1.5 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none"
                style={{ animationDelay: "150ms", animationDuration: "600ms" }}
              />
              <span
                className="size-1.5 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none"
                style={{ animationDelay: "300ms", animationDuration: "600ms" }}
              />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
