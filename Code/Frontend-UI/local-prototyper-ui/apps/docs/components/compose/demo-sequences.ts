import type { JsonPatch } from "@prototyperco/compose/core";

export interface DemoSequence {
  id: string;
  prompt: string;
  thinkingMs: number;
  /** Optional text the assistant shows before the spec */
  assistantText?: string;
  patches: Array<{
    patch: JsonPatch;
    delayMs: number;
  }>;
}

// =============================================================================
// Sequence 1: Login Form
// =============================================================================

const loginForm: DemoSequence = {
  id: "login-form",
  prompt: "Build me a login form",
  thinkingMs: 800,
  assistantText:
    "Here's a login form with email, password, and a remember-me checkbox:",
  patches: [
    // Root Card element
    {
      patch: {
        op: "add",
        path: "/elements/root",
        value: { type: "Card", props: { title: "Sign In" }, children: [] },
      },
      delayMs: 120,
    },
    // Email input element
    {
      patch: {
        op: "add",
        path: "/elements/email",
        value: {
          type: "Input",
          props: {
            label: "Email",
            type: "email",
            placeholder: "you@example.com",
            value: { $bindState: "/email" },
          },
        },
      },
      delayMs: 100,
    },
    // Add email as child of root
    {
      patch: { op: "add", path: "/elements/root/children/-", value: "email" },
      delayMs: 60,
    },
    // Password input element
    {
      patch: {
        op: "add",
        path: "/elements/password",
        value: {
          type: "Input",
          props: {
            label: "Password",
            type: "password",
            placeholder: "Enter your password",
            value: { $bindState: "/password" },
          },
        },
      },
      delayMs: 100,
    },
    // Add password as child
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "password",
      },
      delayMs: 60,
    },
    // Remember me checkbox
    {
      patch: {
        op: "add",
        path: "/elements/remember",
        value: {
          type: "Checkbox",
          props: {
            label: "Remember me",
            checked: { $bindState: "/remember" },
          },
        },
      },
      delayMs: 100,
    },
    // Add checkbox as child
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "remember",
      },
      delayMs: 60,
    },
    // Sign In button
    {
      patch: {
        op: "add",
        path: "/elements/signin-btn",
        value: {
          type: "Button",
          props: { label: "Sign In", variant: "default" },
          on: {
            press: {
              action: "setState",
              params: { path: "/submitted", value: true },
            },
          },
        },
      },
      delayMs: 120,
    },
    // Add button as child
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "signin-btn",
      },
      delayMs: 60,
    },
    // Forgot password link
    {
      patch: {
        op: "add",
        path: "/elements/forgot",
        value: {
          type: "Text",
          props: { content: "Forgot your password?", variant: "muted" },
        },
      },
      delayMs: 80,
    },
    // Add forgot text as child
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "forgot",
      },
      delayMs: 50,
    },
    // State: email
    {
      patch: { op: "add", path: "/state/email", value: "" },
      delayMs: 40,
    },
    // State: password
    {
      patch: { op: "add", path: "/state/password", value: "" },
      delayMs: 30,
    },
    // State: remember
    {
      patch: { op: "add", path: "/state/remember", value: false },
      delayMs: 30,
    },
    // State: submitted
    {
      patch: { op: "add", path: "/state/submitted", value: false },
      delayMs: 30,
    },
  ],
};

// =============================================================================
// Sequence 2: Settings Panel
// =============================================================================

