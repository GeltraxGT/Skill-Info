/**
 * React TUI Browse Screen — the hero feature of Prototyper UI Terminal.
 *
 * Split-pane layout:
 * - Left panel (35%): search input + scrollable component list grouped by category
 * - Right panel (65%): bordered detail card with tabbed content (overview/props/code)
 *
 * Keyboard: Up/Down/j/k navigate, i install, d docs, Tab switch detail tab, Esc back
 * Mouse: click to select in list, click tabs in detail panel
 */

import { useTerminalDimensions, useKeyboard } from "@opentui/react";
import { useState, useEffect, useMemo } from "react";
import { execFileSync } from "node:child_process";

import { useTheme } from "../context/theme.js";
import { useRoute } from "../context/route.js";
import { useRegistry, type RegistryComponent } from "../context/registry.js";
import { useCommand } from "../context/command.js";
import { useExit } from "../context/exit.js";
import { useToast } from "../ui/toast.js";
import { useDialog } from "../context/dialog.js";
import { openExternal } from "../../open-external.js";
import {
  groupByCategory,
  filterComponents,
  computeDepsForComponent,
  pascalCase,
  nextTab,
  DETAIL_TABS,
  type ComponentInfo,
  type DetailTab,
} from "../helpers.js";

// Re-export pure helpers for convenience / backward compat
export {
  pascalCase,
  nextTab,
  DETAIL_TABS,
  type DetailTab,
} from "../helpers.js";

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function OverviewTab({
  comp,
  componentMap,
}: {
  comp: ComponentInfo;
  componentMap: Map<string, ComponentInfo>;
}) {
  const { colors } = useTheme();

  const deps = computeDepsForComponent(comp.name, componentMap);

  return (
    <box flexDirection="column" gap={1}>
      {/* Variants */}
      {comp.variants && Object.keys(comp.variants).length > 0 && (
        <box flexDirection="column">
          <text content="Variants" fg={colors.text} attributes={1} />
          {Object.entries(comp.variants).map(([name, values]) => (
            <box key={name} paddingLeft={2}>
              <text
                content={`${name}: ${values.join(" | ")}`}
                fg={colors.textMuted}
              />
            </box>
          ))}
        </box>
      )}

      {/* Events */}
      {comp.events && comp.events.length > 0 && (
        <box flexDirection="column">
          <text content="Events" fg={colors.text} attributes={1} />
          <box paddingLeft={2}>
            <text content={comp.events.join(", ")} fg={colors.textMuted} />
          </box>
        </box>
      )}

      {/* Dependencies */}
      {deps.length > 0 && (
        <box flexDirection="column">
          <text content="Dependencies" fg={colors.text} attributes={1} />
          <box paddingLeft={2}>
            <text content={deps.join(", ")} fg={colors.textMuted} />
          </box>
        </box>
      )}

      {/* Import path */}
      {comp.importPath && (
        <box flexDirection="column">
          <text content="Import" fg={colors.text} attributes={1} />
          <box paddingLeft={2}>
            <text content={comp.importPath} fg={colors.syntaxString} />
          </box>
        </box>
      )}

      {/* Category */}
      {comp.category && (
        <box flexDirection="column">
          <text content="Category" fg={colors.text} attributes={1} />
          <box paddingLeft={2}>
            <text content={comp.category} fg={colors.textMuted} />
          </box>
        </box>
      )}
    </box>
  );
}

