"use client";

import { Label } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface LabelProps {
  text: string;
  htmlFor?: string;
}

export function LabelWrapper({ props }: ComponentRenderProps<LabelProps>) {
  const { text, htmlFor } = props;

  return <Label htmlFor={htmlFor}>{text}</Label>;
}
