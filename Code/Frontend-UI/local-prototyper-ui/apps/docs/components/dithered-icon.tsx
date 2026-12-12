"use client";

import React, { useRef, useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/* Bayer 8×8 ordered-dithering threshold matrix */
const BAYER = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
];

function hashCode(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const hN = h / 360;
  const sN = s / 100;
  const lN = l / 100;

  if (sN === 0) {
    const v = Math.round(lN * 255);
    return [v, v, v];
  }

  const q = lN < 0.5 ? lN * (1 + sN) : lN + sN - lN * sN;
  const p = 2 * lN - q;

  const channel = (t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  return [
    Math.round(channel(hN + 1 / 3) * 255),
    Math.round(channel(hN) * 255),
    Math.round(channel(hN - 1 / 3) * 255),
  ];
}

export const DitheredIcon = React.memo(function DitheredIcon({
  seed,
  hue: hueProp,
  grayscale = false,
  size = 40,
  resolution = 16,
  className,
  children,
}: {
  seed: string;
  /** Override the hash-derived hue (0–360) */
  hue?: number;
  /** Render in grayscale (no color) */
  grayscale?: boolean;
  /** Display size in px */
  size?: number;
  /** Pixel grid resolution — lower = chunkier */
  resolution?: number;
  className?: string;
  children?: ReactNode;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const n = resolution;
    const h = hueProp ?? hashCode(seed) % 360;
    const s = grayscale ? 0 : 1;

    // Two-tone scheme (saturation zeroed + darker when grayscale)
    const fg = hslToRgb(h, 50 * s, grayscale ? 15 : 35);
    const bg = hslToRgb((h + 20) % 360, 40 * s, grayscale ? 35 : 68);

    // Off-center focal point derived from seed
    const cx = n * (0.3 + (hashCode(seed + "x") % 40) / 100);
    const cy = n * (0.3 + (hashCode(seed + "y") % 40) / 100);

    const imageData = ctx.createImageData(n, n);
    const data = imageData.data;

    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const dx = x - cx;
        const dy = y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        // Map distance to 0–1 gradient value
        const value = Math.min(1, dist / (n * 0.7));
        // Bayer threshold (normalized 0–1)
        const threshold = (BAYER[y % 8][x % 8] + 0.5) / 64;
        const color = value > threshold ? bg : fg;

        const idx = (y * n + x) * 4;
        data[idx] = color[0];
        data[idx + 1] = color[1];
        data[idx + 2] = color[2];
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imageData, 0, 0);
  }, [seed, hueProp, grayscale, resolution]);

  return (
    <div
      className={cn("relative shrink-0 overflow-hidden", className)}
      style={{ width: size, height: size }}
    >
      <canvas
        ref={canvasRef}
        width={resolution}
        height={resolution}
        className="absolute inset-0 size-full"
        style={{ imageRendering: "pixelated" }}
        aria-hidden="true"
      />
      {children && (
        <div className="absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  );
});
