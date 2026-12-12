// =============================================================================
// Composition Patterns Library — @prototyperco/compose
// =============================================================================

/**
 * A pre-built composition pattern the AI can reference when generating UIs.
 */
export interface CompositionPattern {
  /** Pattern name (e.g., "Login Form"). */
  name: string;
  /** Human-readable description of the pattern. */
  description: string;
  /** Component types used in this pattern. */
  components: string[];
  /** Keywords for matching against user prompts. */
  keywords: string[];
  /** Minimal spec example showing the pattern. */
  specSnippet: object;
}

// ---------------------------------------------------------------------------
// Pattern Definitions
// ---------------------------------------------------------------------------

const PATTERNS: CompositionPattern[] = [
  {
    name: "Login Form",
    description:
      "A login form with email and password inputs, submit button, and field validation wrappers.",
    components: ["Field", "Input", "Button", "Form"],
    keywords: [
      "login",
      "sign in",
      "signin",
      "authentication",
      "auth",
      "email",
      "password",
      "credentials",
    ],
    specSnippet: {
      root: "form",
      elements: {
        form: {
          type: "Form",
          props: {},
          children: ["email-field", "password-field", "submit-btn"],
        },
        "email-field": {
          type: "Field",
          props: { label: "Email" },
          children: ["email-input"],
        },
        "email-input": {
          type: "Input",
          props: {
            type: "email",
            placeholder: "you@example.com",
            required: true,
          },
        },
        "password-field": {
          type: "Field",
          props: { label: "Password" },
          children: ["password-input"],
        },
        "password-input": {
          type: "Input",
          props: { type: "password", placeholder: "••••••••", required: true },
        },
        "submit-btn": {
          type: "Button",
          props: { label: "Sign In" },
          on: { click: { action: "submit" } },
        },
      },
    },
  },
  {
    name: "Settings Page",
    description:
      "A settings page with a card container, tabbed navigation, and form fields including switches, selects, and inputs.",
    components: ["Card", "Tabs", "Switch", "Select", "Input", "Field", "Form"],
    keywords: [
      "settings",
      "preferences",
      "configuration",
      "config",
      "options",
      "profile settings",
      "account",
    ],
    specSnippet: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: {},
          children: ["card-header", "tabs"],
        },
        "card-header": {
          type: "CardHeader",
          props: { title: "Settings" },
        },
        tabs: {
          type: "Tabs",
          props: { defaultValue: "general" },
          children: ["general-tab", "notifications-tab"],
        },
        "general-tab": {
          type: "TabsContent",
          props: { value: "general" },
          children: ["name-field"],
        },
        "name-field": {
          type: "Field",
          props: { label: "Display Name" },
          children: ["name-input"],
        },
        "name-input": {
          type: "Input",
          props: { placeholder: "Your name" },
        },
        "notifications-tab": {
          type: "TabsContent",
          props: { value: "notifications" },
          children: ["email-switch"],
        },
        "email-switch": {
          type: "Switch",
          props: { label: "Email notifications" },
        },
      },
    },
  },
  {
    name: "Confirmation Dialog",
    description:
      "An alert dialog for confirming destructive or important actions, with descriptive text and action/cancel buttons.",
    components: ["AlertDialog", "Button"],
    keywords: [
      "confirm",
      "confirmation",
      "alert",
      "delete",
      "destructive",
      "warning",
      "are you sure",
      "modal",
    ],
    specSnippet: {
      root: "dialog",
      elements: {
        dialog: {
          type: "AlertDialog",
          props: {
            title: "Are you sure?",
            description: "This action cannot be undone.",
          },
          children: ["cancel-btn", "confirm-btn"],
        },
        "cancel-btn": {
          type: "Button",
          props: { label: "Cancel", variant: "outline" },
          on: {
            click: {
              action: "setState",
              params: { path: "/dialogOpen", value: false },
            },
          },
        },
        "confirm-btn": {
          type: "Button",
          props: { label: "Delete", variant: "destructive" },
          on: { click: { action: "deleteItem" } },
        },
      },
    },
  },
  {
    name: "Data Display Card",
    description:
      "A card displaying data with a badge, descriptive text, and an action button.",
    components: ["Card", "Badge", "Button"],
    keywords: [
      "card",
      "data card",
      "display",
      "info card",
      "detail",
      "summary card",
      "badge",
    ],
    specSnippet: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: {},
          children: ["card-header", "card-content", "card-footer"],
        },
        "card-header": {
          type: "CardHeader",
          props: { title: "Order #1234" },
          children: ["status-badge"],
        },
        "status-badge": {
          type: "Badge",
          props: { label: "Shipped", variant: "success" },
        },
        "card-content": {
          type: "CardContent",
          props: {},
          children: ["description"],
        },
        description: {
          type: "Text",
          props: { content: "Estimated delivery: March 25" },
        },
        "card-footer": {
          type: "CardFooter",
          props: {},
          children: ["track-btn"],
        },
        "track-btn": {
          type: "Button",
          props: { label: "Track Order" },
          on: { click: { action: "trackOrder" } },
        },
      },
    },
  },
  {
    name: "Navigation Header",
    description:
      "A navigation header with a navigation menu, user avatar, and dropdown menu for account actions.",
    components: ["NavigationMenu", "Avatar", "Menu"],
    keywords: [
      "navigation",
      "header",
      "navbar",
      "nav bar",
      "top bar",
      "app bar",
      "menu bar",
      "avatar",
    ],
    specSnippet: {
      root: "header",
      elements: {
        header: {
          type: "Container",
          props: { className: "flex items-center justify-between" },
          children: ["nav", "user-menu"],
        },
        nav: {
          type: "NavigationMenu",
          props: {
            items: [
              { label: "Home", href: "/" },
              { label: "Dashboard", href: "/dashboard" },
            ],
          },
        },
        "user-menu": {
          type: "Menu",
          props: {},
          children: ["avatar-trigger", "menu-items"],
        },
        "avatar-trigger": {
          type: "Avatar",
          props: { src: "/avatar.png", fallback: "U" },
        },
        "menu-items": {
          type: "MenuItem",
          props: { items: [{ label: "Profile" }, { label: "Sign Out" }] },
        },
      },
    },
  },
  {
    name: "Search Interface",
    description:
      "A search interface with a search input and command palette showing results.",
    components: ["Input", "CommandPalette"],
    keywords: [
      "search",
      "find",
      "command palette",
      "command",
      "lookup",
      "filter",
      "search bar",
      "query",
    ],
    specSnippet: {
      root: "search-wrapper",
      elements: {
        "search-wrapper": {
          type: "Container",
          props: {},
          children: ["search-input", "results"],
        },
        "search-input": {
          type: "Input",
          props: { type: "search", placeholder: "Search..." },
          on: { change: { action: "setState", params: { path: "/query" } } },
        },
        results: {
          type: "CommandPalette",
          props: {
            groups: [
              {
                heading: "Results",
                items: [{ label: "Result 1", value: "1" }],
              },
            ],
          },
          on: { select: { action: "navigateTo" } },
        },
      },
    },
  },
  {
    name: "Multi-Step Form",
    description:
      "A multi-step form using tabs for steps, form fields, a progress bar, and next/back buttons.",
    components: ["Tabs", "Form", "Field", "Input", "Progress", "Button"],
    keywords: [
      "multi-step",
      "wizard",
      "stepper",
      "step form",
      "onboarding",
      "multi step",
      "steps",
      "flow",
    ],
    specSnippet: {
      root: "wizard",
      elements: {
        wizard: {
          type: "Container",
          props: {},
          children: ["progress", "steps", "nav-buttons"],
        },
        progress: {
          type: "Progress",
          props: { value: { $state: "/step" }, max: 3 },
        },
        steps: {
          type: "Tabs",
          props: { value: { $state: "/currentTab" } },
          children: ["step1", "step2", "step3"],
        },
        step1: {
          type: "TabsContent",
          props: { value: "step-1" },
          children: ["name-field"],
        },
        "name-field": {
          type: "Field",
          props: { label: "Full Name" },
          children: ["name-input"],
        },
        "name-input": { type: "Input", props: { placeholder: "Jane Doe" } },
        step2: {
          type: "TabsContent",
          props: { value: "step-2" },
          children: [],
        },
        step3: {
          type: "TabsContent",
          props: { value: "step-3" },
          children: [],
        },
        "nav-buttons": {
          type: "Container",
          props: { className: "flex gap-2" },
          children: ["back-btn", "next-btn"],
        },
        "back-btn": {
          type: "Button",
          props: { label: "Back", variant: "outline" },
          on: { click: { action: "prevStep" } },
        },
        "next-btn": {
          type: "Button",
          props: { label: "Next" },
          on: { click: { action: "nextStep" } },
        },
      },
      state: { step: 1, currentTab: "step-1" },
    },
  },
  {
    name: "Dashboard Metric",
    description:
      "A dashboard metric card showing a heading, value, and a meter or progress indicator.",
    components: ["Card", "Meter", "Progress"],
    keywords: [
      "dashboard",
      "metric",
      "kpi",
      "analytics",
      "stats",
      "statistics",
      "gauge",
      "meter",
    ],
    specSnippet: {
      root: "metric-card",
      elements: {
        "metric-card": {
          type: "Card",
          props: {},
          children: ["metric-header", "metric-content"],
        },
        "metric-header": {
          type: "CardHeader",
          props: { title: "Revenue", description: "Monthly recurring" },
        },
        "metric-content": {
          type: "CardContent",
          props: {},
          children: ["value-text", "meter"],
        },
        "value-text": {
          type: "Text",
          props: { content: "$12,450" },
        },
        meter: {
          type: "Meter",
          props: { value: 74, max: 100, label: "Target progress" },
        },
      },
    },
  },
  {
    name: "File Browser",
    description:
      "A file browser with a tree view for hierarchy, breadcrumb trail, and scrollable area.",
    components: ["TreeView", "Breadcrumb", "ScrollArea"],
    keywords: [
      "file browser",
      "file tree",
      "directory",
      "folder",
      "tree view",
      "explorer",
      "file manager",
      "files",
    ],
    specSnippet: {
      root: "browser",
      elements: {
        browser: {
          type: "Container",
          props: {},
          children: ["breadcrumb", "tree-scroll"],
        },
        breadcrumb: {
          type: "Breadcrumb",
          props: {
            items: [
              { label: "Home", href: "/" },
              { label: "Documents", href: "/documents" },
            ],
          },
        },
        "tree-scroll": {
          type: "ScrollArea",
          props: { className: "h-96" },
          children: ["tree"],
        },
        tree: {
          type: "TreeView",
          props: {
            items: [
              {
                label: "src",
                value: "src",
                children: [{ label: "index.ts", value: "index" }],
              },
            ],
          },
          on: { select: { action: "openFile" } },
        },
      },
    },
  },
  {
    name: "Color Settings",
    description:
      "A color configuration panel with a color picker, hex input, and apply button.",
    components: ["ColorPicker", "Input", "Button"],
    keywords: [
      "color",
      "colour",
      "color picker",
      "theme",
      "palette",
      "hex",
      "color settings",
      "brand color",
    ],
    specSnippet: {
      root: "color-panel",
      elements: {
        "color-panel": {
          type: "Container",
          props: {},
          children: ["picker", "hex-input", "apply-btn"],
        },
        picker: {
          type: "ColorPicker",
          props: { value: { $bindState: "/color" }, label: "Brand Color" },
        },
        "hex-input": {
          type: "Input",
          props: {
            value: { $bindState: "/color" },
            placeholder: "#000000",
            label: "Hex Value",
          },
        },
        "apply-btn": {
          type: "Button",
          props: { label: "Apply" },
          on: { click: { action: "applyColor" } },
        },
      },
      state: { color: "#6366f1" },
    },
  },
];

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/** Return all pre-built composition patterns. */
export function getPatterns(): CompositionPattern[] {
  return PATTERNS;
}

/**
 * Match composition patterns against a user prompt using keyword overlap.
 * Returns matched patterns sorted by relevance (most keyword hits first).
 * If no patterns match, returns the default pattern (Login Form).
 */
export function matchPatterns(prompt: string): CompositionPattern[] {
  const lower = prompt.toLowerCase();
  const words = lower.split(/\s+/);

  const scored: { pattern: CompositionPattern; score: number }[] = [];

  for (const pattern of PATTERNS) {
    let score = 0;
    for (const keyword of pattern.keywords) {
      const keywordLower = keyword.toLowerCase();
      // Check if keyword appears as substring in prompt or if any prompt word matches
      if (lower.includes(keywordLower)) {
        // Multi-word keywords that match as substring get a bonus
        score += keywordLower.includes(" ") ? 2 : 1;
      } else {
        // Check individual words for partial matches
        for (const word of words) {
          if (word === keywordLower) {
            score += 1;
            break;
          }
        }
      }
    }
    if (score > 0) {
      scored.push({ pattern, score });
    }
  }

  if (scored.length === 0) {
    // Default: return Login Form pattern
    return [PATTERNS[0]!];
  }

  // Sort by score descending, return top 3
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map((s) => s.pattern);
}
