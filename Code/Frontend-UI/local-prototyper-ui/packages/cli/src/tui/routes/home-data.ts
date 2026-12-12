// ---------------------------------------------------------------------------
// Pure data and helpers for the home screen — no React / @opentui imports
// so these can be tested in plain Node/vitest without renderer dependencies.
// ---------------------------------------------------------------------------

export interface QuickActionDef {
  key: string;
  label: string;
  description: string;
  routeType: "create" | "browse" | "health" | "theme" | "compose" | "settings";
}

export const QUICK_ACTIONS: QuickActionDef[] = [
  {
    key: "n",
    label: "New project",
    description: "Scaffold a fresh app",
    routeType: "create",
  },
  {
    key: "b",
    label: "Browse components",
    description: "",
    routeType: "browse",
  },
  {
    key: "h",
    label: "Health check",
    description: "18+ diagnostics",
    routeType: "health",
  },
  {
    key: "t",
    label: "Theme builder",
    description: "OKLCH color system",
    routeType: "theme",
  },
  {
    key: "c",
    label: "Compose",
    description: "AI-powered UI",
    routeType: "compose",
  },
  {
    key: "s",
    label: "AI tooling",
    description: "MCP, skills, design app",
    routeType: "settings",
  },
];

/**
 * Build quick actions with a dynamic component count for the browse action.
 */
export function buildQuickActions(componentCount: number): QuickActionDef[] {
  return QUICK_ACTIONS.map((action) => {
    if (action.routeType === "browse" && componentCount > 0) {
      return { ...action, description: `${componentCount} components` };
    }
    return action;
  });
}

/**
 * Build the stats text shown at the bottom of the home screen.
 */
export function buildStatsText(
  loading: boolean,
  componentCount: number,
): string {
  return loading ? "Loading..." : `${componentCount} components available`;
}

/**
 * Build command definitions from QUICK_ACTIONS for the command provider.
 */
export function buildNavCommands(
  navigate: (route: {
    type: "create" | "browse" | "health" | "theme" | "compose" | "settings";
  }) => void,
): Array<{
  title: string;
  value: string;
  keybind: string;
  category: string;
  onSelect: () => void;
}> {
  return QUICK_ACTIONS.map((action) => ({
    title: action.label,
    value: `nav.${action.routeType}`,
    keybind: action.key,
    category: "Navigation",
    onSelect: () => navigate({ type: action.routeType }),
  }));
}
