"use client";

import { useState, useEffect } from "react";
import type { ComponentRenderProps } from "../../react";

interface ToastProps {
  title: string;
  description?: string;
  variant?: "default" | "success" | "destructive" | "warning";
  duration?: number;
}

const variantClasses: Record<string, string> = {
  default: "border-l-muted-foreground",
  success: "border-l-success",
  destructive: "border-l-destructive",
  warning: "border-l-warning",
};

const variantIcons: Record<string, string> = {
  default: "\u24D8",
  success: "\u2713",
  destructive: "\u2717",
  warning: "\u26A0",
};

export function ToastWrapper({
  props,
  emit,
}: ComponentRenderProps<ToastProps>) {
  const { title, description, variant = "default", duration = 5000 } = props;
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (duration <= 0) return;
    const timer = setTimeout(() => {
      setVisible(false);
      emit("dismiss");
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, emit]);

  if (!visible) return null;

  return (
    <div
      data-slot="toast"
      role="status"
      aria-live="polite"
      className={`relative flex w-full max-w-sm items-start gap-3 rounded-xl border border-l-4 bg-overlay text-overlay-foreground p-4 shadow-overlay animate-in slide-in-from-right fade-in duration-300 ${variantClasses[variant] ?? variantClasses.default}`}
    >
      <span
        data-slot="toast-icon"
        className="mt-0.5 shrink-0 text-base leading-none"
        aria-hidden="true"
      >
        {variantIcons[variant] ?? variantIcons.default}
      </span>
      <div data-slot="toast-content" className="flex flex-1 flex-col gap-1">
        <p data-slot="toast-title" className="text-sm font-medium">
          {title}
        </p>
        {description && (
          <p
            data-slot="toast-description"
            className="text-sm text-muted-foreground"
          >
            {description}
          </p>
        )}
      </div>
      <button
        data-slot="toast-close"
        type="button"
        onClick={() => {
          setVisible(false);
          emit("dismiss");
        }}
        className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Dismiss"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