const settingsPanel: DemoSequence = {
  id: "settings",
  prompt: "Add dark mode and language settings",
  thinkingMs: 700,
  assistantText:
    "I'll create a settings panel with tabbed sections for general and notification preferences:",
  patches: [
    // Root Card
    {
      patch: {
        op: "add",
        path: "/elements/root",
        value: {
          type: "Card",
          props: { title: "Settings" },
          children: [],
        },
      },
      delayMs: 120,
    },
    // Tabs element
    {
      patch: {
        op: "add",
        path: "/elements/tabs",
        value: {
          type: "Tabs",
          props: {
            tabs: [
              { label: "General", value: "general" },
              { label: "Notifications", value: "notifications" },
            ],
            value: { $bindState: "/activeTab" },
          },
          children: [],
        },
      },
      delayMs: 120,
    },
    // Add tabs as child of root
    {
      patch: { op: "add", path: "/elements/root/children/-", value: "tabs" },
      delayMs: 60,
    },
    // Dark mode switch
    {
      patch: {
        op: "add",
        path: "/elements/darkmode",
        value: {
          type: "Switch",
          props: {
            label: "Dark mode",
            checked: { $bindState: "/darkMode" },
          },
        },
      },
      delayMs: 100,
    },
    // Add switch as child of tabs
    {
      patch: {
        op: "add",
        path: "/elements/tabs/children/-",
        value: "darkmode",
      },
      delayMs: 60,
    },
    // Language select
    {
      patch: {
        op: "add",
        path: "/elements/language",
        value: {
          type: "Select",
          props: {
            label: "Language",
            placeholder: "Choose a language",
            options: [
              { label: "English", value: "en" },
              { label: "Spanish", value: "es" },
              { label: "French", value: "fr" },
              { label: "German", value: "de" },
            ],
            value: { $bindState: "/language" },
          },
        },
      },
      delayMs: 130,
    },
    // Add select as child of tabs
    {
      patch: {
        op: "add",
        path: "/elements/tabs/children/-",
        value: "language",
      },
      delayMs: 60,
    },
    // Save button
    {
      patch: {
        op: "add",
        path: "/elements/save-btn",
        value: {
          type: "Button",
          props: { label: "Save", variant: "default" },
          on: {
            press: {
              action: "setState",
              params: { path: "/saved", value: true },
            },
          },
        },
      },
      delayMs: 100,
    },
    // Add button as child of root
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "save-btn",
      },
      delayMs: 60,
    },
    // State: activeTab
    {
      patch: { op: "add", path: "/state/activeTab", value: "general" },
      delayMs: 40,
    },
    // State: darkMode
    {
      patch: { op: "add", path: "/state/darkMode", value: false },
      delayMs: 30,
    },
    // State: language
    {
      patch: { op: "add", path: "/state/language", value: "en" },
      delayMs: 30,
    },
  ],
};

// =============================================================================
// Sequence 3: Pricing Comparison
// =============================================================================

