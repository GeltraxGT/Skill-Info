"use client";

import { Button } from "@/registry/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover";
import { radiusOptions } from "../constants";
import type { RadiusId } from "../constants";

interface RadiusSelectorProps {
  label?: string;
  value: RadiusId;
  onChange: (value: RadiusId) => void;
}

function getRadiusForPreview(cssValue: string): string {
  if (cssValue === "0") return "0px";
  return cssValue;
}

export function RadiusSelector({
  label = "Radius",
  value,
  onChange,
}: RadiusSelectorProps) {
  const current = radiusOptions.find((r) => r.id === value);

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 min-w-[5.5rem] justify-between"
          />
        }
      >
        <span className="text-muted-foreground font-medium text-xs">
          {current?.label ?? "M"}
        </span>
        <span className="text-xs">{current?.description ?? "medium"}</span>
        <svg
          className="size-3 opacity-50"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </PopoverTrigger>
      <PopoverContent
        className="p-2 w-auto"
        align="start"
        side="top"
        sideOffset={8}
      >
        <div className="grid grid-cols-3 gap-1.5">
          {radiusOptions.map((r) => {
            const isActive = value === r.id;
            return (
              <button
                key={r.id}
                onClick={() => onChange(r.id)}
                className={`flex flex-col items-center gap-1 rounded-md px-3 py-2 text-xs transition-colors duration-100 motion-reduce:transition-none ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-accent text-foreground"
                }`}
              >
                <div
                  className={`size-6 border-2 ${isActive ? "border-primary-foreground" : "border-current opacity-40"}`}
                  style={{ borderRadius: getRadiusForPreview(r.cssValue) }}
                />
                <span>{r.label}</span>
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
