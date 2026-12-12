"use client";

import * as React from "react";
import { Index } from "@/registry/__registry__";
import { cn } from "@/lib/utils";
import { ComponentErrorBoundary } from "@/components/component-error-boundary";
import { Check, ChevronDown, Copy, Palette } from "lucide-react";
import { themes, grayColors } from "@/registry/themes";
import { useTheme } from "next-themes";
import { Button } from "@/registry/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/registry/ui/select";

const STORAGE_KEY = "prototyper-theme-preview";

/**
 * Converts a theme's token map (e.g. { primary: "0.55 0.25 265", ... })
 * into a React CSSProperties object with CSS custom property keys.
 *
 * Sets both the raw token (--primary) AND the resolved Tailwind theme
 * variable (--color-primary) so that child elements using Tailwind
 * utilities like `bg-primary` pick up the override immediately.
 */
function themeToStyle(
  colorTokens: Readonly<Record<string, string>>,
): React.CSSProperties {
  const style: Record<string, string> = {};
  for (const [key, value] of Object.entries(colorTokens)) {
    style[`--${key}`] = value;
    style[`--color-${key}`] = `oklch(${value})`;
  }
  return style as React.CSSProperties;
}

interface ComponentPreviewClientProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  align?: "center" | "start" | "end";
  highlightedSource?: React.ReactNode;
  rawSource?: string;
}

export function ComponentPreviewClient({
  name,
  className,
  align = "center",
  highlightedSource,
  rawSource,
  ...props
}: ComponentPreviewClientProps) {
  const [sourceOpen, setSourceOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const { resolvedTheme } = useTheme();
  const [selectedTheme, setSelectedTheme] = React.useState<string>("default");

  // Hydrate from localStorage on mount
  React.useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSelectedTheme(stored);
      }
    } catch {
      // localStorage unavailable
    }
  }, []);

  // Persist selection to localStorage
  const handleThemeChange = React.useCallback((value: string) => {
    setSelectedTheme(value);
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // localStorage unavailable
    }
  }, []);

  // Compute the scoped style object for the preview container
  const previewStyle = React.useMemo<React.CSSProperties>(() => {
    if (selectedTheme === "default") return {};
    const mode = resolvedTheme === "dark" ? "dark" : "light";

    // Check if it's a color theme (accent colors)
    const colorTheme = themes.find((t) => t.name === selectedTheme);
    if (colorTheme) {
      return themeToStyle(colorTheme.cssVars[mode]);
    }

    // Check if it's a gray theme (background/surface colors)
    const grayTheme = grayColors.find((g) => g.name === selectedTheme);
    if (grayTheme) {
      return themeToStyle(grayTheme.cssVars[mode]);
    }

    return {};
  }, [selectedTheme, resolvedTheme]);

  const Preview = React.useMemo(() => {
    const entry = Index[name];

    if (!entry) {
      return (
        <p className="text-sm text-muted-foreground">
          Component{" "}
          <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">
            {name}
          </code>{" "}
          not found in registry.
        </p>
      );
    }

    const Component = entry.component;
    return <Component />;
  }, [name]);

  const handleCopy = React.useCallback(async () => {
    if (!rawSource) return;
    try {
      await navigator.clipboard.writeText(rawSource);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Silently fail if clipboard is unavailable
    }
  }, [rawSource]);

  return (
    <div
      className={cn(
        "group relative my-4 flex flex-col rounded-lg border",
        className,
      )}
      {...props}
    >
      {/* Live Preview */}
      <div className="relative bg-background rounded-t-lg" style={previewStyle}>
        {/* Theme selector */}
        <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5">
          {selectedTheme !== "default" && (
            <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
              {themes.find((t) => t.name === selectedTheme)?.label ??
                grayColors.find((g) => g.name === selectedTheme)?.label ??
                selectedTheme}
            </span>
          )}
          <Select value={selectedTheme} onValueChange={handleThemeChange}>
            <SelectTrigger
              size="sm"
              aria-label="Preview theme"
              className="w-auto gap-1.5"
            >
              <Palette className="size-3 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectGroup>
                <SelectItem value="default">Default</SelectItem>
              </SelectGroup>
              <SelectGroup>
                <SelectLabel>Colors</SelectLabel>
                {themes.map((t) => (
                  <SelectItem key={t.name} value={t.name}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectGroup>
              <SelectGroup>
                <SelectLabel>Grays</SelectLabel>
                {grayColors.map((g) => (
                  <SelectItem key={g.name} value={g.name}>
                    {g.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div
          className={cn(
            "preview flex min-h-[200px] w-full justify-center p-10",
            {
              "items-center": align === "center",
              "items-start": align === "start",
              "items-end": align === "end",
            },
          )}
        >
          <ComponentErrorBoundary>
            <React.Suspense
              fallback={
                <div className="flex items-center text-sm text-muted-foreground">
                  Loading...
                </div>
              }
            >
              {Preview}
            </React.Suspense>
          </ComponentErrorBoundary>
        </div>
      </div>

      {/* Source Code Panel */}
      {highlightedSource && (
        <>
          {/* Toggle bar */}
          <div className="flex items-center justify-between border-t px-4 py-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSourceOpen((prev) => !prev)}
            >
              <ChevronDown
                className={cn(
                  "size-3.5 transition-transform duration-150 ease-smooth motion-reduce:transition-none",
                  sourceOpen && "rotate-180",
                )}
              />
              {sourceOpen ? "Hide code" : "View code"}
            </Button>
            {rawSource && (
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={handleCopy}
                aria-label="Copy source code"
              >
                {copied ? (
                  <Check className="size-3.5" />
                ) : (
                  <Copy className="size-3.5" />
                )}
              </Button>
            )}
          </div>

          {/* Collapsible source */}
          {sourceOpen && (
            <div className="border-t [&_figure]:my-0 [&_figure]:rounded-none [&_figure]:rounded-b-lg [&_figure]:border-0 [&_pre]:max-h-[400px]">
              {highlightedSource}
            </div>
          )}
        </>
      )}
    </div>
  );
}
