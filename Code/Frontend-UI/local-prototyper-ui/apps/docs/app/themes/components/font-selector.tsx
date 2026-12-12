"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/registry/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover";
import { ChevronDown } from "lucide-react";
import { fonts, fontMap } from "../constants";
import { injectFontLink } from "../utils/font-utils";

interface FontSelectorProps {
  value: string;
  onChange: (fontId: string) => void;
}

export function FontSelector({ value, onChange }: FontSelectorProps) {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const currentFont = fontMap.get(value);

  const loadAllFonts = useCallback(() => {
    if (fontsLoaded) return;
    fonts.forEach((f) => {
      if (f.cdnUrl) injectFontLink(f.id, f.cdnUrl);
    });
    setFontsLoaded(true);
  }, [fontsLoaded]);

  // Preload fonts when popover becomes interactive
  useEffect(() => {
    if (fontsLoaded) return;
    // Preload on idle
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(loadAllFonts);
      return () => window.cancelIdleCallback(id);
    }
  }, [fontsLoaded, loadAllFonts]);

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 w-[7.5rem] justify-between"
          />
        }
        onClick={loadAllFonts}
      >
        <span className="text-muted-foreground font-medium text-xs">Aa</span>
        <span className="text-xs truncate">
          {currentFont?.label ?? "Geist"}
        </span>
        <ChevronDown className="size-3 opacity-50" />
      </PopoverTrigger>
      <PopoverContent
        className="p-1 w-56 max-h-72 overflow-y-auto"
        align="start"
        side="top"
        sideOffset={8}
      >
        {fonts.map((f) => {
          const isActive = value === f.id;
          // Geist is loaded via next/font (registered as a CSS variable, not by name)
          const fontFamily =
            f.id === "geist"
              ? "var(--font-geist-sans)"
              : f.cdnUrl
                ? `"${f.familyName}", sans-serif`
                : f.familyName;
          return (
            <button
              key={f.id}
              onClick={() => onChange(f.id)}
              className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-colors duration-100 motion-reduce:transition-none ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent text-foreground"
              }`}
            >
              <span style={{ fontFamily }}>{f.label}</span>
              <span
                className={`text-lg leading-none ${isActive ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                style={{ fontFamily }}
              >
                Ag
              </span>
            </button>
          );
        })}
      </PopoverContent>
    </Popover>
  );
}
