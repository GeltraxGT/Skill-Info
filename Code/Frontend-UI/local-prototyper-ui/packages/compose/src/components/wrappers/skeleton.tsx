"use client";

import { Skeleton } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface SkeletonProps {
  width?: string;
  height?: string;
  className?: string;
  rounded?: boolean;
}

export function SkeletonWrapper({
  props,
}: ComponentRenderProps<SkeletonProps>) {
  const { width, height, className, rounded } = props;

  return (
    <Skeleton
      className={className}
      style={{
        width: width ?? undefined,
        height: height ?? undefined,
        borderRadius: rounded ? "9999px" : undefined,
      }}
    />
  );
}
