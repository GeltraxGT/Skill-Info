// =============================================================================
// Component Similarity / Alternatives Map — @prototyperco/compose
// =============================================================================

export interface Alternative {
  /** The alternative component name. */
  component: string;
  /** Why you might use this alternative instead. */
  reason: string;
}

/**
 * Map of component names to their alternatives with context on when to pick each.
 */
const ALTERNATIVES: Record<string, Alternative[]> = {
  Button: [
    {
      component: "SegmentedControl",
      reason: "For mode switching between 2-4 options",
    },
    { component: "Toggle", reason: "For on/off boolean state" },
    {
      component: "ToggleGroup",
      reason: "For selecting from a small set of options",
    },
  ],
  Select: [
    {
      component: "RadioGroup",
      reason: "For < 5 visible options without a dropdown",
    },
    { component: "Combobox", reason: "For searchable/filterable selection" },
    {
      component: "Autocomplete",
      reason: "For free-text input with suggestions",
    },
    {
      component: "SegmentedControl",
      reason: "For 2-4 mutually exclusive options inline",
    },
  ],
  Dialog: [
    { component: "Drawer", reason: "For mobile-friendly slide-in panels" },
    {
      component: "AlertDialog",
      reason: "For destructive confirmations requiring explicit action",
    },
    {
      component: "Popover",
      reason: "For contextual non-modal content near a trigger",
    },
  ],
  Input: [
    { component: "Textarea", reason: "For multi-line text input" },
    {
      component: "NumberField",
      reason: "For numeric input with increment/decrement",
    },
    {
      component: "Combobox",
      reason: "For constrained text input with predefined options",
    },
  ],
  Tabs: [
    {
      component: "Accordion",
      reason: "For showing/hiding multiple sections independently",
    },
    {
      component: "SegmentedControl",
      reason: "For compact inline option switching",
    },
    {
      component: "NavigationMenu",
      reason: "For page-level navigation between views",
    },
  ],
  Card: [
    { component: "Accordion", reason: "For collapsible content sections" },
    { component: "Collapsible", reason: "For a single collapsible panel" },
    { component: "Dialog", reason: "For content that needs focused attention" },
  ],
  Menu: [
    { component: "ContextMenu", reason: "For right-click context menus" },
    {
      component: "Select",
      reason: "For choosing a value from a list (form use)",
    },
    {
      component: "CommandPalette",
      reason: "For searchable command/action lists",
    },
  ],
  Switch: [
    {
      component: "Checkbox",
      reason: "For form submissions or multiple boolean fields",
    },
    { component: "Toggle", reason: "For toolbar/icon toggle buttons" },
  ],
  Progress: [
    { component: "Meter", reason: "For static gauges (disk usage, scores)" },
    { component: "Slider", reason: "For user-adjustable values" },
  ],
  Checkbox: [
    {
      component: "Switch",
      reason: "For immediate on/off toggles (no form submit)",
    },
    {
      component: "CheckboxGroup",
      reason: "For selecting multiple items from a list",
    },
  ],
  RadioGroup: [
    {
      component: "Select",
      reason: "For > 5 options or space-constrained layouts",
    },
    {
      component: "SegmentedControl",
      reason: "For 2-4 options displayed inline",
    },
    { component: "Tabs", reason: "For switching between content views" },
  ],
  Tooltip: [
    {
      component: "Popover",
      reason: "For interactive content with links or buttons",
    },
    { component: "PreviewCard", reason: "For rich content previews on hover" },
  ],
  AlertDialog: [
    {
      component: "Dialog",
      reason: "For non-destructive modals or complex forms",
    },
    { component: "Toast", reason: "For non-blocking notifications" },
  ],
  Textarea: [{ component: "Input", reason: "For single-line text" }],
};

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Get alternatives for a given component name.
 * Returns an empty array if no alternatives are defined.
 */
export function getAlternatives(component: string): Alternative[] {
  return ALTERNATIVES[component] ?? [];
}

/**
 * Get the full alternatives map.
 */
export function getAlternativesMap(): Record<string, Alternative[]> {
  return ALTERNATIVES;
}

/**
 * Format a component's alternatives into a prompt-friendly string.
 * Returns empty string if no alternatives exist.
 *
 * Example: "Alternatives: SegmentedControl (mode switching), Toggle (on/off)"
 */
export function formatAlternatives(component: string): string {
  const alts = ALTERNATIVES[component];
  if (!alts || alts.length === 0) return "";
  const parts = alts.map((a) => `${a.component} (${a.reason})`);
  return `Alternatives: ${parts.join(", ")}`;
}
