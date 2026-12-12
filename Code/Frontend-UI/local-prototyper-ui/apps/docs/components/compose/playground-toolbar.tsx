"use client";

import { Button } from "@/registry/ui/button";
import {
  Progress,
  ProgressTrack,
  ProgressIndicator,
} from "@/registry/ui/progress";
import {
  Slider,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
} from "@/registry/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/ui/select";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/registry/ui/tooltip";
import {
  RotateCcw,
  Play,
  Square,
  Pause,
  SkipForward,
  Undo2,
  Redo2,
} from "lucide-react";
import type {
  SimulationSpeed,
  SimulationProgress,
} from "@/components/compose/streaming-simulator";
import { examples } from "@/app/compose/playground/examples";

interface PlaygroundToolbarProps {
  selectedExample: number;
  onExampleChange: (value: string) => void;
  onReset: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onOpenCommandPalette: () => void;
  isSimulating: boolean;
  isPaused: boolean;
  simulationSpeed: SimulationSpeed;
  onSimulationSpeedChange: (speed: SimulationSpeed) => void;
  customDelay: number;
  onCustomDelayChange: (delay: number) => void;
  simulationProgress: SimulationProgress | null;
  onSimulate: () => void;
  onPauseResume: () => void;
  onStep: () => void;
  spec: unknown | null;
}

export function PlaygroundToolbar({
  selectedExample,
  onExampleChange,
  onReset,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onOpenCommandPalette,
  isSimulating,
  isPaused,
  simulationSpeed,
  onSimulationSpeedChange,
  customDelay,
  onCustomDelayChange,
  simulationProgress,
  onSimulate,
  onPauseResume,
  onStep,
  spec,
}: PlaygroundToolbarProps) {
  return (
    <div
      data-slot="playground-toolbar"
      className="flex shrink-0 flex-wrap items-center gap-2 bg-surface px-4 py-2.5 md:gap-3"
    >
      <div className="flex items-center gap-2">
        <Select value={String(selectedExample)} onValueChange={onExampleChange}>
          <SelectTrigger size="sm" className="w-auto shadow-field">
            <SelectValue>
              {selectedExample === -1
                ? "Custom Spec"
                : `${examples[selectedExample].name} — ${examples[selectedExample].description}`}
            </SelectValue>
          </SelectTrigger>
          <SelectContent className="shadow-overlay">
            {selectedExample === -1 && (
              <SelectItem value="-1">Custom Spec</SelectItem>
            )}
            {examples.map((ex, i) => (
              <SelectItem key={i} value={String(i)}>
                {ex.name} — {ex.description}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button variant="outline" size="sm" onClick={onReset}>
          <RotateCcw className="size-3.5" />
          <span className="sm:inline max-sm:hidden">Reset</span>
        </Button>

        {/* Undo/redo buttons - hide on very small screens */}
        <div className="flex items-center gap-1 max-sm:hidden">
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onUndo}
                  disabled={!canUndo}
                  aria-label="Undo"
                />
              }
            >
              <Undo2 className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent>Undo (⌘Z)</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onRedo}
                  disabled={!canRedo}
                  aria-label="Redo"
                />
              }
            >
              <Redo2 className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent>Redo (⌘⇧Z)</TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Command palette trigger */}
      <Button
        variant="outline"
        size="sm"
        className="gap-1 max-sm:hidden"
        onClick={onOpenCommandPalette}
        aria-label="Open command palette"
      >
        <kbd className="font-mono text-[10px]">⌘K</kbd>
      </Button>

      <div className="ml-auto flex items-center gap-2">
        {/* Progress indicator during simulation */}
        {isSimulating && simulationProgress && (
          <div className="flex items-center gap-2">
            <span className="text-[11px] tabular-nums text-muted-foreground">
              {simulationProgress.current}/{simulationProgress.total}
            </span>
            <div className="w-24 transition-opacity duration-150 motion-reduce:transition-none">
              <Progress value={simulationProgress.percentage}>
                <ProgressTrack size="sm" className="h-1.5">
                  <ProgressIndicator className="transition-[width] duration-150 ease-out-fluid" />
                </ProgressTrack>
              </Progress>
            </div>
          </div>
        )}

        {/* Speed controls (hidden during simulation) */}
        {!isSimulating && (
          <Select
            value={simulationSpeed}
            onValueChange={(v) => onSimulationSpeedChange(v as SimulationSpeed)}
          >
            <SelectTrigger size="sm" className="w-auto shadow-field">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="shadow-overlay">
              <SelectItem value="slow">Slow (200ms)</SelectItem>
              <SelectItem value="normal">Normal (100ms)</SelectItem>
              <SelectItem value="fast">Fast (30ms)</SelectItem>
              <SelectItem value="custom">Custom</SelectItem>
            </SelectContent>
          </Select>
        )}

        {/* Custom speed slider */}
        {!isSimulating && simulationSpeed === "custom" && (
          <div className="flex items-center gap-2">
            <span className="text-[10px] tabular-nums text-muted-foreground w-10">
              {customDelay}ms
            </span>
            <div className="w-20">
              <Slider
                value={customDelay}
                onValueChange={(v) =>
                  onCustomDelayChange(Array.isArray(v) ? v[0] : v)
                }
                min={10}
                max={500}
                step={10}
              >
                <SliderControl>
                  <SliderTrack>
                    <SliderIndicator />
                  </SliderTrack>
                  <SliderThumb />
                </SliderControl>
              </Slider>
            </div>
          </div>
        )}

        {/* Pause/Resume and Step buttons during simulation */}
        {isSimulating && (
          <>
            <Button
              variant="outline"
              size="sm"
              className="active:scale-95 motion-reduce:active:scale-100"
              onClick={onPauseResume}
            >
              {isPaused ? (
                <Play className="size-3.5" />
              ) : (
                <Pause className="size-3.5" />
              )}
              {isPaused ? "Resume" : "Pause"}
            </Button>
            {isPaused && (
              <Button
                variant="outline"
                size="sm"
                className="active:scale-95 motion-reduce:active:scale-100"
                onClick={onStep}
              >
                <SkipForward className="size-3.5" />
                Step
              </Button>
            )}
          </>
        )}

        {/* Main simulate/stop button */}
        <Button
          variant={isSimulating ? "outline" : "default"}
          size="sm"
          className="active:scale-95 motion-reduce:active:scale-100"
          onClick={onSimulate}
          disabled={!spec}
        >
          {isSimulating ? (
            <>
              <Square className="size-3.5" />
              Stop
            </>
          ) : (
            <>
              <Play className="size-3.5" />
              Simulate
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
