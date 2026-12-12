/**
 * React TUI Compose Playground Screen — spec editor + preview.
 *
 * Split-pane layout:
 * - Left panel (50%): JSON spec textarea with validation status
 * - Right panel (50%): text tree representation of the component hierarchy
 *
 * Keyboard: e export JSX, Enter validate, Esc back
 */

import { useTerminalDimensions, useKeyboard } from "@opentui/react";
import { useState, useEffect, useCallback, useMemo } from "react";
import { execSync } from "node:child_process";

import { useTheme } from "../context/theme.js";
import { useRoute } from "../context/route.js";
import { useCommand } from "../context/command.js";
import { useToast } from "../ui/toast.js";
import { useDialog } from "../context/dialog.js";
import {
  SAMPLE_SPEC,
  validateSpec,
  specToJSX,
  type ValidateResult,
} from "./compose-data.js";

// Re-export data for convenience / testing
export {
  SAMPLE_SPEC,
  validateSpec,
  specToTree,
  specToJSX,
  formatTreeNode,
} from "./compose-data.js";

// ---------------------------------------------------------------------------
// ComposeScreen
// ---------------------------------------------------------------------------

export function ComposeScreen() {
  const { colors } = useTheme();
  const { width } = useTerminalDimensions();
  const { navigate } = useRoute();
  const { register } = useCommand();
  const { show: showToast } = useToast();
  const { hasDialog } = useDialog();

  // Spec text in the editor, pre-populated with sample
  const [specText, setSpecText] = useState(() =>
    JSON.stringify(SAMPLE_SPEC, null, 2),
  );

  // Current validation result
  const [validation, setValidation] = useState<ValidateResult>(() =>
    validateSpec(JSON.stringify(SAMPLE_SPEC)),
  );

  // Re-validate whenever spec text changes
  const handleValidate = useCallback(() => {
    const result = validateSpec(specText);
    setValidation(result);
    return result;
  }, [specText]);

  // Auto-validate on text change
  useEffect(() => {
    handleValidate();
  }, [handleValidate]);

  // Export as JSX to clipboard
  const handleExport = useCallback(() => {
    const result = validateSpec(specText);
    if (!result.valid) {
      showToast({
        message: "Cannot export: spec is invalid",
        variant: "error",
      });
      return;
    }
    const jsx = specToJSX(JSON.parse(specText));
    try {
      execSync("pbcopy", { input: jsx });
      showToast({
        message: `JSX copied to clipboard (${jsx.length} chars)`,
        variant: "success",
      });
    } catch {
      showToast({
        message: `JSX generated (${jsx.length} chars) — clipboard not available`,
        variant: "info",
      });
    }
  }, [specText, showToast]);

  // Register commands
  useEffect(() => {
    return register([
      {
        title: "Back to home",
        value: "compose.back",
        keybind: "escape",
        category: "Navigation",
        onSelect: () => navigate({ type: "home" }),
      },
      {
        title: "Validate spec",
        value: "compose.validate",
        keybind: "return",
        category: "Compose",
        onSelect: handleValidate,
      },
      {
        title: "Export as JSX",
        value: "compose.export",
        keybind: "e",
        category: "Compose",
        onSelect: handleExport,
      },
    ]);
  }, [register, navigate, handleValidate, handleExport]);

  // Keyboard
  useKeyboard((evt: any) => {
    if (hasDialog) return;

    if (evt.name === "e" && !evt.ctrl && !evt.meta) {
      handleExport();
    }
  });

  const leftWidth = Math.max(30, Math.floor(width * 0.5));

  // Split spec text into display lines
  const specLines = useMemo(() => specText.split("\n"), [specText]);

  return (
    <box flexDirection="row" flexGrow={1}>
      {/* LEFT: Spec Editor */}
      <box
        width={leftWidth}
        flexDirection="column"
        border
        borderStyle="rounded"
        borderColor={colors.borderSubtle}
        padding={1}
      >
        {/* Title */}
        <box flexShrink={0}>
          <text content="UI Spec" fg={colors.text} attributes={1} />
        </box>

        <box height={1} />

        {/* Spec content (scrollable) */}
        <scrollbox flexGrow={1}>
          {specLines.map((line, i) => (
            <text key={i} content={line || " "} fg={colors.textMuted} />
          ))}
        </scrollbox>

        {/* Validation status */}
        <box flexShrink={0} paddingTop={1}>
          {validation.valid ? (
            <text content="Valid \u2713" fg={colors.success} />
          ) : (
            <text content={`Error: ${validation.error}`} fg={colors.error} />
          )}
        </box>
      </box>

      {/* RIGHT: Preview */}
      <box
        flexGrow={1}
        flexDirection="column"
        border
        borderStyle="rounded"
        borderColor={colors.borderSubtle}
        padding={1}
      >
        {/* Title */}
        <box flexShrink={0}>
          <text content="Preview" fg={colors.text} attributes={1} />
        </box>

        <box height={1} />

        {/* Tree representation */}
        <scrollbox flexGrow={1}>
          {validation.valid && validation.tree ? (
            validation.tree
              .split("\n")
              .map((line, i) => (
                <text key={i} content={line || " "} fg={colors.textMuted} />
              ))
          ) : (
            <text
              content={validation.error || "No preview available"}
              fg={colors.error}
            />
          )}
        </scrollbox>

        {/* Footer shortcuts */}
        <box flexGrow={1} />
        <box flexShrink={0} paddingTop={1} flexDirection="row" gap={3}>
          <text content="e Export JSX" fg={colors.textDim} />
          <text content="Enter Validate" fg={colors.textDim} />
          <text content="Esc Back" fg={colors.textDim} />
        </box>
      </box>
    </box>
  );
}