const pricingComparison: DemoSequence = {
  id: "pricing",
  prompt: "Show me a pricing comparison",
  thinkingMs: 900,
  assistantText:
    "Here's a three-tier pricing comparison with Basic, Pro, and Enterprise plans:",
  patches: [
    // Root container Card (transparent, acts as layout wrapper)
    {
      patch: {
        op: "add",
        path: "/elements/root",
        value: {
          type: "Stack",
          props: { gap: 4 },
          children: [],
        },
      },
      delayMs: 100,
    },
    // Heading
    {
      patch: {
        op: "add",
        path: "/elements/heading",
        value: {
          type: "Heading",
          props: { text: "Choose your plan", level: 3 },
        },
      },
      delayMs: 90,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "heading",
      },
      delayMs: 50,
    },
    // Subheading
    {
      patch: {
        op: "add",
        path: "/elements/pricing-subheading",
        value: {
          type: "Text",
          props: {
            content:
              "Compare plans for individuals, growing teams, and enterprise rollouts.",
            variant: "muted",
          },
        },
      },
      delayMs: 70,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "pricing-subheading",
      },
      delayMs: 40,
    },
    // Responsive plan columns
    {
      patch: {
        op: "add",
        path: "/elements/plans-columns",
        value: {
          type: "Columns",
          props: { count: 3, gap: 3, collapse: "md" },
          children: [],
        },
      },
      delayMs: 90,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "plans-columns",
      },
      delayMs: 40,
    },
    // Basic plan card
    {
      patch: {
        op: "add",
        path: "/elements/basic-card",
        value: {
          type: "Card",
          props: { title: "Basic", variant: "secondary" },
          children: [],
        },
      },
      delayMs: 120,
    },
    {
      patch: {
        op: "add",
        path: "/elements/plans-columns/children/-",
        value: "basic-card",
      },
      delayMs: 50,
    },
    // Basic price text
    {
      patch: {
        op: "add",
        path: "/elements/basic-price",
        value: {
          type: "Heading",
          props: { text: "$9/mo", level: 4 },
        },
      },
      delayMs: 80,
    },
    {
      patch: {
        op: "add",
        path: "/elements/basic-card/children/-",
        value: "basic-price",
      },
      delayMs: 50,
    },
    // Basic description
    {
      patch: {
        op: "add",
        path: "/elements/basic-desc",
        value: {
          type: "Text",
          props: {
            content: "For individuals getting started",
            variant: "muted",
          },
        },
      },
      delayMs: 70,
    },
    {
      patch: {
        op: "add",
        path: "/elements/basic-card/children/-",
        value: "basic-desc",
      },
      delayMs: 50,
    },
    // Basic button
    {
      patch: {
        op: "add",
        path: "/elements/basic-btn",
        value: {
          type: "Button",
          props: { label: "Choose plan", variant: "outline" },
        },
      },
      delayMs: 80,
    },
    {
      patch: {
        op: "add",
        path: "/elements/basic-card/children/-",
        value: "basic-btn",
      },
      delayMs: 50,
    },
    // Pro plan card
    {
      patch: {
        op: "add",
        path: "/elements/pro-card",
        value: {
          type: "Card",
          props: { title: "Pro", variant: "elevated" },
          children: [],
        },
      },
      delayMs: 120,
    },
    {
      patch: {
        op: "add",
        path: "/elements/plans-columns/children/-",
        value: "pro-card",
      },
      delayMs: 50,
    },
    // Popular badge
    {
      patch: {
        op: "add",
        path: "/elements/pro-badge",
        value: {
          type: "Badge",
          props: { text: "Popular", variant: "default" },
        },
      },
      delayMs: 70,
    },
    {
      patch: {
        op: "add",
        path: "/elements/pro-card/children/-",
        value: "pro-badge",
      },
      delayMs: 50,
    },
    // Pro price
    {
      patch: {
        op: "add",
        path: "/elements/pro-price",
        value: {
          type: "Heading",
          props: { text: "$29/mo", level: 4 },
        },
      },
      delayMs: 80,
    },
    {
      patch: {
        op: "add",
        path: "/elements/pro-card/children/-",
        value: "pro-price",
      },
      delayMs: 50,
    },
    // Pro description
    {
      patch: {
        op: "add",
        path: "/elements/pro-desc",
        value: {
          type: "Text",
          props: {
            content: "For growing teams and projects",
            variant: "muted",
          },
        },
      },
      delayMs: 70,
    },
    {
      patch: {
        op: "add",
        path: "/elements/pro-card/children/-",
        value: "pro-desc",
      },
      delayMs: 50,
    },
    // Pro button
    {
      patch: {
        op: "add",
        path: "/elements/pro-btn",
        value: {
          type: "Button",
          props: { label: "Choose plan", variant: "default" },
        },
      },
      delayMs: 80,
    },
    {
      patch: {
        op: "add",
        path: "/elements/pro-card/children/-",
        value: "pro-btn",
      },
      delayMs: 50,
    },
    // Enterprise plan card
    {
      patch: {
        op: "add",
        path: "/elements/ent-card",
        value: {
          type: "Card",
          props: { title: "Enterprise" },
          children: [],
        },
      },
      delayMs: 120,
    },
    {
      patch: {
        op: "add",
        path: "/elements/plans-columns/children/-",
        value: "ent-card",
      },
      delayMs: 50,
    },
    // Enterprise price
    {
      patch: {
        op: "add",
        path: "/elements/ent-price",
        value: {
          type: "Heading",
          props: { text: "$99/mo", level: 4 },
        },
      },
      delayMs: 80,
    },
    {
      patch: {
        op: "add",
        path: "/elements/ent-card/children/-",
        value: "ent-price",
      },
      delayMs: 50,
    },
    // Enterprise description
    {
      patch: {
        op: "add",
        path: "/elements/ent-desc",
        value: {
          type: "Text",
          props: {
            content: "For large-scale organizations",
            variant: "muted",
          },
        },
      },
      delayMs: 70,
    },
    {
      patch: {
        op: "add",
        path: "/elements/ent-card/children/-",
        value: "ent-desc",
      },
      delayMs: 50,
    },
    // Enterprise button
    {
      patch: {
        op: "add",
        path: "/elements/ent-btn",
        value: {
          type: "Button",
          props: { label: "Choose plan", variant: "outline" },
        },
      },
      delayMs: 80,
    },
    {
      patch: {
        op: "add",
        path: "/elements/ent-card/children/-",
        value: "ent-btn",
      },
      delayMs: 50,
    },
    // State: selected plan
    {
      patch: { op: "add", path: "/state/selectedPlan", value: "" },
      delayMs: 40,
    },
  ],
};

