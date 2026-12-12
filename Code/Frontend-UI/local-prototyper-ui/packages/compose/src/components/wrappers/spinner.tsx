"use client";

import { Spinner } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
}

export function SpinnerWrapper({ props }: ComponentRenderProps<SpinnerProps>) {
  const { size = "md", label } = props;

  return (
    <span data-slot="spinner-wrapper">
      <Spinner size={size} aria-label={label} />
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}
