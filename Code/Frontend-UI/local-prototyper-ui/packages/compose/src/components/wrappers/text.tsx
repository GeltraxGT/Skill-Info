"use client";

import type { ComponentRenderProps } from "../../react";

interface TextProps {
  content: string;
  variant?: "body" | "lead" | "muted" | "small";
}

const variantClasses: Record<string, string> = {
  body: "text-sm leading-relaxed",
  lead: "text-lg leading-relaxed text-muted-foreground",
  muted: "text-sm text-muted-foreground",
  small: "text-xs text-muted-foreground",
};

export function TextWrapper({ props }: ComponentRenderProps<TextProps>) {
  const { content, variant = "body" } = props;

  return (
    <p
      data-slot="text"
      className={variantClasses[variant] ?? variantClasses.body}
    >
      {content}
    </p>
  );
}
