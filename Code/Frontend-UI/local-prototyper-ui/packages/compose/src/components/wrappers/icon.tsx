"use client";

import type { ComponentRenderProps } from "../../react";
import { cn } from "../utils";

// Use globalThis to share icon registry across module boundaries
// (necessary because pre-built compose package and docs site are different module instances)
const ICON_REGISTRY_KEY = "__prototyper_icon_registry__";

/**
 * Set the icon registry. Call this from the host app with all lucide-react icons.
 * Example: setIconRegistry(require("lucide-react"))
 */
export function setIconRegistry(icons: Record<string, unknown>) {
  (globalThis as Record<string, unknown>)[ICON_REGISTRY_KEY] = icons;
}

function getIconRegistry(): Record<string, unknown> {
  return (
    ((globalThis as Record<string, unknown>)[ICON_REGISTRY_KEY] as Record<
      string,
      unknown
    >) || {}
  );
}

interface IconProps {
  /** Lucide icon name in kebab-case: "zap", "check", "arrow-right" */
  name: string;
  /** Icon size in pixels (default 16) */
  size?: number;
  /** Stroke width (default 2) */
  strokeWidth?: number;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Convert a kebab-case icon name to PascalCase for Lucide lookup.
 * "arrow-right" → "ArrowRight", "zap" → "Zap"
 */
function toPascalCase(name: string): string {
  return name
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");
}

/**
 * Resolve a Lucide icon component by kebab-case name.
 * Returns null if the name doesn't match any icon.
 */
export function getIcon(name: string): React.ComponentType<{
  size?: number;
  strokeWidth?: number;
  className?: string;
}> | null {
  const pascal = toPascalCase(name);
  const icons = getIconRegistry();
  // Try PascalCase first, then with "Icon" suffix (lucide-react v0.4x exports both)
  const Icon = icons[pascal] ?? icons[`${pascal}Icon`];
  // In React 19 + Turbopack, components may be objects (lazy/forwardRef) not plain functions
  if (!Icon) return null;
  return Icon as React.ComponentType<{
    size?: number;
    strokeWidth?: number;
    className?: string;
  }>;
}

export function IconWrapper({ props }: ComponentRenderProps<IconProps>) {
  const { name, size = 16, strokeWidth = 2, className } = props;
  const Icon = getIcon(name);
  if (!Icon) return null;

  return (
    <Icon
      data-slot="icon"
      size={size}
      strokeWidth={strokeWidth}
      className={cn("shrink-0", className)}
    />
  );
}
