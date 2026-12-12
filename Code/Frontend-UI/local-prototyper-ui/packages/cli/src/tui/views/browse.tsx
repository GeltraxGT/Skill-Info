/**
 * React TUI Browse View — split-pane component catalog.
 *
 * Left: scrollable component list with install markers.
 * Right: detail panel with props, variants, dependencies.
 *
 * Keyboard: Up/Down navigate, i/Enter install, d open docs, / search.
 * Mouse: click to select, scroll to navigate.
 */

import { useTerminalDimensions, useKeyboard } from "@opentui/react";
import { useState, useEffect, useMemo } from "react";

import {
  type ComponentInfo,
  buildDetailText,
  filterComponents,
} from "../helpers.js";
import { BASE_URL } from "../../utils.js";
import { loadConfig } from "../../config.js";

// ---------------------------------------------------------------------------
// Data fetching
// ---------------------------------------------------------------------------

async function fetchComponents(): Promise<ComponentInfo[]> {
  const indexRes = await fetch(`${BASE_URL}/r/index.json`, {
    signal: AbortSignal.timeout(10_000),
  });
  if (!indexRes.ok) return [];
  const index = (await indexRes.json()) as Array<{
    name: string;
    description?: string;
    category?: string;
    registryDependencies?: string[];
  }>;
  return index
    .filter((i) => i.name !== "utils" && i.name !== "index")
    .map((i) => ({
      name: i.name,
      description: i.description,
      category: i.category,
      registryDependencies: i.registryDependencies,
      importPath: `@/components/proto/${i.name}`,
    }));
}

function getInstalledSet(): Set<string> {
  const fs = require("node:fs") as typeof import("node:fs");
  const config = loadConfig(process.cwd());
  if (!config) return new Set();

  const dir = config.protoDir;
  if (!fs.existsSync(dir)) return new Set();

  try {
    return new Set(
      fs
        .readdirSync(dir)
        .filter((f: string) => f.endsWith(".tsx"))
        .map((f: string) => f.replace(/\.tsx$/, "")),
    );
  } catch {
    return new Set();
  }
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function BrowseView() {
  const { width } = useTerminalDimensions();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [components, setComponents] = useState<ComponentInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch on mount
  useEffect(() => {
    fetchComponents().then((fetched) => {
      const installed = getInstalledSet();
      for (const c of fetched) {
        c.installed = installed.has(c.name);
      }
      setComponents(fetched);
      setLoading(false);
    });
  }, []);

  // Filtered list
  const filtered = useMemo(
    () => filterComponents(components, searchQuery),
    [components, searchQuery],
  );

  // Build component map for detail text
  const componentMap = useMemo(() => {
    const map = new Map<string, ComponentInfo>();
    for (const c of components) {
      map.set(c.name, c);
    }
    return map;
  }, [components]);

  // Clamp selected index when filtered list changes
  useEffect(() => {
    if (selectedIndex >= filtered.length) {
      setSelectedIndex(Math.max(0, filtered.length - 1));
    }
  }, [filtered.length, selectedIndex]);

  const selected = filtered[selectedIndex];

  // Keyboard navigation
  useKeyboard((evt) => {
    if (evt.name === "up" || evt.name === "k") {
      setSelectedIndex((i) => Math.max(0, i - 1));
    } else if (evt.name === "down" || evt.name === "j") {
      setSelectedIndex((i) => Math.min(filtered.length - 1, i + 1));
    }
  });

  const listWidth = Math.floor(width * 0.4);

  if (loading) {
    return (
      <box flexGrow={1} padding={2}>
        <text content="Loading component catalog..." />
      </box>
    );
  }

  if (filtered.length === 0) {
    return (
      <box flexGrow={1} padding={2}>
        <text
          content={
            searchQuery
              ? `No components matching "${searchQuery}"`
              : "No components found"
          }
        />
      </box>
    );
  }

  return (
    <box flexDirection="row" flexGrow={1}>
      {/* Left: Component list */}
      <box width={listWidth} flexDirection="column">
        <scrollbox flexGrow={1}>
          {filtered.map((comp, idx) => (
            <box
              key={comp.name}
              backgroundColor={idx === selectedIndex ? "#1e3a5f" : undefined}
              paddingLeft={2}
              onMouseUp={() => setSelectedIndex(idx)}
            >
              <text
                content={`${comp.installed ? "\u2713" : "\u25CB"} ${comp.name}${comp.description ? `  ${comp.description}` : ""}`}
              />
            </box>
          ))}
        </scrollbox>
      </box>

      {/* Right: Detail panel */}
      <box flexGrow={1} border borderStyle="rounded" padding={1}>
        <scrollbox flexGrow={1}>
          {selected ? (
            <box flexDirection="column" gap={1}>
              <text content={buildDetailText(selected, componentMap)} />
            </box>
          ) : (
            <text content="Select a component" />
          )}
        </scrollbox>
      </box>
    </box>
  );
}