// =============================================================================
// Sequence 4: Validated Registration Form
// =============================================================================

const registrationForm: DemoSequence = {
  id: "registration",
  prompt: "Build a registration form with validation",
  thinkingMs: 850,
  assistantText:
    "I'll build a registration form with real-time field validation:",
  patches: [
    // Root Card
    {
      patch: {
        op: "add",
        path: "/elements/root",
        value: {
          type: "Card",
          props: {
            title: "Create Account",
            description: "Fill in your details to get started",
          },
          children: [],
        },
      },
      delayMs: 120,
    },
    // Name input with required validation
    {
      patch: {
        op: "add",
        path: "/elements/name-field",
        value: {
          type: "Input",
          props: {
            label: "Full Name",
            placeholder: "John Doe",
            value: { $bindState: "/form/name" },
            checks: [{ validator: "required", message: "Name is required" }],
            validateOn: "blur",
          },
        },
      },
      delayMs: 130,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "name-field",
      },
      delayMs: 60,
    },
    // Email input with required + email validation
    {
      patch: {
        op: "add",
        path: "/elements/email-field",
        value: {
          type: "Input",
          props: {
            label: "Email",
            type: "email",
            placeholder: "you@example.com",
            value: { $bindState: "/form/email" },
            checks: [
              { validator: "required", message: "Email is required" },
              { validator: "email", message: "Enter a valid email address" },
            ],
            validateOn: "blur",
          },
        },
      },
      delayMs: 150,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "email-field",
      },
      delayMs: 60,
    },
    // Password input with required + minLength validation
    {
      patch: {
        op: "add",
        path: "/elements/password-field",
        value: {
          type: "Input",
          props: {
            label: "Password",
            type: "password",
            placeholder: "••••••••",
            value: { $bindState: "/form/password" },
            checks: [
              { validator: "required", message: "Password is required" },
              {
                validator: "minLength",
                message: "At least 8 characters",
                args: { min: 8 },
              },
            ],
            validateOn: "blur",
          },
        },
      },
      delayMs: 150,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "password-field",
      },
      delayMs: 60,
    },
    // Confirm password input with required + matches validation
    {
      patch: {
        op: "add",
        path: "/elements/confirm-field",
        value: {
          type: "Input",
          props: {
            label: "Confirm Password",
            type: "password",
            placeholder: "••••••••",
            value: { $bindState: "/form/confirmPassword" },
            checks: [
              {
                validator: "required",
                message: "Please confirm your password",
              },
              {
                validator: "matches",
                message: "Passwords must match",
                args: { path: { $state: "/form/password" } },
              },
            ],
            validateOn: "blur",
          },
        },
      },
      delayMs: 150,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "confirm-field",
      },
      delayMs: 60,
    },
    // Submit button
    {
      patch: {
        op: "add",
        path: "/elements/submit-btn",
        value: {
          type: "Button",
          props: { label: "Create Account", variant: "default" },
          on: {
            press: {
              action: "setState",
              params: { path: "/form/submitted", value: true },
            },
          },
        },
      },
      delayMs: 120,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "submit-btn",
      },
      delayMs: 60,
    },
    // Success alert (visible when submitted)
    {
      patch: {
        op: "add",
        path: "/elements/success-alert",
        value: {
          type: "Alert",
          props: {
            title: "Account Created!",
            description: { $template: "Welcome, ${/form/name}!" },
            variant: "success",
          },
          visible: { $state: "/form/submitted", eq: true },
        },
      },
      delayMs: 100,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "success-alert",
      },
      delayMs: 60,
    },
    // State
    {
      patch: {
        op: "add",
        path: "/state/form",
        value: {
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          submitted: false,
        },
      },
      delayMs: 80,
    },
  ],
};

