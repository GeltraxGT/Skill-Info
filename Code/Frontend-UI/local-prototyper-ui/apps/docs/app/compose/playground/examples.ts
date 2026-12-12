import type { Spec } from "@prototyperco/compose/core";

interface SpecExample {
  name: string;
  description: string;
  spec: Spec;
}

export const examples: SpecExample[] = [
  // ---------------------------------------------------------------------------
  // 1. Login Form
  // ---------------------------------------------------------------------------
  {
    name: "Login Form",
    description:
      "A card with email and password inputs, a remember-me checkbox, and a sign-in button that sets a success state.",
    spec: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: {
            title: "Sign in",
            description: "Enter your credentials to continue",
          },
          children: ["email", "password", "remember", "submit", "successAlert"],
        },
        email: {
          type: "Input",
          props: {
            label: "Email",
            placeholder: "you@example.com",
            type: "email",
            value: { $bindState: "/email" },
          },
          on: {
            change: {
              action: "setState",
              params: { path: "/email", value: { $bindState: "/email" } },
            },
          },
        },
        password: {
          type: "Input",
          props: {
            label: "Password",
            placeholder: "Enter your password",
            type: "password",
            value: { $bindState: "/password" },
          },
          on: {
            change: {
              action: "setState",
              params: { path: "/password", value: { $bindState: "/password" } },
            },
          },
        },
        remember: {
          type: "Checkbox",
          props: {
            label: "Remember me",
            checked: { $bindState: "/rememberMe" },
          },
          on: {
            change: {
              action: "setState",
              params: {
                path: "/rememberMe",
                value: { $bindState: "/rememberMe" },
              },
            },
          },
        },
        submit: {
          type: "Button",
          props: { label: "Sign in", variant: "default" },
          on: {
            press: {
              action: "setState",
              params: { path: "/success", value: true },
            },
          },
        },
        successAlert: {
          type: "Alert",
          props: { title: "Signed in successfully!", variant: "success" },
          visible: { $state: "/success", eq: true },
        },
      },
      state: {
        email: "",
        password: "",
        rememberMe: false,
        success: false,
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 2. Settings Page
  // ---------------------------------------------------------------------------
  {
    name: "Settings Page",
    description:
      "A tabbed settings page with General, Notifications, and Privacy panels. Demonstrates tabs, switches, selects, and checkboxes.",
    spec: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { title: "Settings" },
          children: [
            "tabs",
            "generalPanel",
            "notificationsPanel",
            "privacyPanel",
            "save",
          ],
        },
        tabs: {
          type: "Tabs",
          props: {
            tabs: [
              { label: "General", value: "general" },
              { label: "Notifications", value: "notifications" },
              { label: "Privacy", value: "privacy" },
            ],
            value: { $bindState: "/activeTab" },
          },
          on: {
            change: {
              action: "setState",
              params: {
                path: "/activeTab",
                value: { $bindState: "/activeTab" },
              },
            },
          },
        },
        // General panel
        generalPanel: {
          type: "Card",
          props: { variant: "transparent" },
          children: ["darkMode", "language"],
          visible: { $state: "/activeTab", eq: "general" },
        },
        darkMode: {
          type: "Switch",
          props: { label: "Dark mode", checked: { $bindState: "/darkMode" } },
          on: {
            change: {
              action: "setState",
              params: { path: "/darkMode", value: { $bindState: "/darkMode" } },
            },
          },
        },
        language: {
          type: "Select",
          props: {
            label: "Language",
            placeholder: "Select language",
            options: [
              { label: "English", value: "en" },
              { label: "Spanish", value: "es" },
              { label: "French", value: "fr" },
              { label: "German", value: "de" },
            ],
            value: { $bindState: "/language" },
          },
          on: {
            change: {
              action: "setState",
              params: { path: "/language", value: { $bindState: "/language" } },
            },
          },
        },
        // Notifications panel
        notificationsPanel: {
          type: "Card",
          props: { variant: "transparent" },
          children: ["notifEmail", "notifPush", "notifSms"],
          visible: { $state: "/activeTab", eq: "notifications" },
        },
        notifEmail: {
          type: "Checkbox",
          props: {
            label: "Email notifications",
            checked: { $bindState: "/notif/email" },
          },
          on: {
            change: {
              action: "setState",
              params: {
                path: "/notif/email",
                value: { $bindState: "/notif/email" },
              },
            },
          },
        },
        notifPush: {
          type: "Checkbox",
          props: {
            label: "Push notifications",
            checked: { $bindState: "/notif/push" },
          },
          on: {
            change: {
              action: "setState",
              params: {
                path: "/notif/push",
                value: { $bindState: "/notif/push" },
              },
            },
          },
        },
        notifSms: {
          type: "Checkbox",
          props: {
            label: "SMS notifications",
            checked: { $bindState: "/notif/sms" },
          },
          on: {
            change: {
              action: "setState",
              params: {
                path: "/notif/sms",
                value: { $bindState: "/notif/sms" },
              },
            },
          },
        },
        // Privacy panel
        privacyPanel: {
          type: "Card",
          props: { variant: "transparent" },
          children: ["privacyRadio"],
          visible: { $state: "/activeTab", eq: "privacy" },
        },
        privacyRadio: {
          type: "RadioGroup",
          props: {
            label: "Profile visibility",
            options: [
              { label: "Public", value: "public" },
              { label: "Friends only", value: "friends" },
              { label: "Private", value: "private" },
            ],
            value: { $bindState: "/privacy" },
          },
          on: {
            change: {
              action: "setState",
              params: { path: "/privacy", value: { $bindState: "/privacy" } },
            },
          },
        },
        // Save button
        save: {
          type: "Button",
          props: { label: "Save changes" },
          on: {
            press: {
              action: "setState",
              params: { path: "/saved", value: true },
            },
          },
        },
      },
      state: {
        activeTab: "general",
        darkMode: false,
        language: "en",
        notif: { email: true, push: true, sms: false },
        privacy: "public",
        saved: false,
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 3. Dashboard
  // ---------------------------------------------------------------------------
  {
    name: "Dashboard",
    description:
      "Four stat cards with headings, text values, progress bars, and badge statuses. All values driven from state.",
    spec: {
      root: "wrapper",
      elements: {
        wrapper: {
          type: "Card",
          props: { variant: "transparent" },
          children: [
            "title",
            "revenueCard",
            "usersCard",
            "ordersCard",
            "uptimeCard",
          ],
        },
        title: {
          type: "Heading",
          props: { text: "Dashboard", level: 2 },
        },
        // Revenue card
        revenueCard: {
          type: "Card",
          props: { title: "Revenue" },
          children: ["revenueValue", "revenueBadge", "revenueProgress"],
        },
        revenueValue: {
          type: "Heading",
          props: { text: { $template: "$${/revenue}" }, level: 3 },
        },
        revenueBadge: {
          type: "Badge",
          props: {
            text: { $state: "/revenueChange" },
            variant: "default",
          },
        },
        revenueProgress: {
          type: "Progress",
          props: {
            value: { $state: "/revenuePercent" },
            label: "Target",
            color: "success",
          },
        },
        // Users card
        usersCard: {
          type: "Card",
          props: { title: "Active Users" },
          children: ["usersValue", "usersBadge", "usersProgress"],
        },
        usersValue: {
          type: "Heading",
          props: { text: { $template: "${/users}" }, level: 3 },
        },
        usersBadge: {
          type: "Badge",
          props: {
            text: { $state: "/usersChange" },
            variant: "secondary",
          },
        },
        usersProgress: {
          type: "Progress",
          props: {
            value: { $state: "/usersPercent" },
            label: "Capacity",
            color: "info",
          },
        },
        // Orders card
        ordersCard: {
          type: "Card",
          props: { title: "Orders" },
          children: ["ordersValue", "ordersBadge", "ordersProgress"],
        },
        ordersValue: {
          type: "Heading",
          props: { text: { $template: "${/orders}" }, level: 3 },
        },
        ordersBadge: {
          type: "Badge",
          props: {
            text: { $state: "/ordersChange" },
            variant: "default",
          },
        },
        ordersProgress: {
          type: "Progress",
          props: {
            value: { $state: "/ordersPercent" },
            label: "Fulfillment",
            color: "warning",
          },
        },
        // Uptime card
        uptimeCard: {
          type: "Card",
          props: { title: "Uptime" },
          children: ["uptimeValue", "uptimeBadge", "uptimeProgress"],
        },
        uptimeValue: {
          type: "Heading",
          props: { text: { $template: "${/uptime}%" }, level: 3 },
        },
        uptimeBadge: {
          type: "Badge",
          props: {
            text: {
              $cond: { $state: "/uptime", gte: 99 },
              $then: "Healthy",
              $else: "Degraded",
            },
            variant: {
              $cond: { $state: "/uptime", gte: 99 },
              $then: "default",
              $else: "destructive",
            },
          },
        },
        uptimeProgress: {
          type: "Progress",
          props: {
            value: { $state: "/uptime" },
            label: "SLA",
            color: "default",
          },
        },
      },
      state: {
        revenue: "48,250",
        revenueChange: "+12.5%",
        revenuePercent: 72,
        users: "2,340",
        usersChange: "+8.1%",
        usersPercent: 58,
        orders: "1,102",
        ordersChange: "+23.4%",
        ordersPercent: 85,
        uptime: 99.7,
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 4. Pricing Cards
  // ---------------------------------------------------------------------------
  {
    name: "Pricing Cards",
    description:
      'Three pricing tier cards (Basic, Pro, Enterprise) with feature lists and a "Popular" badge on Pro using a visibility condition.',
    spec: {
      root: "wrapper",
      elements: {
        wrapper: {
          type: "Card",
          props: { variant: "transparent" },
          children: [
            "heading",
            "subtitle",
            "basicCard",
            "proCard",
            "enterpriseCard",
          ],
        },
        heading: {
          type: "Heading",
          props: { text: "Choose your plan", level: 2 },
        },
        subtitle: {
          type: "Text",
          props: {
            content: "Simple, transparent pricing that grows with you.",
            variant: "muted",
          },
        },
        // Basic tier
        basicCard: {
          type: "Card",
          props: { title: "Basic", description: "$9 / month" },
          children: ["basicF1", "basicF2", "basicF3", "basicBtn"],
        },
        basicF1: {
          type: "Text",
          props: { content: "5 projects", variant: "small" },
        },
        basicF2: {
          type: "Text",
          props: { content: "1 GB storage", variant: "small" },
        },
        basicF3: {
          type: "Text",
          props: { content: "Email support", variant: "small" },
        },
        basicBtn: {
          type: "Button",
          props: { label: "Choose Basic", variant: "outline" },
          on: {
            press: {
              action: "setState",
              params: { path: "/selectedPlan", value: "basic" },
            },
          },
        },
        // Pro tier
        proCard: {
          type: "Card",
          props: {
            title: "Pro",
            description: "$29 / month",
            variant: "elevated",
          },
          children: ["proBadge", "proF1", "proF2", "proF3", "proF4", "proBtn"],
        },
        proBadge: {
          type: "Badge",
          props: { text: "Popular", variant: "default" },
          visible: { $state: "/showPopular", eq: true },
        },
        proF1: {
          type: "Text",
          props: { content: "Unlimited projects", variant: "small" },
        },
        proF2: {
          type: "Text",
          props: { content: "50 GB storage", variant: "small" },
        },
        proF3: {
          type: "Text",
          props: { content: "Priority support", variant: "small" },
        },
        proF4: {
          type: "Text",
          props: { content: "Advanced analytics", variant: "small" },
        },
        proBtn: {
          type: "Button",
          props: { label: "Choose Pro" },
          on: {
            press: {
              action: "setState",
              params: { path: "/selectedPlan", value: "pro" },
            },
          },
        },
        // Enterprise tier
        enterpriseCard: {
          type: "Card",
          props: { title: "Enterprise", description: "Custom pricing" },
          children: ["entF1", "entF2", "entF3", "entF4", "entBtn"],
        },
        entF1: {
          type: "Text",
          props: { content: "Unlimited everything", variant: "small" },
        },
        entF2: {
          type: "Text",
          props: { content: "Dedicated support", variant: "small" },
        },
        entF3: {
          type: "Text",
          props: { content: "Custom integrations", variant: "small" },
        },
        entF4: {
          type: "Text",
          props: { content: "SLA guarantee", variant: "small" },
        },
        entBtn: {
          type: "Button",
          props: { label: "Contact sales", variant: "outline" },
          on: {
            press: {
              action: "setState",
              params: { path: "/selectedPlan", value: "enterprise" },
            },
          },
        },
      },
      state: {
        showPopular: true,
        selectedPlan: null,
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 5. Todo List
  // ---------------------------------------------------------------------------
  {
    name: "Todo List",
    description:
      "An input and button to add todos, with a repeat block rendering each item as a checkbox, text, and remove button. Uses pushState and removeState.",
    spec: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { title: "Todo List" },
          children: ["newTodoInput", "addBtn", "separator", "todoList"],
        },
        newTodoInput: {
          type: "Input",
          props: {
            placeholder: "What needs to be done?",
            value: { $bindState: "/newTodo" },
          },
          on: {
            change: {
              action: "setState",
              params: { path: "/newTodo", value: { $bindState: "/newTodo" } },
            },
          },
        },
        addBtn: {
          type: "Button",
          props: { label: "Add", variant: "default", size: "sm" },
          on: {
            press: {
              action: "pushState",
              params: {
                path: "/todos",
                value: { text: { $state: "/newTodo" }, done: false },
              },
              onSuccess: {
                action: "setState",
                params: { path: "/newTodo", value: "" },
              },
            },
          },
        },
        separator: {
          type: "Separator",
          props: { orientation: "horizontal" },
        },
        todoList: {
          type: "Card",
          props: { variant: "transparent" },
          children: ["todoItem"],
          repeat: { source: "/todos", itemKey: "text" },
        },
        todoItem: {
          type: "Card",
          props: { variant: "transparent" },
          children: ["todoDone", "todoText", "todoRemove"],
        },
        todoDone: {
          type: "Checkbox",
          props: { checked: { $bindItem: "done" } },
        },
        todoText: {
          type: "Text",
          props: {
            content: { $item: "text" },
            variant: {
              $cond: { $item: "done" },
              $then: "muted",
              $else: "body",
            },
          },
        },
        todoRemove: {
          type: "Button",
          props: { label: "Remove", variant: "ghost", size: "xs" },
          on: {
            press: {
              action: "removeState",
              params: { path: "/todos", index: { $index: true } },
            },
          },
        },
      },
      state: {
        newTodo: "",
        todos: [
          { text: "Review pull request", done: false },
          { text: "Update documentation", done: true },
          { text: "Deploy to staging", done: false },
        ],
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 6. Contact Form
  // ---------------------------------------------------------------------------
  {
    name: "Contact Form",
    description:
      "A contact form with name, email, message, and subject select. Submitting shows a success alert.",
    spec: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: {
            title: "Contact Us",
            description: "We'd love to hear from you",
          },
          children: [
            "name",
            "email",
            "subject",
            "message",
            "submitBtn",
            "successAlert",
          ],
        },
        name: {
          type: "Input",
          props: {
            label: "Name",
            placeholder: "Your full name",
            value: { $bindState: "/name" },
          },
          on: {
            change: {
              action: "setState",
              params: { path: "/name", value: { $bindState: "/name" } },
            },
          },
        },
        email: {
          type: "Input",
          props: {
            label: "Email",
            placeholder: "you@example.com",
            type: "email",
            value: { $bindState: "/email" },
          },
          on: {
            change: {
              action: "setState",
              params: { path: "/email", value: { $bindState: "/email" } },
            },
          },
        },
        subject: {
          type: "Select",
          props: {
            label: "Subject",
            placeholder: "Select a topic",
            options: [
              { label: "General inquiry", value: "general" },
              { label: "Bug report", value: "bug" },
              { label: "Feature request", value: "feature" },
              { label: "Billing question", value: "billing" },
            ],
            value: { $bindState: "/subject" },
          },
          on: {
            change: {
              action: "setState",
              params: { path: "/subject", value: { $bindState: "/subject" } },
            },
          },
        },
        message: {
          type: "Textarea",
          props: {
            label: "Message",
            placeholder: "Tell us how we can help...",
            rows: 4,
            value: { $bindState: "/message" },
          },
          on: {
            change: {
              action: "setState",
              params: { path: "/message", value: { $bindState: "/message" } },
            },
          },
        },
        submitBtn: {
          type: "Button",
          props: { label: "Send message" },
          on: {
            press: {
              action: "setState",
              params: { path: "/submitted", value: true },
            },
          },
        },
        successAlert: {
          type: "Alert",
          props: {
            title: "Message sent!",
            description: "We'll get back to you within 24 hours.",
            variant: "success",
          },
          visible: { $state: "/submitted", eq: true },
        },
      },
      state: {
        name: "",
        email: "",
        subject: "",
        message: "",
        submitted: false,
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 7. Profile Editor
  // ---------------------------------------------------------------------------
  {
    name: "Profile Editor",
    description:
      "An avatar, name/email/bio inputs, a public profile switch, and a save button. Shows a success alert on save.",
    spec: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { title: "Edit Profile" },
          children: [
            "avatar",
            "separator1",
            "nameInput",
            "emailInput",
            "bioInput",
            "separator2",
            "publicSwitch",
            "saveBtn",
            "savedAlert",
          ],
        },
        avatar: {
          type: "Avatar",
          props: {
            src: { $state: "/avatarUrl" },
            fallback: { $state: "/initials" },
            alt: "Profile picture",
            size: "lg",
          },
        },
        separator1: {
          type: "Separator",
          props: { orientation: "horizontal", decorative: true },
        },
        nameInput: {
          type: "Input",
          props: {
            label: "Display name",
            placeholder: "Enter your name",
            value: { $bindState: "/name" },
          },
          on: {
            change: {
              action: "setState",
              params: { path: "/name", value: { $bindState: "/name" } },
            },
          },
        },
        emailInput: {
          type: "Input",
          props: {
            label: "Email",
            type: "email",
            placeholder: "you@example.com",
            value: { $bindState: "/email" },
          },
          on: {
            change: {
              action: "setState",
              params: { path: "/email", value: { $bindState: "/email" } },
            },
          },
        },
        bioInput: {
          type: "Textarea",
          props: {
            label: "Bio",
            placeholder: "Tell us about yourself...",
            rows: 3,
            value: { $bindState: "/bio" },
          },
          on: {
            change: {
              action: "setState",
              params: { path: "/bio", value: { $bindState: "/bio" } },
            },
          },
        },
        separator2: {
          type: "Separator",
          props: { orientation: "horizontal", decorative: true },
        },
        publicSwitch: {
          type: "Switch",
          props: {
            label: "Public profile",
            checked: { $bindState: "/isPublic" },
          },
          on: {
            change: {
              action: "setState",
              params: {
                path: "/isPublic",
                value: { $bindState: "/isPublic" },
              },
            },
          },
        },
        saveBtn: {
          type: "Button",
          props: { label: "Save profile" },
          on: {
            press: {
              action: "setState",
              params: { path: "/saved", value: true },
            },
          },
        },
        savedAlert: {
          type: "Alert",
          props: {
            title: "Profile updated",
            description: "Your changes have been saved.",
            variant: "success",
          },
          visible: { $state: "/saved", eq: true },
        },
      },
      state: {
        avatarUrl: "",
        initials: "JD",
        name: "Jane Doe",
        email: "jane@example.com",
        bio: "",
        isPublic: true,
        saved: false,
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 8. Data Table
  // ---------------------------------------------------------------------------
  {
    name: "Data Table",
    description:
      "A card with a heading, row count badge, and a repeat block rendering data rows with text fields, status badges, and action buttons.",
    spec: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { title: "Recent Orders" },
          children: ["headerRow", "separator", "rowList"],
        },
        headerRow: {
          type: "Card",
          props: { variant: "transparent" },
          children: ["tableHeading", "countBadge"],
        },
        tableHeading: {
          type: "Heading",
          props: { text: "Orders", level: 3 },
        },
        countBadge: {
          type: "Badge",
          props: {
            text: { $template: "${/rowCount} items" },
            variant: "secondary",
          },
        },
        separator: {
          type: "Separator",
          props: { orientation: "horizontal" },
        },
        rowList: {
          type: "Card",
          props: { variant: "transparent" },
          children: ["row"],
          repeat: { source: "/rows", itemKey: "id" },
        },
        row: {
          type: "Card",
          props: { variant: "secondary" },
          children: [
            "rowId",
            "rowCustomer",
            "rowAmount",
            "rowStatus",
            "rowAction",
          ],
        },
        rowId: {
          type: "Text",
          props: {
            content: { $item: "id" },
            variant: "small",
          },
        },
        rowCustomer: {
          type: "Text",
          props: { content: { $item: "customer" } },
        },
        rowAmount: {
          type: "Text",
          props: {
            content: { $item: "amount" },
            variant: "muted",
          },
        },
        rowStatus: {
          type: "Badge",
          props: {
            text: { $item: "status" },
            variant: {
              $cond: { $item: "status", eq: "completed" },
              $then: "default",
              $else: {
                $cond: { $item: "status", eq: "pending" },
                $then: "secondary",
                $else: "destructive",
              },
            },
          },
        },
        rowAction: {
          type: "Button",
          props: { label: "View", variant: "ghost", size: "xs" },
          on: {
            press: {
              action: "setState",
              params: {
                path: "/selectedOrder",
                value: { $item: "id" },
              },
            },
          },
        },
      },
      state: {
        rowCount: 5,
        selectedOrder: null,
        rows: [
          {
            id: "1001",
            customer: "Alice Johnson",
            amount: "250.00",
            status: "completed",
          },
          {
            id: "1002",
            customer: "Bob Smith",
            amount: "89.99",
            status: "pending",
          },
          {
            id: "1003",
            customer: "Carol White",
            amount: "432.50",
            status: "completed",
          },
          {
            id: "1004",
            customer: "Dan Brown",
            amount: "67.00",
            status: "cancelled",
          },
          {
            id: "1005",
            customer: "Eve Davis",
            amount: "199.95",
            status: "pending",
          },
        ],
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 9. Form Validation
  // ---------------------------------------------------------------------------
  {
    name: "Form Validation",
    description:
      "A create-account card with validated name, email, password, and confirm-password fields. Shows a success alert on submit.",
    spec: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { title: "Create Account" },
          children: [
            "name-field",
            "email-field",
            "password-field",
            "confirm-field",
            "submit-btn",
            "success-msg",
          ],
        },
        "name-field": {
          type: "Input",
          props: {
            label: "Full Name",
            placeholder: "John Doe",
            value: { $bindState: "/form/name" },
            checks: [{ validator: "required", message: "Name is required" }],
            validateOn: "blur",
          },
        },
        "email-field": {
          type: "Input",
          props: {
            label: "Email",
            placeholder: "john@example.com",
            value: { $bindState: "/form/email" },
            checks: [
              { validator: "required", message: "Email is required" },
              { validator: "email", message: "Enter a valid email" },
            ],
            validateOn: "blur",
          },
        },
        "password-field": {
          type: "Input",
          props: {
            label: "Password",
            placeholder: "••••••••",
            type: "password",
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
        "confirm-field": {
          type: "Input",
          props: {
            label: "Confirm Password",
            placeholder: "••••••••",
            type: "password",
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
        "submit-btn": {
          type: "Button",
          props: { label: "Create Account", variant: "default" },
          on: {
            press: {
              action: "setState",
              params: { path: "/form/submitted", value: true },
              onSuccess: { set: { "/form/submitted": true } },
            },
          },
        },
        "success-msg": {
          type: "Alert",
          props: {
            title: "Account Created!",
            description: { $template: "Welcome, ${/form/name}!" },
            variant: "default",
          },
          visible: { $state: "/form/submitted", eq: true },
        },
      },
      state: {
        form: {
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          submitted: false,
        },
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 10. Watch & Cascading Selects
  // ---------------------------------------------------------------------------
  {
    name: "Watch & Cascading Selects",
    description:
      "Country and region selects demonstrating cascading watch behavior. Selecting a country populates region options and clears the previous region selection.",
    spec: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: {
            title: "Shipping Address",
            description: "Select your country and region",
          },
          children: ["country-select", "region-select", "separator", "summary"],
        },
        "country-select": {
          type: "Select",
          props: {
            label: "Country",
            placeholder: "Select a country",
            options: [
              { label: "United States", value: "us" },
              { label: "Canada", value: "ca" },
              { label: "United Kingdom", value: "uk" },
            ],
            value: { $bindState: "/form/country" },
          },
          on: {
            change: {
              action: "setState",
              params: {
                path: "/form/country",
                value: { $bindState: "/form/country" },
              },
            },
          },
          watch: {
            "/form/country": {
              action: "setState",
              params: { path: "/form/region", value: "" },
              onSuccess: {
                set: {
                  "/regions": {
                    $cond: { $state: "/form/country", eq: "us" },
                    $then: [
                      { label: "California", value: "ca" },
                      { label: "New York", value: "ny" },
                      { label: "Texas", value: "tx" },
                    ],
                    $else: {
                      $cond: { $state: "/form/country", eq: "ca" },
                      $then: [
                        { label: "Ontario", value: "on" },
                        { label: "Quebec", value: "qc" },
                        { label: "British Columbia", value: "bc" },
                      ],
                      $else: [
                        { label: "England", value: "eng" },
                        { label: "Scotland", value: "sco" },
                        { label: "Wales", value: "wal" },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        "region-select": {
          type: "Select",
          props: {
            label: "Region",
            placeholder: "Select a region",
            options: { $state: "/regions" },
            value: { $bindState: "/form/region" },
          },
          on: {
            change: {
              action: "setState",
              params: {
                path: "/form/region",
                value: { $bindState: "/form/region" },
              },
            },
          },
          visible: { $state: "/form/country" },
        },
        separator: {
          type: "Separator",
          props: { orientation: "horizontal" },
        },
        summary: {
          type: "Text",
          props: {
            content: {
              $template: "Selected: ${/form/country} — ${/form/region}",
            },
            variant: "muted",
          },
          visible: [
            { $state: "/form/country", neq: "" },
            { $state: "/form/region", neq: "" },
          ],
        },
      },
      state: {
        form: { country: "", region: "" },
        regions: [],
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 11. Dynamic Visibility with State Comparisons
  // ---------------------------------------------------------------------------
  {
    name: "Dynamic Visibility with State Comparisons",
    description:
      "A budget slider that dynamically shows/hides product cards based on price using ComparisonValue references between state paths.",
    spec: {
      root: "wrapper",
      elements: {
        wrapper: {
          type: "Card",
          props: { variant: "transparent" },
          children: [
            "heading",
            "budget-slider",
            "budget-label",
            "separator",
            "basic-card",
            "pro-card",
            "enterprise-card",
          ],
        },
        heading: {
          type: "Heading",
          props: { text: "Find a Plan in Your Budget", level: 2 },
        },
        "budget-slider": {
          type: "Slider",
          props: {
            label: "Budget",
            min: 0,
            max: 1000,
            step: 10,
            value: { $bindState: "/budget" },
          },
          on: {
            change: {
              action: "setState",
              params: {
                path: "/budget",
                value: { $bindState: "/budget" },
              },
            },
          },
        },
        "budget-label": {
          type: "Text",
          props: {
            content: { $template: "Your budget: $${/budget}" },
            variant: "muted",
          },
        },
        separator: {
          type: "Separator",
          props: { orientation: "horizontal" },
        },
        "basic-card": {
          type: "Card",
          props: {
            title: "Basic",
            description: "$99 / month",
          },
          children: ["basic-features", "basic-btn"],
          visible: { $state: "/products/0/price", lte: { $state: "/budget" } },
        },
        "basic-features": {
          type: "Text",
          props: {
            content: "5 projects, 1 GB storage, email support",
            variant: "small",
          },
        },
        "basic-btn": {
          type: "Button",
          props: { label: "Choose Basic", variant: "outline" },
          on: {
            press: {
              action: "setState",
              params: { path: "/selected", value: "basic" },
            },
          },
        },
        "pro-card": {
          type: "Card",
          props: {
            title: "Pro",
            description: "$299 / month",
            variant: "elevated",
          },
          children: ["pro-badge", "pro-features", "pro-btn"],
          visible: { $state: "/products/1/price", lte: { $state: "/budget" } },
        },
        "pro-badge": {
          type: "Badge",
          props: { text: "Best Value", variant: "default" },
        },
        "pro-features": {
          type: "Text",
          props: {
            content:
              "Unlimited projects, 50 GB storage, priority support, analytics",
            variant: "small",
          },
        },
        "pro-btn": {
          type: "Button",
          props: { label: "Choose Pro" },
          on: {
            press: {
              action: "setState",
              params: { path: "/selected", value: "pro" },
            },
          },
        },
        "enterprise-card": {
          type: "Card",
          props: {
            title: "Enterprise",
            description: "$799 / month",
          },
          children: ["enterprise-features", "enterprise-btn"],
          visible: { $state: "/products/2/price", lte: { $state: "/budget" } },
        },
        "enterprise-features": {
          type: "Text",
          props: {
            content:
              "Unlimited everything, dedicated support, custom integrations, SLA",
            variant: "small",
          },
        },
        "enterprise-btn": {
          type: "Button",
          props: { label: "Choose Enterprise", variant: "outline" },
          on: {
            press: {
              action: "setState",
              params: { path: "/selected", value: "enterprise" },
            },
          },
        },
      },
      state: {
        budget: 500,
        selected: null,
        products: [
          { name: "Basic", price: 99 },
          { name: "Pro", price: 299 },
          { name: "Enterprise", price: 799 },
        ],
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 12. Advanced Action Chaining
  // ---------------------------------------------------------------------------
  {
    name: "Advanced Action Chaining",
    description:
      "A multi-step wizard with Next/Back navigation, step visibility conditions, a confirmation dialog on final submit, and a success state.",
    spec: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { title: "Create Your Account" },
          children: ["progress", "step1", "step2", "step3", "step4"],
        },
        progress: {
          type: "Progress",
          props: {
            value: {
              $cond: { $state: "/step", eq: 1 },
              $then: 25,
              $else: {
                $cond: { $state: "/step", eq: 2 },
                $then: 50,
                $else: {
                  $cond: { $state: "/step", eq: 3 },
                  $then: 75,
                  $else: 100,
                },
              },
            },
            label: "Progress",
          },
        },
        // Step 1: Info
        step1: {
          type: "Card",
          props: {
            title: "Step 1: Your Info",
            variant: "transparent",
          },
          children: ["s1-name", "s1-email", "s1-next"],
          visible: { $state: "/step", eq: 1 },
        },
        "s1-name": {
          type: "Input",
          props: {
            label: "Full Name",
            placeholder: "Jane Doe",
            value: { $bindState: "/info/name" },
          },
          on: {
            change: {
              action: "setState",
              params: {
                path: "/info/name",
                value: { $bindState: "/info/name" },
              },
            },
          },
        },
        "s1-email": {
          type: "Input",
          props: {
            label: "Email",
            placeholder: "jane@example.com",
            type: "email",
            value: { $bindState: "/info/email" },
          },
          on: {
            change: {
              action: "setState",
              params: {
                path: "/info/email",
                value: { $bindState: "/info/email" },
              },
            },
          },
        },
        "s1-next": {
          type: "Button",
          props: { label: "Next" },
          on: {
            press: {
              action: "setState",
              params: { path: "/step", value: 2 },
              onSuccess: { set: { "/step": 2 } },
            },
          },
        },
        // Step 2: Preferences
        step2: {
          type: "Card",
          props: {
            title: "Step 2: Preferences",
            variant: "transparent",
          },
          children: ["s2-newsletter", "s2-theme", "s2-back", "s2-next"],
          visible: { $state: "/step", eq: 2 },
        },
        "s2-newsletter": {
          type: "Switch",
          props: {
            label: "Subscribe to newsletter",
            checked: { $bindState: "/prefs/newsletter" },
          },
          on: {
            change: {
              action: "setState",
              params: {
                path: "/prefs/newsletter",
                value: { $bindState: "/prefs/newsletter" },
              },
            },
          },
        },
        "s2-theme": {
          type: "RadioGroup",
          props: {
            label: "Preferred theme",
            options: [
              { label: "Light", value: "light" },
              { label: "Dark", value: "dark" },
              { label: "System", value: "system" },
            ],
            value: { $bindState: "/prefs/theme" },
          },
          on: {
            change: {
              action: "setState",
              params: {
                path: "/prefs/theme",
                value: { $bindState: "/prefs/theme" },
              },
            },
          },
        },
        "s2-back": {
          type: "Button",
          props: { label: "Back", variant: "outline" },
          on: {
            press: {
              action: "setState",
              params: { path: "/step", value: 1 },
              onSuccess: { set: { "/step": 1 } },
            },
          },
        },
        "s2-next": {
          type: "Button",
          props: { label: "Next" },
          on: {
            press: {
              action: "setState",
              params: { path: "/step", value: 3 },
              onSuccess: { set: { "/step": 3 } },
            },
          },
        },
        // Step 3: Confirmation
        step3: {
          type: "Card",
          props: {
            title: "Step 3: Review & Submit",
            variant: "transparent",
          },
          children: [
            "s3-name-label",
            "s3-email-label",
            "s3-theme-label",
            "s3-newsletter-label",
            "s3-back",
            "s3-submit",
          ],
          visible: { $state: "/step", eq: 3 },
        },
        "s3-name-label": {
          type: "Text",
          props: {
            content: { $template: "Name: ${/info/name}" },
          },
        },
        "s3-email-label": {
          type: "Text",
          props: {
            content: { $template: "Email: ${/info/email}" },
          },
        },
        "s3-theme-label": {
          type: "Text",
          props: {
            content: { $template: "Theme: ${/prefs/theme}" },
          },
        },
        "s3-newsletter-label": {
          type: "Text",
          props: {
            content: {
              $cond: { $state: "/prefs/newsletter", eq: true },
              $then: "Newsletter: Subscribed",
              $else: "Newsletter: Not subscribed",
            },
          },
        },
        "s3-back": {
          type: "Button",
          props: { label: "Back", variant: "outline" },
          on: {
            press: {
              action: "setState",
              params: { path: "/step", value: 2 },
              onSuccess: { set: { "/step": 2 } },
            },
          },
        },
        "s3-submit": {
          type: "Button",
          props: { label: "Submit" },
          on: {
            press: {
              action: "setState",
              params: { path: "/submitted", value: true },
              confirm: {
                title: "Submit?",
                message: "This will create your account.",
              },
              onSuccess: { set: { "/step": 4, "/submitted": true } },
            },
          },
        },
        // Step 4: Success
        step4: {
          type: "Card",
          props: { variant: "transparent" },
          children: ["s4-alert"],
          visible: { $state: "/step", eq: 4 },
        },
        "s4-alert": {
          type: "Alert",
          props: {
            title: "Account Created!",
            description: {
              $template: "Welcome, ${/info/name}! Your account is ready.",
            },
            variant: "default",
          },
        },
      },
      state: {
        step: 1,
        submitted: false,
        info: { name: "", email: "" },
        prefs: { newsletter: true, theme: "light" },
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 13. Repeat with Item Bindings
  // ---------------------------------------------------------------------------
  {
    name: "Repeat with Item Bindings",
    description:
      "An editable task list with priority levels, using repeat blocks with item bindings, pushState to add tasks, and removeState to delete them.",
    spec: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { title: "Task Manager" },
          children: ["new-task-input", "add-btn", "separator", "task-list"],
        },
        "new-task-input": {
          type: "Input",
          props: {
            placeholder: "Enter a new task...",
            value: { $bindState: "/newTask" },
          },
          on: {
            change: {
              action: "setState",
              params: {
                path: "/newTask",
                value: { $bindState: "/newTask" },
              },
            },
          },
        },
        "add-btn": {
          type: "Button",
          props: { label: "Add Task", variant: "default", size: "sm" },
          on: {
            press: {
              action: "pushState",
              params: {
                path: "/tasks",
                value: {
                  id: { $template: "task-${/nextId}" },
                  title: { $state: "/newTask" },
                  done: false,
                  priority: "medium",
                },
              },
              onSuccess: {
                set: { "/newTask": "", "/nextId": { $state: "/nextId" } },
              },
            },
          },
        },
        separator: {
          type: "Separator",
          props: { orientation: "horizontal" },
        },
        "task-list": {
          type: "Card",
          props: { variant: "transparent" },
          children: ["task-row"],
          repeat: { source: "/tasks", itemKey: "id" },
        },
        "task-row": {
          type: "Card",
          props: { variant: "secondary" },
          children: [
            "task-done",
            "task-title",
            "task-urgent-badge",
            "task-priority",
            "task-remove",
          ],
        },
        "task-done": {
          type: "Checkbox",
          props: { checked: { $bindItem: "done" } },
        },
        "task-title": {
          type: "Text",
          props: {
            content: { $item: "title" },
            variant: {
              $cond: { $item: "done" },
              $then: "muted",
              $else: "body",
            },
          },
        },
        "task-urgent-badge": {
          type: "Badge",
          props: { text: "Urgent", variant: "destructive" },
          visible: { $item: "priority", eq: "high" },
        },
        "task-priority": {
          type: "Select",
          props: {
            placeholder: "Priority",
            options: [
              { label: "Low", value: "low" },
              { label: "Medium", value: "medium" },
              { label: "High", value: "high" },
            ],
            value: { $bindItem: "priority" },
          },
        },
        "task-remove": {
          type: "Button",
          props: { label: "Remove", variant: "ghost", size: "xs" },
          on: {
            press: {
              action: "removeState",
              params: { path: "/tasks", index: { $index: true } },
            },
          },
        },
      },
      state: {
        newTask: "",
        nextId: 3,
        tasks: [
          {
            id: "1",
            title: "Design mockups",
            done: false,
            priority: "high",
          },
          {
            id: "2",
            title: "Write tests",
            done: true,
            priority: "medium",
          },
        ],
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 14. Cascading Selects with Watch
  // ---------------------------------------------------------------------------
  {
    name: "Cascading Selects with Watch",
    description:
      "Two linked selects where changing the country resets the city. Demonstrates the watch feature for reactive state dependencies.",
    spec: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { title: "Shipping Address" },
          children: ["countrySelect", "citySelect", "result"],
        },
        countrySelect: {
          type: "Select",
          props: {
            label: "Country",
            placeholder: "Select a country",
            options: [
              { label: "United States", value: "us" },
              { label: "United Kingdom", value: "uk" },
              { label: "Canada", value: "ca" },
            ],
            value: { $bindState: "/country" },
          },
          watch: {
            "/country": [
              {
                action: "setState",
                params: { path: "/city", value: "" },
              },
            ],
          },
        },
        citySelect: {
          type: "Select",
          props: {
            label: "City",
            placeholder: "Select a city",
            options: [
              { label: "New York", value: "ny" },
              { label: "Los Angeles", value: "la" },
              { label: "London", value: "london" },
              { label: "Manchester", value: "manchester" },
              { label: "Toronto", value: "toronto" },
              { label: "Vancouver", value: "vancouver" },
            ],
            value: { $bindState: "/city" },
          },
          visible: { $state: "/country", neq: "" },
        },
        result: {
          type: "Text",
          props: {
            text: { $template: "Shipping to: ${/city}, ${/country}" },
          },
          visible: {
            $and: [
              { $state: "/country", neq: "" },
              { $state: "/city", neq: "" },
            ],
          },
        },
      },
      state: {
        country: "",
        city: "",
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 15. Multi-Action Form Submit
  // ---------------------------------------------------------------------------
  {
    name: "Multi-Action Form Submit",
    description:
      "A contact form where the submit button fires multiple actions simultaneously. Demonstrates array action bindings.",
    spec: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { title: "Contact Us" },
          children: ["emailInput", "messageInput", "submitBtn", "status"],
        },
        emailInput: {
          type: "Input",
          props: {
            label: "Email",
            placeholder: "your@email.com",
            value: { $bindState: "/email" },
          },
        },
        messageInput: {
          type: "Textarea",
          props: {
            label: "Message",
            placeholder: "How can we help?",
            value: { $bindState: "/message" },
          },
        },
        submitBtn: {
          type: "Button",
          props: {
            label: "Send Message",
            disabled: { $state: "/submitted" },
          },
          on: {
            press: [
              {
                action: "setState",
                params: { path: "/submitted", value: true },
              },
              {
                action: "setState",
                params: { path: "/email", value: "" },
              },
              {
                action: "setState",
                params: { path: "/message", value: "" },
              },
            ],
          },
        },
        status: {
          type: "Alert",
          props: {
            title: "Message sent!",
            description: "We'll get back to you soon.",
          },
          visible: { $state: "/submitted", eq: true },
        },
      },
      state: {
        email: "",
        message: "",
        submitted: false,
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 16. Destructive Delete Confirmation
  // ---------------------------------------------------------------------------
  {
    name: "Destructive Delete Confirmation",
    description:
      "A list with delete buttons that require confirmation before removing items. Demonstrates the destructive confirm variant.",
    spec: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { title: "Team Members" },
          children: ["memberList"],
        },
        memberList: {
          type: "Card",
          props: {},
          children: ["memberName", "memberRole", "deleteBtn"],
          repeat: { source: "/members" },
        },
        memberName: {
          type: "Heading",
          props: { text: { $item: "name" }, level: 4 },
        },
        memberRole: {
          type: "Text",
          props: { text: { $item: "role" } },
        },
        deleteBtn: {
          type: "Button",
          props: { label: "Remove", variant: "outline" },
          on: {
            press: {
              action: "removeState",
              params: { path: "/members", index: { $index: true } },
              confirm: {
                title: "Remove team member?",
                message: "This action cannot be undone.",
                confirmLabel: "Remove",
                cancelLabel: "Keep",
                variant: "destructive",
              },
            },
          },
        },
      },
      state: {
        members: [
          { name: "Alice Chen", role: "Engineering Lead" },
          { name: "Bob Smith", role: "Designer" },
          { name: "Carol Williams", role: "Product Manager" },
          { name: "Dan Johnson", role: "Developer" },
        ],
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 17. Live Search with Watch
  // ---------------------------------------------------------------------------
  {
    name: "Live Search with Watch",
    description:
      "A search input that reactively shows a searching indicator as you type. Demonstrates watch for reactive state updates.",
    spec: {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { title: "Search Products" },
          children: ["searchInput", "searchStatus", "results"],
        },
        searchInput: {
          type: "Input",
          props: {
            label: "Search",
            placeholder: "Type to search...",
            value: { $bindState: "/query" },
          },
          watch: {
            "/query": {
              action: "setState",
              params: { path: "/hasSearched", value: true },
            },
          },
        },
        searchStatus: {
          type: "Text",
          props: { text: "Showing all products" },
          visible: { $state: "/hasSearched", eq: false },
        },
        results: {
          type: "Card",
          props: {},
          children: ["productName", "productPrice"],
          repeat: { source: "/products" },
        },
        productName: {
          type: "Heading",
          props: { text: { $item: "name" }, level: 4 },
        },
        productPrice: {
          type: "Text",
          props: { text: { $item: "price" } },
        },
      },
      state: {
        query: "",
        hasSearched: false,
        products: [
          { name: "Wireless Headphones", price: "$79.99" },
          { name: "Bluetooth Speaker", price: "$49.99" },
          { name: "USB-C Hub", price: "$39.99" },
        ],
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 18. AI-Generated Dashboard
  // ---------------------------------------------------------------------------
  {
    name: "AI-Generated Dashboard",
    description:
      "A dashboard layout typical of AI-generated interfaces. Try the 'Simulate Stream' button to see how AI would build this progressively.",
    spec: {
      root: "dashboard",
      elements: {
        dashboard: {
          type: "Card",
          props: { title: "Sales Dashboard" },
          children: ["statsRow", "progressSection", "recentOrders"],
        },
        statsRow: {
          type: "Card",
          props: {},
          children: [
            "statRevenue",
            "statOrders",
            "statCustomers",
            "statConversion",
          ],
        },
        statRevenue: {
          type: "Card",
          props: {},
          children: ["revenueLabel", "revenueValue"],
        },
        revenueLabel: {
          type: "Text",
          props: { text: "Total Revenue" },
        },
        revenueValue: {
          type: "Heading",
          props: { text: { $state: "/stats/revenue" }, level: 3 },
        },
        statOrders: {
          type: "Card",
          props: {},
          children: ["ordersLabel", "ordersValue"],
        },
        ordersLabel: {
          type: "Text",
          props: { text: "Orders" },
        },
        ordersValue: {
          type: "Heading",
          props: { text: { $state: "/stats/orders" }, level: 3 },
        },
        statCustomers: {
          type: "Card",
          props: {},
          children: ["customersLabel", "customersValue"],
        },
        customersLabel: {
          type: "Text",
          props: { text: "Customers" },
        },
        customersValue: {
          type: "Heading",
          props: { text: { $state: "/stats/customers" }, level: 3 },
        },
        statConversion: {
          type: "Card",
          props: {},
          children: ["conversionLabel", "conversionValue"],
        },
        conversionLabel: {
          type: "Text",
          props: { text: "Conversion Rate" },
        },
        conversionValue: {
          type: "Heading",
          props: { text: { $state: "/stats/conversion" }, level: 3 },
        },
        progressSection: {
          type: "Card",
          props: {},
          children: ["progressTitle", "progressBar", "progressText"],
        },
        progressTitle: {
          type: "Heading",
          props: { text: "Monthly Target", level: 4 },
        },
        progressBar: {
          type: "Progress",
          props: { value: { $state: "/target/progress" } },
        },
        progressText: {
          type: "Text",
          props: {
            text: {
              $template: "${/target/progress}% of ${/target/goal} goal reached",
            },
          },
        },
        recentOrders: {
          type: "Card",
          props: {},
          children: ["ordersTitle", "orderItem"],
        },
        ordersTitle: {
          type: "Heading",
          props: { text: "Recent Orders", level: 4 },
        },
        orderItem: {
          type: "Card",
          props: {},
          children: ["orderCustomer", "orderAmount", "orderStatus"],
          repeat: { source: "/recentOrders" },
        },
        orderCustomer: {
          type: "Text",
          props: { text: { $item: "customer" } },
        },
        orderAmount: {
          type: "Text",
          props: { text: { $item: "amount" } },
        },
        orderStatus: {
          type: "Badge",
          props: {
            text: { $item: "status" },
          },
        },
      },
      state: {
        stats: {
          revenue: "$48,250",
          orders: "384",
          customers: "1,429",
          conversion: "3.2%",
        },
        target: {
          progress: 72,
          goal: "$65,000",
        },
        recentOrders: [
          { customer: "Acme Corp", amount: "$1,250", status: "Completed" },
          {
            customer: "TechStart Inc",
            amount: "$890",
            status: "Processing",
          },
          {
            customer: "Design Studio",
            amount: "$2,100",
            status: "Completed",
          },
          {
            customer: "DataFlow Labs",
            amount: "$450",
            status: "Pending",
          },
        ],
      },
    },
  },
];
