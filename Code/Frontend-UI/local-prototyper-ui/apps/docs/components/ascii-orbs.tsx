"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

const ASCII_CHARS = " .·:;=+*#%@";
const ASCII_FONT_SIZE = 8;
const ASCII_LINE_HEIGHT = 1.2;

function generateFrame(
  tick: number,
  cols: number,
  rows: number,
  phaseOffset = 0,
): string {
  const lines: string[] = [];

  for (let y = 0; y < rows; y++) {
    let line = "";

    for (let x = 0; x < cols; x++) {
      const cx = x / cols - 0.5;
      const cy = y / rows - 0.5;
      const dist = Math.sqrt(cx * cx + cy * cy);
      const wave = Math.sin(dist * 14 - tick * 0.04 + phaseOffset) * 0.5 + 0.5;
      const ripple =
        Math.sin(cx * 6 + tick * 0.02 + phaseOffset) *
          Math.cos(cy * 6 + tick * 0.025 + phaseOffset * 0.5) *
          0.5 +
        0.5;
      const drift = Math.sin(y * 0.15 + tick * 0.01 + phaseOffset) * 0.15;
      const shimmer =
        Math.sin((x + y) * 0.18 + tick * 0.018 + phaseOffset * 1.7) * 0.08;
      const val = wave * 0.5 + ripple * 0.35 + drift + shimmer + 0.05;
      const clamped = Math.max(0, Math.min(1, val));
      const idx = Math.floor(clamped * (ASCII_CHARS.length - 1));
      line += ASCII_CHARS[idx];
    }

    lines.push(line);
  }

  return lines.join("\n");
}

function measureChar(): { w: number; h: number } {
  const span = document.createElement("span");
  span.style.fontFamily = '"Geist Mono", ui-monospace, monospace';
  span.style.fontSize = `${ASCII_FONT_SIZE}px`;
  span.style.lineHeight = String(ASCII_LINE_HEIGHT);
  span.style.position = "absolute";
  span.style.visibility = "hidden";
  span.style.whiteSpace = "pre";
  span.textContent = "X";
  document.body.appendChild(span);
  const rect = span.getBoundingClientRect();
  document.body.removeChild(span);
  return { w: rect.width || 4.8, h: rect.height || 9.6 };
}

export function AsciiOrbs({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState("");
  const [glowFrame, setGlowFrame] = useState("");
  const [visible, setVisible] = useState(false);

  const getSize = useCallback(() => {
    if (!containerRef.current) return null;

    const { w, h } = measureChar();
    const rect = containerRef.current.getBoundingClientRect();

    return {
      cols: Math.ceil(rect.width / w) + 2,
      rows: Math.ceil(rect.height / h) + 2,
    };
  }, []);

  useEffect(() => {
    setVisible(true);

    let tick = 0;
    let size = getSize();
    if (!size) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const updateFrames = () => {
      if (!size) return;
      setFrame(generateFrame(tick, size.cols, size.rows, 0));
      setGlowFrame(generateFrame(tick, size.cols, size.rows, 1.7));
    };

    updateFrames();

    const resizeObserver = new ResizeObserver(() => {
      size = getSize();
      updateFrames();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    if (prefersReduced) {
      return () => resizeObserver.disconnect();
    }

    const interval = window.setInterval(() => {
      tick += 1;
      updateFrames();
    }, 50);

    return () => {
      window.clearInterval(interval);
      resizeObserver.disconnect();
    };
  }, [getSize]);

  return (
    <div
      ref={containerRef}
      data-slot="ascii-orbs"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
      style={{
        maskImage:
          "linear-gradient(to bottom, black 0%, black 60%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to bottom, black 0%, black 60%, transparent)",
      }}
    >
      {visible && (
        <>
          <pre
            className={cn(
              "absolute inset-0 overflow-hidden whitespace-pre font-mono text-[8px] leading-[1.2] text-foreground/20 transition-opacity duration-1000 ease-smooth",
              visible ? "opacity-[0.38]" : "opacity-0",
            )}
          >
            {frame}
          </pre>

          <pre
            className={cn(
              "absolute inset-0 overflow-hidden whitespace-pre font-mono text-[8px] leading-[1.2] text-muted-foreground/14 blur-[0.35px] transition-opacity duration-1000 ease-smooth",
              visible ? "opacity-100" : "opacity-0",
            )}
          >
            {glowFrame}
          </pre>
        </>
      )}
    </div>
  );
}
