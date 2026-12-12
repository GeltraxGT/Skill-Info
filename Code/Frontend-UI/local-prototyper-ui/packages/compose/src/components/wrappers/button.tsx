"use client";

import { Button } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { getIcon } from "./icon";

interface ButtonProps {
  label: string;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | "primary-soft"
    | "destructive-soft"
    | "success"
    | "warning";
  size?:
    | "default"
    | "xs"
    | "sm"
    | "lg"
    | "icon"
    | "icon-xs"
    | "icon-sm"
    | "icon-lg";
  disabled?: boolean;
  isPending?: boolean;
  /** Lucide icon name in kebab-case, e.g. "arrow-right", "check" */
  icon?: string;
  /** Where to place the icon relative to the label (default "start") */
  iconPosition?: "start" | "end";
}

export function ButtonWrapper({
  props,
  emit,
}: ComponentRenderProps<ButtonProps>) {
  const {
    label,
    variant = "default",
    size = "default",
    disabled = false,
    isPending = false,
    icon,
    iconPosition = "start",
  } = props;

  const IconComponent = icon ? getIcon(icon) : null;
  const iconSize = size === "xs" || size === "icon-xs" ? 14 : 16;

  return (
    <Button
      variant={variant}
      size={size}
      disabled={disabled || isPending}
      isPending={isPending}
      onClick={() => emit("press")}
    >
      {IconComponent && iconPosition === "start" && (
        <IconComponent size={iconSize} className="shrink-0" />
      )}
      {label}
      {IconComponent && iconPosition === "end" && (
        <IconComponent size={iconSize} className="shrink-0" />
      )}
    </Button>
  );
}
