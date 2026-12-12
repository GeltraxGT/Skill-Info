"use client";

import { Progress, ProgressLabel, ProgressValue } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface ProgressProps {
  value: number;
  label?: string;
  color?: "default" | "success" | "warning" | "destructive" | "info";
  size?: "sm" | "md" | "lg" | "xl";
}

export function ProgressWrapper({
  props,
}: ComponentRenderProps<ProgressProps>) {
  const { value, label, color = "default", size = "md" } = props;
  const clampedValue = Math.max(0, Math.min(100, value));

  return (
    <Progress value={clampedValue} color={color} size={size}>
      {(label || clampedValue !== undefined) && (
        <div className="mb-2 flex w-full items-center justify-between gap-3">
          {label ? <ProgressLabel>{label}</ProgressLabel> : <span />}
          <ProgressValue />
        </div>
      )}
    </Progress>
  );
}
