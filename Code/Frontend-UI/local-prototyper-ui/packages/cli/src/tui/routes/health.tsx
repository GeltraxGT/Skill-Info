/**
 * React TUI Health Dashboard — runs doctor checks and displays results.
 *
 * Layout (flexbox column):
 * - Title bar: "Health Check" + status summary
 * - 5 category sections, each in a bordered box
 * - Each check: colored status icon + name + message
 * - Failed checks show fix suggestion below
 * - Summary bar at bottom: [N pass] [N warn] [N fail]
 * - Keyboard: f fix all fixable, r re-run checks, Esc back
 */

import { useState, useEffect, useCallback } from "react";
import { useKeyboard } from "@opentui/react";

import { useTheme } from "../context/theme.js";
import { useRoute } from "../context/route.js";
import { useCommand } from "../context/command.js";
import { useDialog } from "../context/dialog.js";
import { useExit } from "../context/exit.js";
import { runAllChecksAsync, type Check } from "../../doctor.js";
import {
  categorizeChecks,
  computeSummary,
  getCheckIcon,
  getStatusColor,
  CATEGORIES,
} from "./health-data.js";

// Re-export pure helpers for convenience
export {
  categorizeChecks,
  computeSummary,
  getCheckIcon,
  getStatusColor,
  CATEGORIES,
} from "./health-data.js";

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function CheckRow({ check, onFix }: { check: Check; onFix?: () => void }) {
  const { colors } = useTheme();
  const [fixHovered, setFixHovered] = useState(false);
  const icon = getCheckIcon(check.status);
  const iconColor = getStatusColor(check.status, colors);

  return (
    <box flexDirection="column">
      <box flexDirection="row" gap={1}>
        <text content={icon} fg={iconColor} />
        <text content={check.name} fg={colors.text} />
        <text content={check.message} fg={colors.textMuted} />
      </box>
      {(check.status === "fail" || check.status === "warn") && check.fix && (
        <box paddingLeft={3} flexDirection="row" gap={1}>
          <text content={`Fix: ${check.fix}`} fg={colors.textDim} />
          {check.fixable && check.fixFn && onFix && (
            <box
              onMouseOver={() => setFixHovered(true)}
              onMouseOut={() => setFixHovered(false)}
              onMouseUp={() => onFix()}
              backgroundColor={fixHovered ? colors.borderSubtle : undefined}
            >
              <text
                content="[Fix]"
                fg={fixHovered ? colors.primary : colors.info}
                attributes={fixHovered ? 1 : 0}
              />
            </box>
          )}
        </box>
      )}
    </box>
  );
}

function CategoryPanel({
  category,
  checks,
  onFixCheck,
}: {
  category: string;
  checks: Check[];
  onFixCheck?: (check: Check) => void;
}) {
  const { colors } = useTheme();

  return (
    <box
      flexDirection="column"
      border
      borderStyle="rounded"
      borderColor={colors.borderSubtle}
      paddingLeft={1}
      paddingRight={1}
    >
      <box flexShrink={0} paddingBottom={1}>
        <text content={category} fg={colors.text} attributes={1} />
      </box>
      <box flexDirection="column" gap={0}>
        {checks.map((check) => (
          <CheckRow
            key={check.name}
            check={check}
            onFix={
              check.fixable && check.fixFn && onFixCheck
                ? () => onFixCheck(check)
                : undefined
            }
          />
        ))}
      </box>
    </box>
  );
}

// ---------------------------------------------------------------------------
// HealthScreen
// ---------------------------------------------------------------------------

