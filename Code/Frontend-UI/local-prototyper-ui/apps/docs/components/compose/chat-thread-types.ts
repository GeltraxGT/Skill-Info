import type { Spec } from "@prototyperco/compose/core";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text?: string;
  spec?: Spec | null;
  isStreaming?: boolean;
  timestamp: number;
}

export interface ChatThread {
  messages: ChatMessage[];
  isStreaming: boolean;
}

export type ChatMode = "demo" | "live";
