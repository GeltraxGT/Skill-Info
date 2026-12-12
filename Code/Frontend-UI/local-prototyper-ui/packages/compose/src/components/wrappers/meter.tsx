"use client";

import {
  Meter,
  MeterTrack,
  MeterIndicator,
  MeterLabel,
  MeterValue,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface MeterProps {
  value: number;
  min?: number;
  max?: number;
  label?: string;
  color?: "default" | "success" | "warning" | "destructive" | "info";
}

export function MeterWrapper({ props }: ComponentRenderProps<MeterProps>) {
  const { value, min = 0, max = 100, label, color = "default" } = props;

  return (
    <Meter value={value} min={min} max={max}>
      <div className="flex items-center justify-between">
        {label && <MeterLabel>{label}</MeterLabel>}
        <MeterValue />
      </div>
      <MeterTrack color={color}>
        <MeterIndicator color={color} />
      </MeterTrack>
    </Meter>
  );
}
