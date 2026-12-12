"use client";

import type { ComponentRenderProps } from "../../react";

interface BadgeProps {
  text: string;
  variant?: "default" | "secondary" | "destructive" | "outline";
}

const variantClasses: Record<string, string> = {
  default: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  destructive: "bg-destructive text-destructive-foreground",
  outline: "border border-border text-foreground",
};

export function BadgeWrapper({ props }: ComponentRenderProps<BadgeProps>) {
  const { text, variant = "default" } = props;

  return (
    <span
      data-slot="badge"
      className={`inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${variantClasses[variant] ?? variantClasses.default}`}
    >
      {text}
    </span>
  );
}