// =============================================================================
// Sequence 5: Sales Dashboard
// =============================================================================

const salesDashboard: DemoSequence = {
  id: "dashboard",
  prompt: "Show me a sales dashboard",
  thinkingMs: 750,
  assistantText:
    "Here's a sales dashboard with revenue, orders, and customer stats:",
  patches: [
    // Root Card
    {
      patch: {
        op: "add",
        path: "/elements/root",
        value: {
          type: "Stack",
          props: { gap: 4 },
          children: [],
        },
      },
      delayMs: 110,
    },
    // Heading
    {
      patch: {
        op: "add",
        path: "/elements/heading",
        value: {
          type: "Heading",
          props: { text: "Sales Overview", level: 2 },
        },
      },
      delayMs: 100,
    },
    {
      patch: { op: "add", path: "/elements/root/children/-", value: "heading" },
      delayMs: 60,
    },
    // Subheading
    {
      patch: {
        op: "add",
        path: "/elements/dashboard-subheading",
        value: {
          type: "Text",
          props: {
            content:
              "Track revenue, order volume, customer growth, and monthly target progress.",
            variant: "muted",
          },
        },
      },
      delayMs: 80,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "dashboard-subheading",
      },
      delayMs: 50,
    },
    // Stats columns
    {
      patch: {
        op: "add",
        path: "/elements/stats-columns",
        value: {
          type: "Columns",
          props: { count: 3, gap: 3, collapse: "md" },
          children: [],
        },
      },
      delayMs: 90,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "stats-columns",
      },
      delayMs: 50,
    },
    // Revenue stat card
    {
      patch: {
        op: "add",
        path: "/elements/revenue-card",
        value: {
          type: "Card",
          props: { title: "Revenue", variant: "tertiary" },
          children: [],
        },
      },
      delayMs: 120,
    },
    {
      patch: {
        op: "add",
        path: "/elements/stats-columns/children/-",
        value: "revenue-card",
      },
      delayMs: 60,
    },
    {
      patch: {
        op: "add",
        path: "/elements/revenue-value",
        value: {
          type: "Heading",
          props: { text: { $template: "$${/stats/revenue}" }, level: 3 },
        },
      },
      delayMs: 100,
    },
    {
      patch: {
        op: "add",
        path: "/elements/revenue-card/children/-",
        value: "revenue-value",
      },
      delayMs: 60,
    },
    {
      patch: {
        op: "add",
        path: "/elements/revenue-badge",
        value: {
          type: "Badge",
          props: {
            text: { $state: "/stats/revenueChange" },
            variant: "default",
          },
        },
      },
      delayMs: 100,
    },
    {
      patch: {
        op: "add",
        path: "/elements/revenue-card/children/-",
        value: "revenue-badge",
      },
      delayMs: 60,
    },
    // Orders stat card
    {
      patch: {
        op: "add",
        path: "/elements/orders-card",
        value: {
          type: "Card",
          props: { title: "Orders", variant: "tertiary" },
          children: [],
        },
      },
      delayMs: 130,
    },
    {
      patch: {
        op: "add",
        path: "/elements/stats-columns/children/-",
        value: "orders-card",
      },
      delayMs: 60,
    },
    {
      patch: {
        op: "add",
        path: "/elements/orders-value",
        value: {
          type: "Heading",
          props: { text: { $template: "${/stats/orders}" }, level: 3 },
        },
      },
      delayMs: 100,
    },
    {
      patch: {
        op: "add",
        path: "/elements/orders-card/children/-",
        value: "orders-value",
      },
      delayMs: 60,
    },
    {
      patch: {
        op: "add",
        path: "/elements/orders-badge",
        value: {
          type: "Badge",
          props: {
            text: { $state: "/stats/ordersChange" },
            variant: "secondary",
          },
        },
      },
      delayMs: 100,
    },
    {
      patch: {
        op: "add",
        path: "/elements/orders-card/children/-",
        value: "orders-badge",
      },
      delayMs: 60,
    },
    // Customers stat card
    {
      patch: {
        op: "add",
        path: "/elements/customers-card",
        value: {
          type: "Card",
          props: { title: "Customers", variant: "tertiary" },
          children: [],
        },
      },
      delayMs: 130,
    },
    {
      patch: {
        op: "add",
        path: "/elements/stats-columns/children/-",
        value: "customers-card",
      },
      delayMs: 60,
    },
    // Target summary card
    {
      patch: {
        op: "add",
        path: "/elements/target-card",
        value: {
          type: "Card",
          props: {
            title: "Monthly Target",
            description: "Progress toward this month's revenue target",
            variant: "elevated",
          },
          children: [],
        },
      },
      delayMs: 130,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "target-card",
      },
      delayMs: 60,
    },
    {
      patch: {
        op: "add",
        path: "/elements/customers-value",
        value: {
          type: "Heading",
          props: { text: { $template: "${/stats/customers}" }, level: 3 },
        },
      },
      delayMs: 100,
    },
    {
      patch: {
        op: "add",
        path: "/elements/customers-card/children/-",
        value: "customers-value",
      },
      delayMs: 60,
    },
    // Monthly target progress
    {
      patch: {
        op: "add",
        path: "/elements/target-progress",
        value: {
          type: "Progress",
          props: {
            value: { $state: "/stats/targetPercent" },
            label: "Monthly Target",
            color: "success",
          },
        },
      },
      delayMs: 140,
    },
    {
      patch: {
        op: "add",
        path: "/elements/target-card/children/-",
        value: "target-progress",
      },
      delayMs: 60,
    },
    // Target status badge with $cond
    {
      patch: {
        op: "add",
        path: "/elements/target-badge",
        value: {
          type: "Badge",
          props: {
            text: {
              $cond: { $state: "/stats/targetPercent", gte: 80 },
              $then: "On Track",
              $else: "Behind",
            },
            variant: {
              $cond: { $state: "/stats/targetPercent", gte: 80 },
              $then: "default",
              $else: "destructive",
            },
          },
        },
      },
      delayMs: 180,
    },
    {
      patch: {
        op: "add",
        path: "/elements/target-card/children/-",
        value: "target-badge",
      },
      delayMs: 60,
    },
    // State
    {
      patch: {
        op: "add",
        path: "/state/stats",
        value: {
          revenue: "48,250",
          revenueChange: "+12.5%",
          orders: "1,102",
          ordersChange: "+23.4%",
          customers: "3,847",
          targetPercent: 85,
        },
      },
      delayMs: 100,
    },
  ],
};

