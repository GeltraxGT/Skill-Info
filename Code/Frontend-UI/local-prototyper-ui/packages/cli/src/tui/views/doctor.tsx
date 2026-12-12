/**
 * React TUI Doctor View — health check dashboard.
 *
 * Full flexbox layout with category panels, each in a bordered box.
 * Summary bar at bottom.
 */

import { useTerminalDimensions } from "@opentui/react";
import { useState, useEffect, useMemo } from "react";

import { runAllChecks, type Check } from "../../doctor.js";
import {
  categorizeChecks,
  computeSummary,
  type HealthCheck,
} from "../helpers.js";

// Re-export helpers for tests
export { categorizeChecks, computeSummary } from "../helpers.js";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const STATUS_ICON: Record<string, string> = {
  pass: "\u2713",
  warn: "\u26A0",
  fail: "\u2717",
  info: "\u2139",
};

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function CategoryPanel({
  category,
  checks,
}: {
  category: string;
  checks: HealthCheck[];
}) {
  return (
    <box flexDirection="column" border borderStyle="rounded" padding={1}>
      <text content={category} />
      <box flexDirection="column">
        {checks.map((check) => (
          <box key={check.name} flexDirection="row" gap={1} paddingLeft={1}>
            <text
              content={`${STATUS_ICON[check.status] ?? "?"} ${check.message}`}
            />
          </box>
        ))}
      </box>
    </box>
  );
}

function SummaryBar({ checks }: { checks: HealthCheck[] }) {
  const { total, passed, warnings, failures } = computeSummary(checks);
  const parts: string[] = [];
  if (failures > 0) parts.push(`${failures} failed`);
  if (warnings > 0)
    parts.push(`${warnings} warning${warnings === 1 ? "" : "s"}`);
  parts.push(`${passed} passed`);

  return (
    <box flexShrink={0} paddingLeft={2} paddingTop={1}>
      <text content={`${parts.join("  |  ")}  (${passed}/${total})`} />
    </box>
  );
}

// ---------------------------------------------------------------------------
// Main view
// ---------------------------------------------------------------------------

export function DoctorView() {
  const [checks, setChecks] = useState<HealthCheck[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const results = runAllChecks(process.cwd());
    // Cast Check[] to HealthCheck[] — same shape
    setChecks(results as unknown as HealthCheck[]);
    setLoading(false);
  }, []);

  const categorized = useMemo(() => categorizeChecks(checks), [checks]);

  if (loading) {
    return (
      <box flexGrow={1} padding={2}>
        <text content="Running health checks..." />
      </box>
    );
  }

  return (
    <box flexDirection="column" flexGrow={1}>
      <scrollbox flexGrow={1}>
        <box flexDirection="column" gap={1} padding={1}>
          {[...categorized.entries()].map(([category, catChecks]) => (
            <CategoryPanel
              key={category}
              category={category}
              checks={catChecks}
            />
          ))}
        </box>
      </scrollbox>

      <SummaryBar checks={checks} />
    </box>
  );
}
