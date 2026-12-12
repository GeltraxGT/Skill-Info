"use client";

import { Moon, Sun } from "lucide-react";
import {
  Switch,
  SwitchTrack,
  SwitchThumb,
  SwitchIcon,
} from "@/registry/ui/switch";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip";

interface ModeToggleProps {
  mode: "light" | "dark";
  onChange: (mode: "light" | "dark") => void;
}

export function ModeToggle({ mode, onChange }: ModeToggleProps) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Switch
            size="sm"
            checked={mode === "dark"}
            onCheckedChange={(checked) => onChange(checked ? "dark" : "light")}
          />
        }
      >
        <Sun className="size-3.5 text-muted-foreground group-data-checked:text-muted-foreground/50 transition-colors duration-150" />
        <SwitchTrack>
          <SwitchThumb>
            <SwitchIcon>
              {mode === "dark" ? (
                <Moon className="text-primary" />
              ) : (
                <Sun className="text-primary" />
              )}
            </SwitchIcon>
          </SwitchThumb>
        </SwitchTrack>
        <Moon className="size-3.5 text-muted-foreground/50 group-data-checked:text-muted-foreground transition-colors duration-150" />
      </TooltipTrigger>
      <TooltipContent side="bottom">
        {mode === "light" ? "Dark mode" : "Light mode"}
        <kbd className="ml-1.5 text-[10px] opacity-60">M</kbd>
      </TooltipContent>
    </Tooltip>
  );
}
