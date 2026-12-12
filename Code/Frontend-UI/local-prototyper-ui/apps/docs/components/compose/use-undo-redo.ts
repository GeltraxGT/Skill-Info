"use client";

import { useState, useCallback, useRef } from "react";

interface UndoRedoState<T> {
  value: T;
  set: (newValue: T) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  reset: (value: T) => void;
}

export function useUndoRedo<T>(initial: T, maxHistory = 100): UndoRedoState<T> {
  const [value, setValue] = useState(initial);
  const historyRef = useRef<T[]>([initial]);
  const [index, setIndex] = useState(0);

  const set = useCallback(
    (newValue: T) => {
      const history = historyRef.current;

      setIndex((prev) => {
        // Discard any redo history
        historyRef.current = history.slice(0, prev + 1);
        historyRef.current.push(newValue);

        // Trim to max
        if (historyRef.current.length > maxHistory) {
          historyRef.current = historyRef.current.slice(-maxHistory);
        }

        const newIndex = historyRef.current.length - 1;
        setValue(newValue);
        return newIndex;
      });
    },
    [maxHistory],
  );

  const undo = useCallback(() => {
    setIndex((prev) => {
      if (prev > 0) {
        const newIndex = prev - 1;
        setValue(historyRef.current[newIndex]);
        return newIndex;
      }
      return prev;
    });
  }, []);

  const redo = useCallback(() => {
    setIndex((prev) => {
      if (prev < historyRef.current.length - 1) {
        const newIndex = prev + 1;
        setValue(historyRef.current[newIndex]);
        return newIndex;
      }
      return prev;
    });
  }, []);

  const reset = useCallback((newValue: T) => {
    historyRef.current = [newValue];
    setIndex(0);
    setValue(newValue);
  }, []);

  return {
    value,
    set,
    undo,
    redo,
    canUndo: index > 0,
    canRedo: index < historyRef.current.length - 1,
    reset,
  };
}
