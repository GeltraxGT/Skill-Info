"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createStreamCompiler } from "@prototyperco/compose/core";
import type { Spec } from "@prototyperco/compose/core";
import type { DemoSequence } from "./demo-sequences";
import type { ChatMessage } from "./chat-thread-types";

interface UseDemoPlayerOptions {
  sequences: DemoSequence[];
  autoPlay?: boolean;
  autoAdvanceDelayMs?: number;
  onMessagesChange: (messages: ChatMessage[]) => void;
  onStreamingChange: (isStreaming: boolean) => void;
}

export function useDemoPlayer({
  sequences,
  autoPlay = true,
  autoAdvanceDelayMs = 1500,
  onMessagesChange,
  onStreamingChange,
}: UseDemoPlayerOptions) {
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPaused, setIsPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const messagesRef = useRef<ChatMessage[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  const autoAdvanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelPlayback = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    if (autoAdvanceRef.current) {
      clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = null;
    }
  }, []);

  const updateMessages = useCallback(
    (msgs: ChatMessage[]) => {
      messagesRef.current = msgs;
      onMessagesChange([...msgs]);
    },
    [onMessagesChange],
  );

  const playSequence = useCallback(
    async (sequence: DemoSequence, sequenceIdx: number) => {
      cancelPlayback();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsPlaying(true);
      onStreamingChange(true);

      // Add user message
      const userMsg: ChatMessage = {
        id: `demo-${sequenceIdx}-user`,
        role: "user",
        text: sequence.prompt,
        timestamp: Date.now(),
      };

      // Add assistant placeholder
      const assistantMsg: ChatMessage = {
        id: `demo-${sequenceIdx}-assistant`,
        role: "assistant",
        isStreaming: true,
        timestamp: Date.now(),
      };

      const currentMessages = [...messagesRef.current, userMsg, assistantMsg];
      updateMessages(currentMessages);

      // Wait for thinking delay
      await delay(sequence.thinkingMs, controller.signal);
      if (controller.signal.aborted) return;

      // Add assistant text if available
      const assistantText = (
        sequence as DemoSequence & { assistantText?: string }
      ).assistantText;
      if (assistantText) {
        const msgs = [...messagesRef.current];
        const lastIdx = msgs.length - 1;
        msgs[lastIdx] = { ...msgs[lastIdx], text: assistantText };
        updateMessages(msgs);
        await delay(300, controller.signal);
        if (controller.signal.aborted) return;
      }

      // Stream patches
      const compiler = createStreamCompiler();

      for (const { patch, delayMs } of sequence.patches) {
        if (controller.signal.aborted) return;

        // Wait for pause to be lifted
        while (isPaused && !controller.signal.aborted) {
          await delay(100, controller.signal);
        }
        if (controller.signal.aborted) return;

        // Apply patch
        const line = JSON.stringify(patch) + "\n";
        const spec = compiler.push(line);

        if (spec) {
          const msgs = [...messagesRef.current];
          const lastIdx = msgs.length - 1;
          msgs[lastIdx] = {
            ...msgs[lastIdx],
            spec: { ...spec },
            isStreaming: true,
          };
          updateMessages(msgs);
        }

        await delay(delayMs, controller.signal);
      }

      if (controller.signal.aborted) return;

      // Mark streaming complete
      const msgs = [...messagesRef.current];
      const lastIdx = msgs.length - 1;
      msgs[lastIdx] = { ...msgs[lastIdx], isStreaming: false };
      updateMessages(msgs);

      setIsPlaying(false);
      onStreamingChange(false);

      // Auto-advance to next sequence
      if (autoPlay && sequenceIdx < sequences.length - 1) {
        autoAdvanceRef.current = setTimeout(() => {
          const nextIdx = sequenceIdx + 1;
          setCurrentIndex(nextIdx);
          playSequence(sequences[nextIdx], nextIdx);
        }, autoAdvanceDelayMs);
      }
    },
    [
      cancelPlayback,
      updateMessages,
      onStreamingChange,
      autoPlay,
      autoAdvanceDelayMs,
      sequences,
      isPaused,
    ],
  );

  const jumpToSequence = useCallback(
    (index: number) => {
      cancelPlayback();
      setCurrentIndex(index);
      // Clear messages and start fresh
      updateMessages([]);
      setTimeout(() => {
        playSequence(sequences[index], index);
      }, 100);
    },
    [cancelPlayback, sequences, playSequence, updateMessages],
  );

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  const clearAndReset = useCallback(() => {
    cancelPlayback();
    setCurrentIndex(-1);
    setIsPlaying(false);
    onStreamingChange(false);
    updateMessages([]);
  }, [cancelPlayback, onStreamingChange, updateMessages]);

  // Auto-play first sequence on mount
  useEffect(() => {
    if (autoPlay && sequences.length > 0 && currentIndex === -1) {
      const timer = setTimeout(() => {
        setCurrentIndex(0);
        playSequence(sequences[0], 0);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => cancelPlayback();
  }, [cancelPlayback]);

  return {
    currentIndex,
    isPaused,
    isPlaying,
    jumpToSequence,
    togglePause,
    clearAndReset,
  };
}

function delay(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        resolve();
      },
      { once: true },
    );
  });
}
