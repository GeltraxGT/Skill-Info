"use client";

import type { ComponentRenderProps } from "../../react";

interface SpacerProps {
  size?: number | "auto";
}

export function SpacerWrapper({ props }: ComponentRenderProps<SpacerProps>) {
  const { size } = props;

  if (size === undefined || size === "auto") {
    return <div data-slot="spacer" className="flex-1" />;
  }

  const rem = size * 0.25;
  return (
    <div
      data-slot="spacer"
      style={{ height: `${rem}rem`, width: `${rem}rem` }}
    />
  );
}