// =============================================================================
// Sequence 6: Shopping Cart
// =============================================================================

const shoppingCart: DemoSequence = {
  id: "cart",
  prompt: "Build a shopping cart",
  thinkingMs: 900,
  assistantText:
    "Here's an interactive shopping cart with item management and checkout:",
  patches: [
    // Root Card
    {
      patch: {
        op: "add",
        path: "/elements/root",
        value: {
          type: "Card",
          props: { title: "Your Cart" },
          children: [],
        },
      },
      delayMs: 120,
    },
    // Item count heading
    {
      patch: {
        op: "add",
        path: "/elements/item-count",
        value: {
          type: "Text",
          props: {
            content: { $template: "${/itemCount} items in your cart" },
            variant: "muted",
          },
        },
      },
      delayMs: 110,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "item-count",
      },
      delayMs: 60,
    },
    // Separator after heading
    {
      patch: {
        op: "add",
        path: "/elements/sep-top",
        value: {
          type: "Separator",
          props: { orientation: "horizontal" },
        },
      },
      delayMs: 80,
    },
    {
      patch: { op: "add", path: "/elements/root/children/-", value: "sep-top" },
      delayMs: 60,
    },
    // Repeat container over /items
    {
      patch: {
        op: "add",
        path: "/elements/item-list",
        value: {
          type: "Card",
          props: { variant: "transparent" },
          children: [],
          repeat: { source: "/items", itemKey: "id" },
        },
      },
      delayMs: 130,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "item-list",
      },
      delayMs: 60,
    },
    // Item row container
    {
      patch: {
        op: "add",
        path: "/elements/item-row",
        value: {
          type: "Card",
          props: { variant: "secondary" },
          children: [],
        },
      },
      delayMs: 120,
    },
    {
      patch: {
        op: "add",
        path: "/elements/item-list/children/-",
        value: "item-row",
      },
      delayMs: 60,
    },
    // Item name text
    {
      patch: {
        op: "add",
        path: "/elements/item-name",
        value: {
          type: "Text",
          props: { content: { $item: "name" } },
        },
      },
      delayMs: 100,
    },
    {
      patch: {
        op: "add",
        path: "/elements/item-row/children/-",
        value: "item-name",
      },
      delayMs: 60,
    },
    // Item price badge
    {
      patch: {
        op: "add",
        path: "/elements/item-price",
        value: {
          type: "Badge",
          props: { text: { $item: "price" }, variant: "secondary" },
        },
      },
      delayMs: 100,
    },
    {
      patch: {
        op: "add",
        path: "/elements/item-row/children/-",
        value: "item-price",
      },
      delayMs: 60,
    },
    // Remove button
    {
      patch: {
        op: "add",
        path: "/elements/remove-btn",
        value: {
          type: "Button",
          props: { label: "Remove", variant: "ghost", size: "xs" },
          on: {
            press: {
              action: "removeState",
              params: { path: "/items", index: { $index: true } },
            },
          },
        },
      },
      delayMs: 140,
    },
    {
      patch: {
        op: "add",
        path: "/elements/item-row/children/-",
        value: "remove-btn",
      },
      delayMs: 60,
    },
    // Separator before total
    {
      patch: {
        op: "add",
        path: "/elements/sep-bottom",
        value: {
          type: "Separator",
          props: { orientation: "horizontal" },
        },
      },
      delayMs: 80,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "sep-bottom",
      },
      delayMs: 60,
    },
    // Total section
    {
      patch: {
        op: "add",
        path: "/elements/total-text",
        value: {
          type: "Heading",
          props: { text: { $template: "Total: $${/total}" }, level: 3 },
        },
      },
      delayMs: 120,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "total-text",
      },
      delayMs: 60,
    },
    // Checkout button
    {
      patch: {
        op: "add",
        path: "/elements/checkout-btn",
        value: {
          type: "Button",
          props: { label: "Checkout", variant: "default" },
          on: {
            press: {
              action: "setState",
              params: { path: "/checkedOut", value: true },
            },
          },
        },
      },
      delayMs: 130,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "checkout-btn",
      },
      delayMs: 60,
    },
    // Success alert (visible when checkedOut)
    {
      patch: {
        op: "add",
        path: "/elements/success-alert",
        value: {
          type: "Alert",
          props: {
            title: "Order placed!",
            description: "Your items are on the way.",
            variant: "success",
          },
          visible: { $state: "/checkedOut", eq: true },
        },
      },
      delayMs: 120,
    },
    {
      patch: {
        op: "add",
        path: "/elements/root/children/-",
        value: "success-alert",
      },
      delayMs: 60,
    },
    // State with items array and total
    {
      patch: {
        op: "add",
        path: "/state/items",
        value: [
          { id: "1", name: "Wireless Headphones", price: "$79.99" },
          { id: "2", name: "USB-C Hub", price: "$49.99" },
          { id: "3", name: "Mechanical Keyboard", price: "$129.99" },
        ],
      },
      delayMs: 100,
    },
    {
      patch: { op: "add", path: "/state/itemCount", value: 3 },
      delayMs: 40,
    },
    {
      patch: { op: "add", path: "/state/total", value: "259.97" },
      delayMs: 40,
    },
    {
      patch: { op: "add", path: "/state/checkedOut", value: false },
      delayMs: 40,
    },
  ],
};

// =============================================================================
// Exports
// =============================================================================

export const demoSequences: DemoSequence[] = [
  loginForm,
  settingsPanel,
  pricingComparison,
  registrationForm,
  salesDashboard,
  shoppingCart,
];

export function getSequenceById(id: string): DemoSequence | undefined {
  return demoSequences.find((s) => s.id === id);
}
