/**
 * React TUI Theme Builder Screen — OKLCH color token editor.
 *
 * Split-pane layout:
 * - Left panel (40%): scrollable token list grouped by category with color swatches
 * - Right panel (60%): OKLCH slider editor with live preview
 *
 * Keyboard: Up/Down navigate tokens, Left/Right adjust slider, Tab switch slider,
 *           e export theme CSS, Esc back
 */

import { useTerminalDimensions, useKeyboard } from "@opentui/react";
import { useState, useEffect, useMemo, useCallback } from "react";
import { execSync } from "node:child_process";

import { useTheme } from "../context/theme.js";
import { useRoute } from "../context/route.js";
import { useCommand } from "../context/command.js";
import { useToast } from "../ui/toast.js";
import { useDialog } from "../context/dialog.js";
import { Slider } from "../ui/slider.js";
import { oklchToHex } from "../util/color.js";
import {
  TOKEN_CATEGORIES,
  getAllTokens,
  getDefaultTokens,
  exportThemeCSS,
  type TokenCategory,
  type OklchValue,
} from "./theme-data.js";

// Re-export data for convenience / testing
export {
  TOKEN_CATEGORIES,
  getAllTokens,
  getDefaultTokens,
  formatSliderBar,
  exportThemeCSS,
} from "./theme-data.js";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type SliderField = "l" | "c" | "h";

const SLIDER_FIELDS: SliderField[] = ["l", "c", "h"];

const SLIDER_CONFIG: Record<
  SliderField,
  { label: string; min: number; max: number; step: number }
> = {
  l: { label: "L", min: 0, max: 100, step: 1 },
  c: { label: "C", min: 0, max: 0.4, step: 0.01 },
  h: { label: "H", min: 0, max: 360, step: 1 },
};

// ---------------------------------------------------------------------------
// ThemeBuilderScreen
// ---------------------------------------------------------------------------

