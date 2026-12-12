"use client";

import { useCallback } from "react";
import {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerContent,
  DrawerTitle,
} from "@/registry/ui/drawer";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/ui/tabs";
import { THEME_BUILDER_BOTTOM_SHEET_ID } from "../constants";
import { AccentColorSelector } from "./accent-color-selector";
import { BaseColorSlider } from "./base-color-slider";
import { ThemePresets } from "./theme-presets";
import { RadiusSelector } from "./radius-selector";
import { FontSelector } from "./font-selector";
import type { ThemeState, SetThemeState } from "../hooks/use-theme-state";
import type { ThemeVariableKey } from "../constants";

interface MobileControlsProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  state: ThemeState;
  setState: SetThemeState;
}

export function MobileControls({
  open,
  onOpenChange,
  state,
  setState,
}: MobileControlsProps) {
  const toggleLock = useCallback(
    (key: ThemeVariableKey) => {
      setState((prev) => {
        const current = prev.lockedVariables;
        const next = current.includes(key)
          ? current.filter((k) => k !== key)
          : [...current, key];
        return { lockedVariables: next };
      });
    },
    [setState],
  );

  return (
    <Drawer open={open} onOpenChange={onOpenChange} snapPoints={[0.6, 1]}>
      <DrawerPortal>
        <DrawerOverlay />
        <DrawerContent id={THEME_BUILDER_BOTTOM_SHEET_ID} direction="bottom">
          {/* Drag handle */}
          <div className="mx-auto mt-3 mb-2 h-1 w-10 shrink-0 rounded-full bg-muted" />

          <DrawerTitle className="sr-only">Theme Controls</DrawerTitle>

          <Tabs defaultValue="color">
            <TabsList className="mx-4 mt-1">
              <TabsTrigger value="color">Color</TabsTrigger>
              <TabsTrigger value="shape">Shape</TabsTrigger>
              <TabsTrigger value="presets">Presets</TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-y-auto pb-8">
              <TabsContent value="color" className="px-4 py-4 space-y-6">
                <div className="rounded-xl border bg-surface-secondary p-4">
                  <AccentColorSelector
                    hue={state.hue}
                    chroma={state.chroma}
                    lightness={state.lightness}
                    onHueChange={(hue) => setState({ hue })}
                    onChromaChange={(chroma) => setState({ chroma })}
                    onLightnessChange={(lightness) => setState({ lightness })}
                    lockedVariables={state.lockedVariables}
                    onToggleLock={toggleLock}
                  />
                </div>
                <div className="rounded-xl border bg-surface-secondary p-4">
                  <BaseColorSlider
                    grayChroma={state.grayChroma}
                    hue={state.hue}
                    onChange={(grayChroma) => setState({ grayChroma })}
                    lockedVariables={state.lockedVariables}
                    onToggleLock={toggleLock}
                  />
                </div>
              </TabsContent>

              <TabsContent value="shape" className="px-4 py-4 space-y-6">
                <div className="rounded-xl border bg-surface-secondary p-4">
                  <label className="text-xs font-medium text-muted-foreground block mb-3">
                    Border Radius
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <RadiusSelector
                      label="Radius"
                      value={state.radius}
                      onChange={(radius) => setState({ radius })}
                    />
                  </div>
                </div>
                <div className="rounded-xl border bg-surface-secondary p-4">
                  <label className="text-xs font-medium text-muted-foreground block mb-3">
                    Typography
                  </label>
                  <FontSelector
                    value={state.font}
                    onChange={(font) => setState({ font })}
                  />
                </div>
              </TabsContent>

              <TabsContent value="presets" className="px-4 py-4">
                <ThemePresets state={state} setState={setState} />
              </TabsContent>
            </div>
          </Tabs>
        </DrawerContent>
      </DrawerPortal>
    </Drawer>
  );
}
