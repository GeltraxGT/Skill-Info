"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type MouseEvent as ReactMouseEvent,
  type RefObject,
} from "react";

interface UseBottomPanelResizeOptions {
  containerRef: RefObject<HTMLDivElement | null>;
  bottomHeight: number;
  setBottomHeight: (height: number | ((prev: number) => number)) => void;
  bottomOpen: boolean;
  setBottomOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
}

interface UseBottomPanelResizeReturn {
  handleResizeStart: (e: ReactMouseEvent) => void;
  handleTouchResizeStart: (e: React.TouchEvent) => void;
  handleDoubleClick: () => void;
  isDragging: RefObject<boolean>;
}

export function useBottomPanelResize({
  containerRef,
  bottomHeight,
  setBottomHeight,
  bottomOpen,
  setBottomOpen,
}: UseBottomPanelResizeOptions): UseBottomPanelResizeReturn {
  const isDragging = useRef(false);
  const cleanupRef = useRef<(() => void) | null>(null);

  // Clean up any active listeners on unmount
  useEffect(() => {
    return () => {
      cleanupRef.current?.();
    };
  }, []);

  const handleResizeStart = useCallback(
    (e: ReactMouseEvent) => {
      e.preventDefault();
      isDragging.current = true;

      const startY = e.clientY;
      const startHeight = bottomHeight;

      const onMouseMove = (moveEvent: globalThis.MouseEvent) => {
        if (!isDragging.current) return;
        const containerHeight = containerRef.current?.offsetHeight ?? 800;
        const maxHeight = containerHeight * 0.6;
        const delta = startY - moveEvent.clientY;
        const newHeight = Math.min(
          Math.max(startHeight + delta, 100),
          maxHeight,
        );
        setBottomHeight(newHeight);
      };

      const onMouseUp = () => {
        isDragging.current = false;
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
        cleanupRef.current = null;
      };

      document.body.style.cursor = "ns-resize";
      document.body.style.userSelect = "none";
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);

      cleanupRef.current = () => {
        isDragging.current = false;
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
      };
    },
    [bottomHeight, containerRef, setBottomHeight],
  );

  const handleTouchResizeStart = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault();
      const touch = e.touches[0];
      isDragging.current = true;
      const startY = touch.clientY;
      const startHeight = bottomHeight;

      const onTouchMove = (moveEvent: TouchEvent) => {
        moveEvent.preventDefault();
        if (!isDragging.current) return;
        const containerHeight = containerRef.current?.offsetHeight ?? 800;
        const maxHeight = containerHeight * 0.6;
        const delta = startY - moveEvent.touches[0].clientY;
        const newHeight = Math.min(
          Math.max(startHeight + delta, 100),
          maxHeight,
        );
        setBottomHeight(newHeight);
      };

      const onTouchEnd = () => {
        isDragging.current = false;
        document.removeEventListener("touchmove", onTouchMove);
        document.removeEventListener("touchend", onTouchEnd);
        cleanupRef.current = null;
      };

      document.addEventListener("touchmove", onTouchMove, { passive: false });
      document.addEventListener("touchend", onTouchEnd);

      cleanupRef.current = () => {
        isDragging.current = false;
        document.removeEventListener("touchmove", onTouchMove);
        document.removeEventListener("touchend", onTouchEnd);
      };
    },
    [bottomHeight, containerRef, setBottomHeight],
  );

  // Double-click to toggle between 240px and 60% of container
  const handleDoubleClick = useCallback(() => {
    const containerHeight = containerRef.current?.offsetHeight ?? 800;
    const expandedHeight = containerHeight * 0.6;
    setBottomHeight((prev) =>
      prev < expandedHeight * 0.8 ? expandedHeight : 240,
    );
    if (!bottomOpen) setBottomOpen(true);
  }, [bottomOpen, containerRef, setBottomHeight, setBottomOpen]);

  return {
    handleResizeStart,
    handleTouchResizeStart,
    handleDoubleClick,
    isDragging,
  };
}