export function ThemeBuilderScreen() {
  const { colors } = useTheme();
  const { width } = useTerminalDimensions();
  const { navigate } = useRoute();
  const { register } = useCommand();
  const { show: showToast } = useToast();
  const { hasDialog } = useDialog();

  const allTokens = useMemo(() => getAllTokens(), []);
  const [tokenValues, setTokenValues] =
    useState<Record<string, OklchValue>>(getDefaultTokens);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeSlider, setActiveSlider] = useState<SliderField>("l");
  const [inputMode, setInputMode] = useState<"keyboard" | "mouse">("keyboard");

  const selectedToken = allTokens[selectedIndex];
  const selectedValue = selectedToken
    ? tokenValues[selectedToken.name]
    : undefined;

  // Compute hex for display
  const selectedHex = useMemo(() => {
    if (!selectedValue) return "#000000";
    return oklchToHex(selectedValue.l / 100, selectedValue.c, selectedValue.h);
  }, [selectedValue]);

  // Register commands
  useEffect(() => {
    return register([
      {
        title: "Back to home",
        value: "theme.back",
        keybind: "escape",
        category: "Navigation",
        onSelect: () => navigate({ type: "home" }),
      },
    ]);
  }, [register, navigate]);

  // Adjust a slider value
  const adjustSlider = useCallback(
    (field: SliderField, delta: number) => {
      if (!selectedToken) return;
      const config = SLIDER_CONFIG[field];
      setTokenValues((prev) => {
        const current = prev[selectedToken.name];
        if (!current) return prev;
        const newValue = Math.max(
          config.min,
          Math.min(config.max, current[field] + delta * config.step),
        );
        return {
          ...prev,
          [selectedToken.name]: { ...current, [field]: newValue },
        };
      });
    },
    [selectedToken],
  );

  // Export theme CSS to clipboard
  const handleExport = useCallback(() => {
    const css = exportThemeCSS(tokenValues);
    try {
      execSync("pbcopy", { input: css });
      showToast({
        message: `Theme CSS copied to clipboard (${css.length} chars)`,
        variant: "success",
      });
    } catch {
      // Fallback for non-macOS: write to file
      try {
        const fs = require("node:fs");
        const outPath = "prototyper-theme.css";
        fs.writeFileSync(outPath, css, "utf-8");
        showToast({
          message: `Theme CSS written to ${outPath}`,
          variant: "success",
        });
      } catch {
        showToast({
          message: `Theme CSS generated (${css.length} chars) — clipboard not available`,
          variant: "info",
        });
      }
    }
  }, [tokenValues, showToast]);

  // Keyboard navigation
  useKeyboard((evt: any) => {
    if (hasDialog) return;

    // Token selection
    if (evt.name === "up" || evt.name === "k") {
      setInputMode("keyboard");
      setSelectedIndex((i) => Math.max(0, i - 1));
    }
    if (evt.name === "down" || evt.name === "j") {
      setInputMode("keyboard");
      setSelectedIndex((i) => Math.min(allTokens.length - 1, i + 1));
    }

    // Slider field switching
    if (evt.name === "tab") {
      setActiveSlider((f) => {
        const idx = SLIDER_FIELDS.indexOf(f);
        return SLIDER_FIELDS[(idx + 1) % SLIDER_FIELDS.length];
      });
    }

    // Slider adjustment
    if (evt.name === "left") {
      adjustSlider(activeSlider, -1);
    }
    if (evt.name === "right") {
      adjustSlider(activeSlider, 1);
    }

    // Fine adjustment with shift
    if (evt.shift && evt.name === "left") {
      adjustSlider(activeSlider, -10);
    }
    if (evt.shift && evt.name === "right") {
      adjustSlider(activeSlider, 10);
    }

    // Export
    if (evt.name === "e") {
      handleExport();
    }
  });

  const listWidth = Math.max(30, Math.floor(width * 0.4));

  // Group tokens for the left panel
  const categories = Object.entries(TOKEN_CATEGORIES) as [
    TokenCategory,
    string[],
  ][];

  return (
    <box flexDirection="row" flexGrow={1}>
      {/* LEFT: Token list */}
      <box
        width={listWidth}
        flexDirection="column"
        paddingLeft={1}
        paddingRight={1}
      >
        <scrollbox flexGrow={1}>
          {categories.map(([category, tokens]) => (
            <box key={category} flexDirection="column">
              {/* Category header */}
              <box paddingLeft={1} paddingTop={1}>
                <text content={category.toUpperCase()} fg={colors.textDim} />
              </box>
              {/* Token items */}
              {tokens.map((tokenName) => {
                const idx = allTokens.findIndex((t) => t.name === tokenName);
                const isSelected = idx === selectedIndex;
                const val = tokenValues[tokenName];
                const hex = val
                  ? oklchToHex(val.l / 100, val.c, val.h)
                  : "#000000";

                return (
                  <box
                    key={tokenName}
                    flexDirection="row"
                    gap={1}
                    paddingLeft={2}
                    backgroundColor={
                      isSelected ? colors.backgroundElement : undefined
                    }
                    onMouseMove={() => setInputMode("mouse")}
                    onMouseDown={() => setSelectedIndex(idx)}
                    onMouseOver={() => {
                      if (inputMode === "mouse") setSelectedIndex(idx);
                    }}
                    onMouseUp={() => setSelectedIndex(idx)}
                  >
                    {/* Color swatch */}
                    <box width={2}>
                      <text content="\u2588\u2588" fg={hex} />
                    </box>
                    {/* Token name */}
                    <text
                      content={tokenName}
                      fg={isSelected ? colors.text : colors.textMuted}
                    />
                    {/* Hex value */}
                    <text content={hex} fg={colors.textDim} />
                  </box>
                );
              })}
            </box>
          ))}
        </scrollbox>

        {/* Count */}
        <box flexShrink={0} paddingTop={1} paddingLeft={1}>
          <text content={`${allTokens.length} tokens`} fg={colors.textDim} />
        </box>
      </box>

      {/* RIGHT: Editor panel */}
      <box
        flexGrow={1}
        flexDirection="column"
        border
        borderStyle="rounded"
        borderColor={colors.borderSubtle}
        padding={1}
      >
        {selectedToken && selectedValue ? (
          <>
            {/* Token name */}
            <box flexShrink={0}>
              <text
                content={selectedToken.name}
                fg={colors.text}
                attributes={1}
              />
            </box>

            {/* Current value */}
            <box flexShrink={0} paddingTop={1} flexDirection="row" gap={2}>
              <text
                content={`oklch(${selectedValue.l}% ${selectedValue.c} ${selectedValue.h})`}
                fg={colors.textMuted}
              />
              <text content={selectedHex} fg={colors.textDim} />
            </box>

            {/* OKLCH Sliders */}
            <box flexShrink={0} flexDirection="column" paddingTop={2} gap={1}>
              <Slider
                label="L"
                min={SLIDER_CONFIG.l.min}
                max={SLIDER_CONFIG.l.max}
                value={selectedValue.l}
                step={SLIDER_CONFIG.l.step}
                onChange={(v) =>
                  setTokenValues((prev) => ({
                    ...prev,
                    [selectedToken.name]: { ...prev[selectedToken.name], l: v },
                  }))
                }
                width={Math.min(30, Math.max(15, Math.floor(width * 0.3)))}
                focused={activeSlider === "l"}
                formatValue={(v) => `${v.toFixed(1)}%`}
              />
              <Slider
                label="C"
                min={SLIDER_CONFIG.c.min}
                max={SLIDER_CONFIG.c.max}
                value={selectedValue.c}
                step={SLIDER_CONFIG.c.step}
                onChange={(v) =>
                  setTokenValues((prev) => ({
                    ...prev,
                    [selectedToken.name]: { ...prev[selectedToken.name], c: v },
                  }))
                }
                width={Math.min(30, Math.max(15, Math.floor(width * 0.3)))}
                focused={activeSlider === "c"}
                formatValue={(v) => v.toFixed(3)}
              />
              <Slider
                label="H"
                min={SLIDER_CONFIG.h.min}
                max={SLIDER_CONFIG.h.max}
                value={selectedValue.h}
                step={SLIDER_CONFIG.h.step}
                onChange={(v) =>
                  setTokenValues((prev) => ({
                    ...prev,
                    [selectedToken.name]: { ...prev[selectedToken.name], h: v },
                  }))
                }
                width={Math.min(30, Math.max(15, Math.floor(width * 0.3)))}
                focused={activeSlider === "h"}
                formatValue={(v) => `${v.toFixed(0)}\u00B0`}
              />
            </box>

            {/* Live preview */}
            <box flexShrink={0} paddingTop={2}>
              <text content="Preview" fg={colors.text} attributes={1} />
            </box>
            <box
              flexShrink={0}
              paddingTop={1}
              width={20}
              height={3}
              backgroundColor={selectedHex}
              alignItems="center"
              justifyContent="center"
            >
              <text
                content={selectedHex}
                fg={selectedValue.l > 50 ? "#000000" : "#ffffff"}
              />
            </box>

            {/* Actions footer */}
            <box flexGrow={1} />
            <box flexShrink={0} paddingTop={1} flexDirection="row" gap={3}>
              <text content={"\u2191\u2193 Select token"} fg={colors.textDim} />
              <text content={"\u2190\u2192 Adjust value"} fg={colors.textDim} />
              <text content="Tab Switch slider" fg={colors.textDim} />
              <text content="e Export" fg={colors.textDim} />
              <text content="Esc Back" fg={colors.textDim} />
            </box>
          </>
        ) : (
          <text content="No token selected" fg={colors.textMuted} />
        )}
      </box>
    </box>
  );
}
