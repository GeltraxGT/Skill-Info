"use client";

import { Separator } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
}

export function SeparatorWrapper({
  props,
}: ComponentRenderProps<SeparatorProps>) {
  const { orientation = "horizontal" } = props;

  return <Separator orientation={orientation} />;
}
