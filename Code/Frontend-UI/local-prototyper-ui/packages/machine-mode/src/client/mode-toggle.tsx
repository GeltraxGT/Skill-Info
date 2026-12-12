"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { useMachineMode } from "./mode-provider";
import { SegmentedControl, SegmentedControlItem } from "./segmented-control";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const modeToggleVariants = cva("", {
  variants: {
    variant: {
      floating:
        "fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 animate-[fade-in-up_150ms_ease-out-fluid_both] motion-reduce:animate-none",
      inline: "relative z-10",
    },
  },
  defaultVariants: {
    variant: "floating",
  },
});

interface ModeToggleProps extends VariantProps<typeof modeToggleVariants> {
  className?: string;
}

export function ModeToggle({ variant, className }: ModeToggleProps) {
  const { mode, setMode } = useMachineMode();
  const isInline = variant === "inline";

  return (
    <div
      data-slot="mode-toggle"
      className={cn(modeToggleVariants({ variant }), className)}
    >
      <SegmentedControl
        size="sm"
        value={mode}
        onValueChange={(value: string) => setMode(value as "human" | "machine")}
        className={cn(
          "rounded-full border border-white/25 bg-black p-0.5",
          "shadow-[0_0_0_1px_oklch(100%_0_0_/_0.08),0_10px_24px_oklch(0%_0_0_/_0.45)]",
          isInline ? "h-7" : "h-9",
        )}
      >
        <SegmentedControlItem
          value="human"
          className={cn(
            "gap-1.5 rounded-full px-2.5 font-semibold tracking-[0.06em] uppercase",
            "text-[0.65rem] text-white/58 hover-only:hover:text-white/88",
            "data-checked:bg-white data-checked:text-black data-checked:shadow-none",
            "data-checked:hover:text-black",
            isInline ? "h-5 min-w-[4.5rem]" : "h-7 min-w-[7.1rem]",
          )}
        >
          <span className="text-[0.65rem] font-semibold tracking-[0.06em] uppercase">
            Human
          </span>
        </SegmentedControlItem>
        <SegmentedControlItem
          value="machine"
          className={cn(
            "gap-1.5 rounded-full px-2.5 font-semibold tracking-[0.06em] uppercase",
            "text-[0.65rem] text-white/58 hover-only:hover:text-white/88",
            "data-checked:bg-white data-checked:text-black data-checked:shadow-none",
            "data-checked:hover:text-black",
            isInline ? "h-5 min-w-[4.5rem]" : "h-7 min-w-[7.1rem]",
          )}
        >
          <span className="text-[0.65rem] font-semibold tracking-[0.06em] uppercase">
            Machine
          </span>
        </SegmentedControlItem>
      </SegmentedControl>
    </div>
  );
}