function PropsTab({ comp }: { comp: ComponentInfo }) {
  const { colors } = useTheme();

  if (!comp.props || comp.props.length === 0) {
    return (
      <text content="No props information available" fg={colors.textDim} />
    );
  }

  return (
    <box flexDirection="column">
      {/* Header */}
      <box flexDirection="row" gap={2} paddingBottom={1}>
        <box width={20}>
          <text content="Name" fg={colors.text} attributes={1} />
        </box>
        <box width={20}>
          <text content="Type" fg={colors.text} attributes={1} />
        </box>
        <box width={10}>
          <text content="Optional" fg={colors.text} attributes={1} />
        </box>
      </box>
      {/* Rows */}
      {comp.props.map((prop) => (
        <box key={prop.name} flexDirection="row" gap={2}>
          <box width={20}>
            <text content={prop.name} fg={colors.syntaxVariable} />
          </box>
          <box width={20}>
            <text content={prop.type} fg={colors.syntaxType} />
          </box>
          <box width={10}>
            <text
              content={prop.optional ? "?" : "\u2022"}
              fg={prop.optional ? colors.textDim : colors.warning}
            />
          </box>
        </box>
      ))}
    </box>
  );
}

// Fetch from our registry: local file → localhost → production
const REGISTRY_SOURCES = ["http://localhost:3333", "https://prototyper-ui.com"];

async function fetchFromRegistry(path: string): Promise<string | null> {
  // Try env override
  const envUrl = process.env["PROTOTYPER_UI_BASE_URL"];
  if (envUrl) {
    try {
      const res = await fetch(`${envUrl}${path}`, {
        signal: AbortSignal.timeout(3000),
      });
      if (res.ok) return res.text();
    } catch {}
  }
  // Try local file (monorepo)
  try {
    const fs = require("node:fs");
    const nodePath = require("node:path");
    let dir = process.cwd();
    for (let i = 0; i < 5; i++) {
      const candidate = nodePath.join(dir, `apps/docs/public${path}`);
      if (fs.existsSync(candidate)) return fs.readFileSync(candidate, "utf-8");
      const parent = nodePath.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  } catch {}
  // Try URLs
  for (const base of REGISTRY_SOURCES) {
    try {
      const res = await fetch(`${base}${path}`, {
        signal: AbortSignal.timeout(3000),
      });
      if (res.ok) return res.text();
    } catch {}
  }
  return null;
}

function CodeTab({ comp }: { comp: ComponentInfo }) {
  const { colors } = useTheme();
  const [source, setSource] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchFromRegistry(`/r/${comp.name}.json`).then((text) => {
      if (text) {
        try {
          const json = JSON.parse(text);
          // Registry JSON has files[0].content with the actual source
          const content = json.files?.[0]?.content || "Source not available";
          setSource(content);
        } catch {
          setSource("Failed to parse registry JSON");
        }
      } else {
        setSource("Source not available — start dev server with `pnpm dev`");
      }
      setLoading(false);
    });
  }, [comp.name]);

  if (loading) return <text content="Loading source..." fg={colors.textDim} />;

  return (
    <box flexDirection="column">
      <scrollbox flexGrow={1}>
        <text content={source || "No source"} fg={colors.syntaxKeyword} />
      </scrollbox>
    </box>
  );
}

function DocsTab({ comp }: { comp: ComponentInfo }) {
  const { colors } = useTheme();
  const [docs, setDocs] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Try LLM endpoint for rich docs, fall back to description
    fetchFromRegistry(`/llms/${comp.name}`).then((text) => {
      setDocs(text || comp.description || "No documentation available");
      setLoading(false);
    });
  }, [comp.name]);

  if (loading) return <text content="Loading docs..." fg={colors.textDim} />;

  return (
    <box flexDirection="column">
      <scrollbox flexGrow={1}>
        <text content={docs || "No docs"} fg={colors.textMuted} />
      </scrollbox>
    </box>
  );
}

// ---------------------------------------------------------------------------
// BrowseScreen
// ---------------------------------------------------------------------------

