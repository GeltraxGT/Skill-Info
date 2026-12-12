"use client";

import type { Spec, JsonPatch } from "@prototyperco/compose/core";
import { traverseSpec, createStreamCompiler } from "@prototyperco/compose/core";

/**
 * Convert a complete spec into a sequence of JSON Patch operations.
 * Elements are ordered topologically (parents before children) via DFS.
 */
export function specToPatches(spec: Spec): JsonPatch[] {
  const patches: JsonPatch[] = [];
  if (spec.state && Object.keys(spec.state).length > 0) {
    patches.push({ op: "add", path: "/state", value: spec.state });
  }
  patches.push({ op: "add", path: "/root", value: spec.root });
  traverseSpec(spec, (element: unknown, key: string) => {
    patches.push({ op: "add", path: `/elements/${key}`, value: element });
  });
  return patches;
}

export type SimulationSpeed = "slow" | "normal" | "fast" | "custom";

const SPEED_MAP: Record<string, number> = {
  slow: 200,
  normal: 100,
  fast: 30,
};

export interface SimulationController {
  pause: () => void;
  resume: () => void;
  step: () => void;
  abort: () => void;
  isPaused: boolean;
}

export interface SimulationProgress {
  current: number;
  total: number;
  percentage: number;
  spec: Spec | null;
}

/**
 * Simulate streaming by feeding patches one at a time with delays.
 * Returns a controller for pause/resume/step/abort.
 */
export function simulateStream(
  spec: Spec,
  onProgress: (progress: SimulationProgress) => void,
  options?: {
    speed?: SimulationSpeed;
    customDelayMs?: number;
    onComplete?: () => void;
    signal?: AbortSignal;
  },
): SimulationController {
  const patches = specToPatches(spec);
  const total = patches.length;
  const compiler = createStreamCompiler();

  let paused = false;
  let stepRequested = false;
  let aborted = false;
  let index = 0;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  function getDelay(): number {
    if (options?.speed === "custom" && options?.customDelayMs !== undefined) {
      return options.customDelayMs;
    }
    return SPEED_MAP[options?.speed ?? "normal"] ?? 100;
  }

  function processNext() {
    if (aborted || options?.signal?.aborted || index >= total) {
      if (!aborted) options?.onComplete?.();
      return;
    }

    if (paused && !stepRequested) {
      return; // Wait for resume or step
    }
    stepRequested = false;

    const line = JSON.stringify(patches[index]) + "\n";
    const result = compiler.push(line);
    index++;

    onProgress({
      current: index,
      total,
      percentage: Math.round((index / total) * 100),
      spec: result,
    });

    if (index < total && !paused) {
      timeoutId = setTimeout(processNext, getDelay());
    } else if (index >= total) {
      options?.onComplete?.();
    }
  }

  const controller: SimulationController = {
    get isPaused() {
      return paused;
    },
    pause() {
      paused = true;
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    },
    resume() {
      if (!paused) return;
      paused = false;
      processNext();
    },
    step() {
      if (!paused) return;
      stepRequested = true;
      processNext();
    },
    abort() {
      aborted = true;
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    },
  };

  // Start
  processNext();

  return controller;
}
