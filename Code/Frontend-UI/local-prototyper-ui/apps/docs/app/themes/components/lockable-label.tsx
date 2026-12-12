"use client";

import { Lock, Unlock } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip";
import type { ThemeVariableKey } from "../constants";

interface LockableLabelProps {
  label: string;
  variableKey: ThemeVariableKey;
  lockedVariables: ThemeVariableKey[];
  onToggle: (key: ThemeVariableKey) => void;
  value?: string;
  className?: string;
}

export function LockableLabel({
  label,
  variableKey,
  lockedVariables,
  onToggle,
  value,
  className,
}: LockableLabelProps) {
  const isLocked = lockedVariables.includes(variableKey);

  return (
    <div
      className={`group/lock flex items-center justify-between ${className ?? ""}`}
    >
      <div className="flex items-center gap-1">
        <label className="text-xs text-muted-foreground">{label}</label>
        <Tooltip>
          <TooltipTrigger
            render={
              <button
                type="button"
                onClick={() => onToggle(variableKey)}
                className={`inline-flex items-center justify-center rounded p-0.5 transition-opacity duration-100 motion-reduce:transition-none ${
                  isLocked
                    ? "opacity-100 text-primary"
                    : "opacity-0 group-hover/lock:opacity-50 hover:!opacity-100 text-muted-foreground"
                }`}
              />
            }
          >
            {isLocked ? (
              <Lock className="size-3" />
            ) : (
              <Unlock className="size-3" />
            )}
          </TooltipTrigger>
          <TooltipContent side="top">
            {isLocked ? `Unlock ${label}` : `Lock ${label}`}
          </TooltipContent>
        </Tooltip>
      </div>
      {value !== undefined && (
        <span className="font-mono text-[11px] text-muted-foreground">
          {value}
        </span>
      )}
    </div>
  );
}