export function BrowseScreen() {
  const { colors } = useTheme();
  const { width, height } = useTerminalDimensions();
  const { route, standalone } = useRoute();
  const { components, loading } = useRegistry();
  const { navigate } = useRoute();
  const { register } = useCommand();
  const { exit } = useExit();
  const { show: showToast } = useToast();
  const { hasDialog } = useDialog();

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [detailTab, setDetailTab] = useState<DetailTab>("overview");
  const [inputMode, setInputMode] = useState<"keyboard" | "mouse">("keyboard");

  // Convert RegistryComponent to ComponentInfo
  const compInfos: ComponentInfo[] = useMemo(
    () =>
      components.map((c) => ({
        name: c.name,
        description: c.description,
        category: c.category,
        installed: c.installed,
        variants: c.variants,
        props: c.props,
        events: c.events,
        registryDependencies: c.dependencies,
        importPath: c.importPath,
      })),
    [components],
  );

  // Filter components
  const filtered = useMemo(
    () => filterComponents(compInfos, searchQuery),
    [compInfos, searchQuery],
  );

  // Group by category
  const grouped = useMemo(() => {
    const groups = groupByCategory(filtered);
    return Array.from(groups.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  // Flatten for indexing
  const flatList = useMemo(
    () => grouped.flatMap(([, items]) => items),
    [grouped],
  );

  // Clamp selected index
  useEffect(() => {
    if (selectedIndex >= flatList.length && flatList.length > 0) {
      setSelectedIndex(flatList.length - 1);
    }
  }, [flatList.length, selectedIndex]);

  useEffect(() => {
    if (route.type !== "browse" || !route.selected) return;
    const nextIndex = flatList.findIndex(
      (component) => component.name === route.selected,
    );
    if (nextIndex >= 0) {
      setSelectedIndex(nextIndex);
    }
  }, [flatList, route]);

  const selected = flatList[selectedIndex] as ComponentInfo | undefined;

  // Build component map for dependency resolution
  const componentMap = useMemo(() => {
    const map = new Map<string, ComponentInfo>();
    for (const c of compInfos) {
      map.set(c.name, c);
    }
    return map;
  }, [compInfos]);

  // Register commands
  useEffect(() => {
    return register([
      {
        title: "Back to home",
        value: "browse.back",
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

  // Keyboard navigation
  useKeyboard((evt: any) => {
    if (hasDialog) return;

    if (evt.name === "up" || evt.name === "k") {
      setInputMode("keyboard");
      setSelectedIndex((i) => Math.max(0, i - 1));
    }
    if (evt.name === "down" || evt.name === "j") {
      setInputMode("keyboard");
      setSelectedIndex((i) => Math.min(flatList.length - 1, i + 1));
      return;
    }
    if (evt.name === "tab") {
      setDetailTab((t) => nextTab(t));
      return;
    }
    if ((evt.name === "i" || evt.name === "return") && selected) {
      // Exit TUI, run the real add command, then user can relaunch
      exit();
      setTimeout(() => {
        try {
          const binPath = process.argv[1];
          const runtime = process.argv[0];
          execFileSync(runtime, [binPath, "add", selected.name], {
            stdio: "inherit",
          });
        } catch {
          // add command handles its own errors
        }
      }, 100);
      return;
    }
    if (evt.name === "d" && selected) {
      const url = `https://prototyper-ui.com/docs/components/${selected.name}`;
      if (openExternal(url)) {
        showToast({
          message: `Opened docs for ${selected.name}`,
          variant: "success",
        });
      } else {
        showToast({ message: `Docs: ${url}`, variant: "info" });
      }
      return;
    }

    if (evt.name === "backspace") {
      setSearchQuery((current) => current.slice(0, -1));
      return;
    }

    if (evt.sequence && evt.sequence.length === 1 && !evt.ctrl && !evt.alt) {
      if (!/[\u0000-\u001f\u007f]/.test(evt.sequence)) {
        setSearchQuery((current) => `${current}${evt.sequence}`);
      }
    }
  });

  const listWidth = Math.max(30, Math.floor(width * 0.35));

  if (loading) {
    return (
      <box flexGrow={1} alignItems="center" justifyContent="center">
        <text content="Loading component catalog..." fg={colors.textMuted} />
      </box>
    );
  }

  return (
    <box flexDirection="row" flexGrow={1}>
      {/* LEFT: Component list */}
      <box
        width={listWidth}
        flexDirection="column"
        paddingLeft={1}
        paddingRight={1}
      >
        {/* Search */}
        <box flexShrink={0} paddingBottom={1}>
          <box flexDirection="row">
            <text content="/ " fg={colors.textDim} />
            <text
              content={searchQuery || "Search components..."}
              fg={searchQuery ? colors.text : colors.textDim}
            />
          </box>
        </box>

        {/* Scrollable list */}
        <scrollbox flexGrow={1}>
          {grouped.map(([category, items]) => (
            <box key={category} flexDirection="column">
              {/* Category header */}
              <box paddingLeft={1} paddingTop={1}>
                <text content={category.toUpperCase()} fg={colors.textDim} />
              </box>
              {/* Items */}
              {items.map((comp) => {
                const idx = flatList.indexOf(comp);
                const isSelected = idx === selectedIndex;
                return (
                  <box
                    key={comp.name}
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
                    onMouseUp={() => {
                      setSelectedIndex(idx);
                    }}
                  >
                    <text
                      content={comp.installed ? "\u2713" : "\u25CB"}
                      fg={comp.installed ? colors.success : colors.textDim}
                    />
                    <text
                      content={comp.name}
                      fg={isSelected ? colors.text : colors.textMuted}
                    />
                  </box>
                );
              })}
            </box>
          ))}
        </scrollbox>

        {/* Count */}
        <box flexShrink={0} paddingTop={1} paddingLeft={1}>
          <text content={`${filtered.length} components`} fg={colors.textDim} />
        </box>
      </box>

      {/* RIGHT: Detail panel */}
      <box
        flexGrow={1}
        flexDirection="column"
        border
        borderStyle="rounded"
        borderColor={colors.borderSubtle}
        padding={1}
      >
        {selected ? (
          <>
            {/* Component name + status */}
            <box flexShrink={0} flexDirection="row" gap={2}>
              <text
                content={pascalCase(selected.name)}
                fg={colors.text}
                attributes={1}
              />
              <text
                content={selected.installed ? "Installed" : "Not installed"}
                fg={selected.installed ? colors.success : colors.textDim}
              />
            </box>

            {/* Description */}
            {selected.description && (
              <box flexShrink={0} paddingTop={1}>
                <text content={selected.description} fg={colors.textMuted} />
              </box>
            )}

            {/* Tabs */}
            <box flexShrink={0} flexDirection="row" gap={2} paddingTop={1}>
              {DETAIL_TABS.map((tab) => (
                <box
                  key={tab}
                  onMouseOver={() => setInputMode("mouse")}
                  onMouseUp={() => setDetailTab(tab)}
                >
                  <text
                    content={
                      detailTab === tab
                        ? `[${tab.charAt(0).toUpperCase() + tab.slice(1)}]`
                        : ` ${tab.charAt(0).toUpperCase() + tab.slice(1)} `
                    }
                    fg={detailTab === tab ? colors.primary : colors.textDim}
                  />
                </box>
              ))}
            </box>

            {/* Tab content */}
            <scrollbox flexGrow={1} paddingTop={1}>
              {detailTab === "overview" && (
                <OverviewTab comp={selected} componentMap={componentMap} />
              )}
              {detailTab === "props" && <PropsTab comp={selected} />}
              {detailTab === "code" && <CodeTab comp={selected} />}
              {detailTab === "docs" && <DocsTab comp={selected} />}
            </scrollbox>

            {/* Actions footer */}
            <box flexShrink={0} paddingTop={1} flexDirection="row" gap={3}>
              <text content="i Install" fg={colors.textDim} />
              <text content="d Docs" fg={colors.textDim} />
              <text content="Tab Switch" fg={colors.textDim} />
              <text content="Esc Back" fg={colors.textDim} />
            </box>
          </>
        ) : (
          <text
            content={
              filtered.length === 0
                ? "No components found"
                : "Select a component"
            }
            fg={colors.textMuted}
          />
        )}
      </box>
    </box>
  );
}
