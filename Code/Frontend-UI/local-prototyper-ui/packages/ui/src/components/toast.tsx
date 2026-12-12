"use client";

import * as React from "react";
import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import type {
  ToastObject,
  ToastManagerAddOptions,
  ToastManagerPromiseOptions,
} from "@base-ui/react/toast";
import {
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from "lucide-react";

import { cn } from "../lib/utils";

// ── Global manager (imperative API from outside React) ──────────────────────

const toastManager = ToastPrimitive.createToastManager();

// ── Icons per type ──────────────────────────────────────────────────────────

const toastIcons: Record<string, React.ReactNode> = {
  success: (
    <CircleCheckIcon
      data-slot="toast-icon"
      className="size-4 shrink-0 text-success"
    />
  ),
  info: (
    <InfoIcon data-slot="toast-icon" className="size-4 shrink-0 text-info" />
  ),
  warning: (
    <TriangleAlertIcon
      data-slot="toast-icon"
      className="size-4 shrink-0 text-warning"
    />
  ),
  error: (
    <OctagonXIcon
      data-slot="toast-icon"
      className="size-4 shrink-0 text-destructive"
    />
  ),
  loading: (
    <Loader2Icon
      data-slot="toast-icon"
      className="size-4 shrink-0 text-muted-foreground animate-spin motion-reduce:animate-none"
    />
  ),
};

// ── ToastItem (renders a single toast) ──────────────────────────────────────

function ToastItem({ toast }: { toast: ToastObject<object> }) {
  const icon = toast.type ? toastIcons[toast.type] : undefined;

  return (
    <ToastPrimitive.Root
      data-slot="toast"
      toast={toast}
      className={cn(
        "bg-overlay text-overlay-foreground shadow-overlay flex items-center gap-3 rounded-lg border p-4 text-sm",
        "transition-[opacity,transform] duration-250 ease-out-fluid",
        "data-ending-style:opacity-0 data-ending-style:translate-y-2",
        "data-starting-style:opacity-0 data-starting-style:translate-y-2",
        "data-[swipe-direction]:translate-x-[var(--toast-swipe-movement-x)] data-[swipe-direction]:translate-y-[var(--toast-swipe-movement-y)]",
        "motion-reduce:animate-none motion-reduce:transition-none",
      )}
    >
      {icon}
      <div data-slot="toast-content" className="flex-1 min-w-0">
        {toast.title && (
          <ToastPrimitive.Title data-slot="toast-title" className="font-medium">
            {toast.title}
          </ToastPrimitive.Title>
        )}
        {toast.description && (
          <ToastPrimitive.Description
            data-slot="toast-description"
            className="text-muted-foreground text-sm"
          >
            {toast.description}
          </ToastPrimitive.Description>
        )}
      </div>
      <ToastPrimitive.Action
        data-slot="toast-action"
        className="shrink-0 rounded-md border bg-surface px-2.5 py-1 text-xs font-medium transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth hover-only:hover:bg-surface-secondary motion-reduce:transition-none"
      />
      <ToastPrimitive.Close
        data-slot="toast-close"
        className="shrink-0 rounded-md p-0.5 text-muted-foreground transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth hover-only:hover:text-foreground motion-reduce:transition-none"
        aria-label="Dismiss"
      >
        ×
      </ToastPrimitive.Close>
    </ToastPrimitive.Root>
  );
}

// ── Toaster (viewport + renders toast list) ─────────────────────────────────

function Toaster() {
  const { toasts } = ToastPrimitive.useToastManager();

  return (
    <ToastPrimitive.Viewport
      data-slot="toaster"
      className="fixed bottom-4 right-4 z-[100] flex w-[356px] max-w-[calc(100vw-2rem)] flex-col gap-2"
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} />
      ))}
    </ToastPrimitive.Viewport>
  );
}

// ── ToastProvider (wraps app) ───────────────────────────────────────────────

function ToastProvider({ children }: { children: React.ReactNode }) {
  return (
    <ToastPrimitive.Provider toastManager={toastManager}>
      {children}
      <Toaster />
    </ToastPrimitive.Provider>
  );
}

// ── Imperative API ──────────────────────────────────────────────────────────

interface ToastOptions {
  description?: React.ReactNode;
  action?: { label: string; onClick: () => void };
  duration?: number;
}

function addToast(title: string, type?: string, opts?: ToastOptions) {
  const options: ToastManagerAddOptions<object> = {
    title,
    ...(type && { type }),
    ...(opts?.description && { description: opts.description }),
    ...(opts?.duration !== undefined && { timeout: opts.duration }),
    ...(opts?.action && {
      actionProps: {
        children: opts.action.label,
        onClick: opts.action.onClick,
      },
    }),
  };
  return toastManager.add(options);
}

function toast(title: string, opts?: ToastOptions) {
  return addToast(title, undefined, opts);
}

toast.success = (title: string, opts?: ToastOptions) =>
  addToast(title, "success", opts);

toast.error = (title: string, opts?: ToastOptions) =>
  addToast(title, "error", opts);

toast.warning = (title: string, opts?: ToastOptions) =>
  addToast(title, "warning", opts);

toast.info = (title: string, opts?: ToastOptions) =>
  addToast(title, "info", opts);

toast.promise = <T,>(
  promise: Promise<T>,
  opts: ToastManagerPromiseOptions<T, object>,
) => toastManager.promise(promise, opts);

// ── Exports ─────────────────────────────────────────────────────────────────

export { ToastProvider, Toaster, toast };

export type ToastProviderProps = React.ComponentProps<typeof ToastProvider>;
export type { ToastOptions };
