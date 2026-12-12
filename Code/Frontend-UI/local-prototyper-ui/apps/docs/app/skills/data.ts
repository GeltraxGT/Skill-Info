import { Blocks, Sparkles, Hammer, Puzzle } from "lucide-react";
import type { Skill } from "./types";

// Category icons — single source of truth
export const categoryIcons: Record<string, React.ElementType> = {
  Components: Blocks,
  Animation: Sparkles,
  Authoring: Puzzle,
  Primitives: Hammer,
};

// Extract hue from OKLCH gradient string, e.g. "oklch(65% 0.15 264)" → 264
export function getGradientHue(gradient?: {
  from: string;
}): number | undefined {
  if (!gradient) return undefined;
  const match = gradient.from.match(/(\d+)\)$/);
  return match ? parseInt(match[1], 10) : undefined;
}

export const skills: Skill[] = [
  {
    id: "prototyper-ui",
    name: "Prototyper UI",
    tagline:
      "Component patterns, APIs, and design tokens — inline in your editor",
    description:
      "Give your AI assistant full knowledge of Prototyper UI's 19 components, OKLCH design tokens, compound component patterns, and installation workflows. Works with Claude Code, Cursor, OpenCode, Codex CLI, Gemini CLI, and Google Antigravity.",
    author: { name: "Prototyper", url: "https://prototyper.co" },
    version: "1.0.0",
    category: "Components",
    tags: ["components", "design-tokens", "base-ui", "theming"],
    tools: [
      {
        name: "list",
        description: "List all available components with descriptions",
        usage: "node scripts/list.mjs",
      },
      {
        name: "docs",
        description:
          "Fetch full documentation, usage examples, and API reference for one or more components",
        usage: "node scripts/docs.mjs button dialog",
      },
      {
        name: "source",
        description:
          "Fetch the complete TypeScript source code for a component",
        usage: "node scripts/source.mjs button",
      },
      {
        name: "theme",
        description:
          "Fetch the complete OKLCH design tokens — colors, surfaces, shadows, and easings",
        usage: "node scripts/theme.mjs",
      },
    ],
    installMethods: [
      {
        id: "shell",
        label: "Shell",
        command: "curl -fsSL https://prototyper-ui.com/install.sh | bash",
        description:
          "Auto-detects Claude Code, Cursor, OpenCode, Codex CLI, Gemini CLI, and Google Antigravity",
      },
      {
        id: "claude",
        label: "Claude Code",
        command: "claude skill add https://prototyper-ui.com/install.sh",
      },
    ],
    features: [
      "Full API docs and examples for all 19 components",
      "OKLCH color system — tokens, surfaces, shadows, and derived colors",
      "Compound component patterns — nesting, context, render= prop",
      "CSS utilities — focus rings, field validation, disabled states",
      "Project setup — dependencies, file structure, Tailwind v4 config",
      "Common pitfalls — Base UI vs Radix differences, styling mistakes",
    ],
    gradient: { from: "oklch(65% 0.15 264)", to: "oklch(65% 0.15 310)" },
    verified: true,
    status: "stable",
  },
  {
    id: "animate-ui",
    name: "Animate UI",
    tagline: "Animation conventions, easing curves, and transition patterns",
    description:
      "Comprehensive animation guide for Prototyper UI — five copy-paste patterns covering 95% of use cases, easing tokens, duration tiers, press feedback, overlay enter/exit, and accessibility-first motion design.",
    author: { name: "Prototyper", url: "https://prototyper.co" },
    version: "1.0.0",
    category: "Animation",
    tags: ["animation", "transitions", "easing", "motion"],
    tools: [],
    installMethods: [
      {
        id: "shell",
        label: "Shell",
        command:
          "curl -fsSL https://prototyper-ui.com/install.sh | bash -s animate-ui",
      },
      {
        id: "claude",
        label: "Claude Code",
        command:
          "claude skill add https://prototyper-ui.com/install.sh animate-ui",
      },
    ],
    features: [
      "Five copy-paste patterns — overlays, dialogs, sheets, press, state transitions",
      "Easing tokens — signature ease-out-fluid and 6 built-in curves",
      "Duration tiers — 100ms instant to 350ms long, with decision rules",
      "Per-component overlay class strings — ready to paste",
      "Press feedback — exact scale values for buttons, menus, and controls",
      "Accessibility — prefers-reduced-motion checklist for every pattern",
      "Performance rules — only transform, opacity, clip-path",
    ],
    gradient: { from: "oklch(65% 0.15 160)", to: "oklch(65% 0.15 200)" },
    verified: true,
    status: "stable",
  },
  {
    id: "create-component",
    name: "Create Component",
    tagline:
      "End-to-end guide for building new components with Base UI primitives",
    description:
      "Step-by-step workflow for creating Prototyper UI components that wrap Base UI primitives — four copy-paste templates, Base UI wrapping patterns, Props & TypeScript conventions, registry registration, example files, and MDX documentation scaffolding.",
    author: { name: "Prototyper", url: "https://prototyper.co" },
    version: "1.0.0",
    category: "Authoring",
    tags: ["components", "base-ui", "registry", "authoring"],
    tools: [],
    installMethods: [
      {
        id: "shell",
        label: "Shell",
        command:
          "curl -fsSL https://prototyper-ui.com/install.sh | bash -s create-component",
      },
      {
        id: "claude",
        label: "Claude Code",
        command:
          "claude skill add https://prototyper-ui.com/install.sh create-component",
      },
    ],
    features: [
      "Four templates — simple, compound visual, positioned overlay, dialog/sheet",
      "Component type decision tree — pick the right template for any component",
      "Base UI wrapping — deep imports, render= prop, data attributes, Portal/Positioner/Popup",
      "Props & TypeScript — type intersections, destructuring order, no forwardRef",
      "Styling patterns — cn() merge order, tokens, hover-only, motion-reduce",
      "Registry & docs — registry entry, example files, MDX page scaffolding",
      "Context pattern — when and how to share state between sub-components",
      "30+ item checklist — structure, interactivity, animation, tokens, TypeScript",
    ],
    gradient: { from: "oklch(65% 0.15 30)", to: "oklch(65% 0.15 60)" },
    verified: true,
    status: "stable",
  },
  {
    id: "build-primitive",
    name: "Build Primitive",
    tagline:
      "Build foundational components from scratch when no Base UI primitive exists",
    description:
      "The definitive guide for creating 10/10 components without an existing Base UI wrapper — ARIA contracts, keyboard navigation, focus management, controlled/uncontrolled state, form integration, animation lifecycle, and click-outside dismissal. Covers presentational, interactive, form control, and complex composite archetypes.",
    author: { name: "Prototyper", url: "https://prototyper.co" },
    version: "1.0.0",
    category: "Primitives",
    tags: ["aria", "keyboard", "accessibility", "from-scratch"],
    tools: [],
    installMethods: [
      {
        id: "shell",
        label: "Shell",
        command:
          "curl -fsSL https://prototyper-ui.com/install.sh | bash -s build-primitive",
      },
      {
        id: "claude",
        label: "Claude Code",
        command:
          "claude skill add https://prototyper-ui.com/install.sh build-primitive",
      },
    ],
    features: [
      "Four archetypes — presentational, interactive, form control, composite",
      "ARIA role selection — decision tree for 20+ roles with state attributes",
      "Keyboard navigation — roving tabindex, active descendant, grid, typeahead",
      "Focus management — trapping, restoration, initial focus placement",
      "Controlled/uncontrolled — useControllableState hook with dual-mode pattern",
      "Form integration — hidden inputs, constraint validation, Field compatibility",
      "Animation lifecycle — useAnimatedPresence for mount/unmount transitions",
      "Click outside & Escape — dismissal hooks for overlay-like components",
      "40+ item checklist — HTML/ARIA, keyboard, focus, state, styling, form",
    ],
    gradient: { from: "oklch(65% 0.15 80)", to: "oklch(65% 0.15 120)" },
    verified: true,
    status: "stable",
  },
];

export function getSkillById(id: string): Skill | undefined {
  return skills.find((s) => s.id === id);
}
