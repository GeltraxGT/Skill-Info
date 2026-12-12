"use client";

import type { ComponentRenderProps } from "../../react";

interface AlertProps {
  title: string;
  description?: string;
  variant?: "default" | "destructive" | "success" | "warning" | "info";
}

const variantClasses: Record<string, string> = {
  default: "border-border bg-surface text-foreground",
  destructive: "border-destructive/50 bg-destructive/5 text-destructive",
  success: "border-success/50 bg-success/5 text-success",
  warning: "border-warning/50 bg-warning/5 text-warning",
  info: "border-info/50 bg-info/5 text-info",
};

const variantIcons: Record<string, string> = {
  default: "\u24D8",
  success: "\u2713",
  destructive: "\u2717",
  warning: "\u26A0",
  info: "\u24D8",
};

export function AlertWrapper({ props }: ComponentRenderProps<AlertProps>) {
  const { title, description, variant = "default" } = props;

  return (
    <div
      data-slot="alert"
      role="alert"
      className={`flex gap-3 rounded-xl border p-4 ${variantClasses[variant] ?? variantClasses.default}`}
    >
      <span
        data-slot="alert-icon"
        className="mt-0.5 shrink-0 text-base"
        aria-hidden="true"
      >
        {variantIcons[variant] ?? variantIcons.default}
      </span>
      <div data-slot="alert-content" className="flex flex-col gap-1">
        <p data-slot="alert-title" className="text-sm font-medium">
          {title}
        </p>
        {description && (
          <p data-slot="alert-description" className="text-sm opacity-80">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