export function HealthScreen() {
  const { colors } = useTheme();
  const { navigate, standalone } = useRoute();
  const { register } = useCommand();
  const { hasDialog } = useDialog();
  const { exit } = useExit();

  const [checks, setChecks] = useState<Check[]>([]);
  const [loading, setLoading] = useState(true);
  const [fixAllHovered, setFixAllHovered] = useState(false);
  const [rerunHovered, setRerunHovered] = useState(false);

  const runChecks = useCallback(async () => {
    setLoading(true);
    try {
      const result = await runAllChecksAsync(process.cwd());
      setChecks(result);
    } catch {
      setChecks([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const fixSingleCheck = useCallback(
    (check: Check) => {
      if (!check.fixable || !check.fixFn || check.status === "pass") return;
      const cwd = process.cwd();
      try {
        check.fixFn(cwd);
        runChecks();
      } catch {
        // Fix failed — leave as-is
      }
    },
    [runChecks],
  );

  const fixAllChecks = useCallback(() => {
    const cwd = process.cwd();
    let changed = false;
    for (const check of checks) {
      if (check.fixable && check.fixFn && check.status !== "pass") {
        try {
          check.fixFn(cwd);
          changed = true;
        } catch {
          // Fix failed — leave as-is
        }
      }
    }
    if (changed) runChecks();
  }, [checks, runChecks]);

  // Run checks on mount
  useEffect(() => {
    void runChecks();
  }, [runChecks]);

  // Register commands
  useEffect(() => {
    return register([
      {
        title: "Back to home",
        value: "health.back",
        keybind: "escape",
        category: "Navigation",
        onSelect: () => {
          if (standalone) {
            exit();
          } else {
            navigate({ type: "home" });
          }
        },
      },
    ]);
  }, [register, navigate, standalone, exit]);

  // Keyboard
  useKeyboard((evt: any) => {
    if (hasDialog) return;

    if (evt.name === "r") {
      void runChecks();
    }
    if (evt.name === "f") {
      fixAllChecks();
    }
  });

  const summary = computeSummary(checks);
  const grouped = categorizeChecks(checks);

  // Overall status for the title bar
  const overallStatus =
    summary.fail > 0 ? "fail" : summary.warn > 0 ? "warn" : "pass";
  const overallIcon = getCheckIcon(overallStatus);
  const overallColor = getStatusColor(overallStatus, colors);

  if (loading) {
    return (
      <box flexGrow={1} alignItems="center" justifyContent="center">
        <text content="Running health checks..." fg={colors.textMuted} />
      </box>
    );
  }

  return (
    <box flexDirection="column" flexGrow={1} paddingLeft={1} paddingRight={1}>
      {/* Title bar */}
      <box flexShrink={0} flexDirection="row" gap={2} paddingBottom={1}>
        <text content="Health Check" fg={colors.text} attributes={1} />
        <text content={overallIcon} fg={overallColor} />
        <text
          content={`${summary.pass + summary.warn + summary.fail} checks`}
          fg={colors.textMuted}
        />
      </box>

      {/* Category panels */}
      <scrollbox flexGrow={1}>
        <box flexDirection="column" gap={1}>
          {CATEGORIES.map((cat) => {
            const catChecks = grouped.get(cat);
            if (!catChecks || catChecks.length === 0) return null;
            return (
              <CategoryPanel
                key={cat}
                category={cat}
                checks={catChecks}
                onFixCheck={fixSingleCheck}
              />
            );
          })}
        </box>
      </scrollbox>

      {/* Summary bar */}
      <box flexShrink={0} flexDirection="row" gap={3} paddingTop={1}>
        <text content={`${summary.pass} pass`} fg={colors.success} />
        <text content={`${summary.warn} warn`} fg={colors.warning} />
        <text content={`${summary.fail} fail`} fg={colors.error} />
      </box>

      {/* Actions footer */}
      <box flexShrink={0} flexDirection="row" gap={3} paddingTop={1}>
        <box
          onMouseOver={() => setFixAllHovered(true)}
          onMouseOut={() => setFixAllHovered(false)}
          onMouseUp={() => fixAllChecks()}
          backgroundColor={fixAllHovered ? colors.borderSubtle : undefined}
        >
          <text
            content="f Fix all"
            fg={fixAllHovered ? colors.text : colors.textDim}
          />
        </box>
        <box
          onMouseOver={() => setRerunHovered(true)}
          onMouseOut={() => setRerunHovered(false)}
          onMouseUp={() => runChecks()}
          backgroundColor={rerunHovered ? colors.borderSubtle : undefined}
        >
          <text
            content="r Re-run"
            fg={rerunHovered ? colors.text : colors.textDim}
          />
        </box>
        <text content="Esc Back" fg={colors.textDim} />
      </box>
    </box>
  );
}
