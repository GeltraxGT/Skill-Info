import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { loadConfig } from "./config.js";
import { add } from "./add.js";
import { banner } from "./utils.js";
import { verbose } from "./verbose.js";
import { PrototyperError } from "./errors.js";
import { preFlightAdd } from "./preflights/preflight-add.js";
import { isSafeTarget } from "./safe-path.js";
import { isRichTerminal } from "./ui/renderer.js";
import { renderBox } from "./ui/widgets/box.js";
import {
  renderProgressSteps,
  type ProgressStep,
} from "./ui/widgets/progress-steps.js";
import { isBunRuntime } from "./ui/renderer.js";

// ---------------------------------------------------------------------------
// Template definitions
// ---------------------------------------------------------------------------

export interface ScaffoldTemplate {
  name: string;
  description: string;
  components: string[];
  /** Relative path from project root where the page file will be written */
  outputPath: string;
  /** TSX source code for the page */
  source: string;
}

const TEMPLATES: Record<string, ScaffoldTemplate> = {
  "form-page": {
    name: "form-page",
    description:
      "A settings/contact form page with 5 fields, submit handler, and toast on success",
    components: [
      "button",
      "card",
      "field",
      "text-field",
      "select",
      "checkbox",
      "switch",
      "toast",
    ],
    outputPath: "app/form-demo/page.tsx",
    source: `"use client";

import { useState } from "react";
import { Button } from "@/components/proto/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/proto/card";
import { Field, FieldLabel, FieldDescription } from "@/components/proto/field";
import { TextField, TextFieldInput } from "@/components/proto/text-field";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/proto/select";
import { Checkbox } from "@/components/proto/checkbox";
import { Switch } from "@/components/proto/switch";
import { toast, Toaster } from "@/components/proto/toast";

export default function FormDemoPage() {
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    // Simulate async submission
    await new Promise((r) => setTimeout(r, 1000));
    setPending(false);
    toast.success("Form submitted successfully!");
  }

  return (
    <div className="mx-auto max-w-2xl py-10 px-4">
      <Toaster />
      <Card>
        <CardHeader>
          <CardTitle>Contact Form</CardTitle>
          <CardDescription>Fill in the details below and we will get back to you.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Field>
              <FieldLabel>Full Name</FieldLabel>
              <TextField>
                <TextFieldInput placeholder="Jane Doe" required />
              </TextField>
            </Field>

            <Field>
              <FieldLabel>Email</FieldLabel>
              <TextField>
                <TextFieldInput type="email" placeholder="jane@example.com" required />
              </TextField>
            </Field>

            <Field>
              <FieldLabel>Subject</FieldLabel>
              <FieldDescription>What is this regarding?</FieldDescription>
              <Select defaultValue="general">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General Inquiry</SelectItem>
                  <SelectItem value="support">Support</SelectItem>
                  <SelectItem value="feedback">Feedback</SelectItem>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel>Message</FieldLabel>
              <TextField>
                <TextFieldInput placeholder="Your message..." required />
              </TextField>
            </Field>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm">
                <Checkbox />
                Subscribe to updates
              </label>
              <label className="flex items-center gap-2 text-sm">
                <Switch />
                Priority
              </label>
            </div>

            <Button type="submit" disabled={pending} className="w-full">
              {pending ? "Submitting..." : "Submit"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
`,
  },
  dashboard: {
    name: "dashboard",
    description:
      "A dashboard overview page with metric cards, activity list, and tabbed sections",
    components: [
      "button",
      "card",
      "badge",
      "progress",
      "meter",
      "tabs",
      "avatar",
      "separator",
    ],
    outputPath: "app/dashboard/page.tsx",
    source: `"use client";

import { Button } from "@/components/proto/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/proto/card";
import { Badge } from "@/components/proto/badge";
import { Progress, ProgressTrack, ProgressIndicator } from "@/components/proto/progress";
import { Meter, MeterTrack, MeterIndicator } from "@/components/proto/meter";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/proto/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/proto/avatar";
import { Separator } from "@/components/proto/separator";

const metrics = [
  { title: "Total Revenue", value: "$45,231", change: "+20.1%", status: "up" as const },
  { title: "Subscriptions", value: "2,350", change: "+180", status: "up" as const },
  { title: "Active Users", value: "1,247", change: "-3.2%", status: "down" as const },
  { title: "Conversion", value: "12.5%", change: "+2.1%", status: "up" as const },
];

const recentActivity = [
  { name: "Alice Johnson", action: "Completed onboarding", time: "2m ago", initials: "AJ" },
  { name: "Bob Smith", action: "Upgraded to Pro", time: "15m ago", initials: "BS" },
  { name: "Carol Davis", action: "Submitted a ticket", time: "1h ago", initials: "CD" },
  { name: "Dan Lee", action: "Joined the team", time: "3h ago", initials: "DL" },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl py-10 px-4 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <Button>Download Report</Button>
      </div>

      {/* Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <Card key={m.title}>
            <CardHeader className="pb-2">
              <CardDescription>{m.title}</CardDescription>
              <CardTitle className="text-2xl">{m.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant={m.status === "up" ? "default" : "destructive"}>
                {m.change}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Progress & Meter */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quarterly Goal</CardTitle>
            <CardDescription>73% complete</CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={73}>
              <ProgressTrack>
                <ProgressIndicator />
              </ProgressTrack>
            </Progress>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Server Load</CardTitle>
            <CardDescription>Current utilization</CardDescription>
          </CardHeader>
          <CardContent>
            <Meter value={42}>
              <MeterTrack>
                <MeterIndicator />
              </MeterTrack>
            </Meter>
          </CardContent>
        </Card>
      </div>

      <Separator />

      {/* Tabbed Sections */}
      <Tabs defaultValue="activity">
        <TabsList>
          <TabsTrigger value="activity">Recent Activity</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
        <TabsContent value="activity" className="space-y-4 pt-4">
          {recentActivity.map((item) => (
            <div key={item.name} className="flex items-center gap-4">
              <Avatar>
                <AvatarFallback>{item.initials}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.action}</p>
              </div>
              <span className="text-xs text-muted-foreground">{item.time}</span>
            </div>
          ))}
        </TabsContent>
        <TabsContent value="analytics" className="pt-4">
          <p className="text-muted-foreground">Analytics coming soon.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
`,
  },
  settings: {
    name: "settings",
    description:
      "A user settings page with tabbed sections for profile, notifications, and appearance",
    components: [
      "button",
      "card",
      "tabs",
      "field",
      "text-field",
      "switch",
      "radio-group",
      "select",
      "dialog",
      "toast",
    ],
    outputPath: "app/settings/page.tsx",
    source: `"use client";

import { useState } from "react";
import { Button } from "@/components/proto/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/proto/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/proto/tabs";
import { Field, FieldLabel, FieldDescription } from "@/components/proto/field";
import { TextField, TextFieldInput } from "@/components/proto/text-field";
import { Switch } from "@/components/proto/switch";
import { RadioGroup, RadioGroupItem } from "@/components/proto/radio-group";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/proto/select";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/proto/dialog";
import { toast, Toaster } from "@/components/proto/toast";

export default function SettingsPage() {
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    toast.success("Settings saved!");
  }

  return (
    <div className="mx-auto max-w-3xl py-10 px-4 space-y-6">
      <Toaster />
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Settings</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Reset All</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reset Settings</DialogTitle>
              <DialogDescription>
                This will restore all settings to their default values. This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button variant="destructive">Reset</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
              <CardDescription>Manage your public profile information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Field>
                <FieldLabel>Display Name</FieldLabel>
                <TextField>
                  <TextFieldInput placeholder="Your name" />
                </TextField>
              </Field>
              <Field>
                <FieldLabel>Email</FieldLabel>
                <FieldDescription>This is used for account notifications.</FieldDescription>
                <TextField>
                  <TextFieldInput type="email" placeholder="you@example.com" />
                </TextField>
              </Field>
              <Field>
                <FieldLabel>Bio</FieldLabel>
                <TextField>
                  <TextFieldInput placeholder="A short bio..." />
                </TextField>
              </Field>
              <Button onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : "Save Profile"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Choose what you want to be notified about.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive emails for important updates.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Push Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive push notifications in your browser.</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Marketing Emails</p>
                  <p className="text-sm text-muted-foreground">Receive emails about new features and tips.</p>
                </div>
                <Switch />
              </div>
              <Button onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : "Save Preferences"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize how the app looks.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Field>
                <FieldLabel>Theme</FieldLabel>
                <RadioGroup defaultValue="system">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="light" id="light" />
                    <label htmlFor="light" className="text-sm">Light</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="dark" id="dark" />
                    <label htmlFor="dark" className="text-sm">Dark</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="system" id="system" />
                    <label htmlFor="system" className="text-sm">System</label>
                  </div>
                </RadioGroup>
              </Field>
              <Field>
                <FieldLabel>Font Size</FieldLabel>
                <Select defaultValue="medium">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Small</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="large">Large</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Button onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : "Save Appearance"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
`,
  },
};

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/** Get all available templates (for testing and listing) */
export function getTemplates(): Record<string, ScaffoldTemplate> {
  return TEMPLATES;
}

/** Get a single template by name */
export function getTemplate(name: string): ScaffoldTemplate | undefined {
  return TEMPLATES[name];
}

/**
 * Scaffold a page from a template.
 *
 * Flow:
 * 1. Validate template exists
 * 2. Preflight checks (config exists)
 * 3. Determine which components are already installed
 * 4. Install missing components via `add`
 * 5. Write the page file
 * 6. Print success + next steps
 */
export async function scaffold(
  template: string,
  options: { output?: string; json?: boolean } = {},
): Promise<void> {
  const cwd = process.cwd();

  // --- No template: list mode ---
  if (!template) {
    if (options.json) {
      const list = Object.values(TEMPLATES).map((t) => ({
        name: t.name,
        description: t.description,
        components: t.components,
        outputPath: t.outputPath,
      }));
      console.log(JSON.stringify({ templates: list }, null, 2));
      return;
    }

    p.intro(banner("Scaffold"));
    p.log.message("Available templates:\n");
    for (const t of Object.values(TEMPLATES)) {
      p.log.message(`  ${pc.cyan(t.name.padEnd(14))} ${pc.dim(t.description)}`);
      p.log.message(
        `  ${" ".repeat(14)} Components: ${pc.dim(t.components.join(", "))}`,
      );
      p.log.message("");
    }
    p.log.info(`Usage: ${pc.cyan("prototyper-ui scaffold <template>")}`);
    p.outro("");
    return;
  }

  // --- Validate template name ---
  const tmpl = TEMPLATES[template];
  if (!tmpl) {
    const available = Object.keys(TEMPLATES).join(", ");
    if (options.json) {
      console.log(
        JSON.stringify({
          error: `Unknown template: "${template}"`,
          available: Object.keys(TEMPLATES),
        }),
      );
      return;
    }
    throw new PrototyperError(
      `Unknown template: "${template}"`,
      "UNKNOWN_TEMPLATE",
      { template, available: Object.keys(TEMPLATES) },
      `Available templates: ${available}`,
    );
  }

  // --- JSON mode ---
  if (options.json) {
    return scaffoldJson(cwd, tmpl, options);
  }

  // --- Preflight checks ---
  const preflight = await preFlightAdd(cwd);
  if (preflight.errors.MISSING_DIR) {
    throw new PrototyperError(
      "No package.json found in this directory",
      "MISSING_DIR",
      { cwd },
      "Run `npm init` first, or change to a project directory.",
    );
  }
  if (preflight.errors.MISSING_CONFIG) {
    throw new PrototyperError(
      "No prototyper.json found",
      "MISSING_CONFIG",
      { cwd },
      "Run `bunx @prototyperco/cli init` first.",
    );
  }
  if (preflight.errors.INVALID_CONFIG) {
    throw new PrototyperError(
      "prototyper.json is invalid or cannot be parsed",
      "INVALID_CONFIG",
      { cwd },
      "Check prototyper.json for syntax errors, or run `bunx @prototyperco/cli init --force` to regenerate.",
    );
  }

  const config = loadConfig(cwd);
  if (!config) {
    throw new PrototyperError(
      "No prototyper.json found",
      "MISSING_CONFIG",
      { cwd },
      "Run `bunx @prototyperco/cli init` first.",
    );
  }

  p.intro(banner(`Scaffold: ${tmpl.name}`));

  // --- Rich template info ---
  const useRich = isRichTerminal();
  const useTUI = useRich && isBunRuntime();
  if (useRich) {
    p.log.message(
      renderBox(tmpl.name, [
        tmpl.description,
        "",
        `Components: ${tmpl.components.join(", ")}`,
        `Output:     ${tmpl.outputPath}`,
      ]),
    );
  }

  // --- Progress tracking ---
  const scaffoldSteps: ProgressStep[] = [
    { label: "Check installed components", status: "active" },
    { label: "Install missing components", status: "pending" },
    { label: "Write page file", status: "pending" },
  ];
  const showScaffoldProgress = () => {
    if (useRich) {
      p.log.message(renderProgressSteps(scaffoldSteps));
    }
  };
  showScaffoldProgress();

  // --- Check which components are already installed ---
  const installedDir = config.protoDir;
  const installed = getInstalledComponents(installedDir);
  const missing = tmpl.components.filter((c) => !installed.has(c));

  verbose("scaffold", `Template: ${tmpl.name}`);
  verbose("scaffold", `Installed: ${[...installed].join(", ") || "none"}`);
  verbose("scaffold", `Missing: ${missing.join(", ") || "none"}`);

  // Step 1 done
  scaffoldSteps[0].status = "done";
  scaffoldSteps[1].status = "active";
  showScaffoldProgress();

  if (missing.length > 0) {
    p.log.info(
      `Installing ${missing.length} missing component${missing.length === 1 ? "" : "s"}: ${pc.cyan(missing.join(", "))}`,
    );
    await add(missing, { force: true, json: false });
  } else {
    p.log.success("All required components already installed.");
  }

  // Step 2 done
  scaffoldSteps[1].status = missing.length > 0 ? "done" : "done";
  scaffoldSteps[2].status = "active";
  showScaffoldProgress();

  // --- Write the page file ---
  const outputPath = options.output
    ? path.resolve(cwd, options.output)
    : path.resolve(cwd, tmpl.outputPath);

  // Safety check
  const relOutput = path.relative(cwd, outputPath);
  if (!isSafeTarget(relOutput, cwd)) {
    throw new PrototyperError(
      `Unsafe output path: "${relOutput}"`,
      "UNSAFE_PATH",
      { outputPath: relOutput },
      "Output path must be within the project directory.",
    );
  }

  // Check if file already exists
  if (fs.existsSync(outputPath)) {
    const overwrite = await p.confirm({
      message: `${relOutput} already exists. Overwrite?`,
      initialValue: false,
    });
    if (p.isCancel(overwrite) || !overwrite) {
      p.cancel("Cancelled.");
      return;
    }
  }

  const dir = path.dirname(outputPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(outputPath, tmpl.source, "utf-8");
  p.log.success(`Created ${pc.cyan(relOutput)}`);

  // Step 3 done
  scaffoldSteps[2].status = "done";
  showScaffoldProgress();

  // --- Next steps ---
  const route = `/${path
    .relative(path.join(cwd, "app"), outputPath)
    .replace(/\/page\.tsx$/, "")
    .replace(/\\/g, "/")}`;
  if (useRich) {
    p.log.message(
      renderBox(
        "Next steps",
        [`Start your dev server and visit:`, `  ${route}`],
        { borderColor: "\x1b[38;2;34;197;94m" },
      ),
    );
  } else {
    p.note(`Start your dev server and visit:\n${pc.cyan(route)}`, "Next steps");
  }

  p.outro("Done!");
}

// ---------------------------------------------------------------------------
// JSON mode
// ---------------------------------------------------------------------------

async function scaffoldJson(
  cwd: string,
  tmpl: ScaffoldTemplate,
  options: { output?: string },
): Promise<void> {
  const config = loadConfig(cwd);
  if (!config) {
    console.log(
      JSON.stringify({
        error: "No prototyper.json found",
        code: "MISSING_CONFIG",
      }),
    );
    return;
  }

  // Determine which are installed
  const installed = getInstalledComponents(config.protoDir);
  const missing = tmpl.components.filter((c) => !installed.has(c));

  // Install missing via add in JSON mode
  if (missing.length > 0) {
    await add(missing, { force: true, json: true });
  }

  // Write page
  const outputPath = options.output
    ? path.resolve(cwd, options.output)
    : path.resolve(cwd, tmpl.outputPath);

  const dir = path.dirname(outputPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(outputPath, tmpl.source, "utf-8");

  console.log(
    JSON.stringify(
      {
        template: tmpl.name,
        components: tmpl.components,
        installed: missing,
        alreadyInstalled: tmpl.components.filter((c) => installed.has(c)),
        outputPath: path.relative(cwd, outputPath),
      },
      null,
      2,
    ),
  );
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getInstalledComponents(dir: string): Set<string> {
  if (!fs.existsSync(dir)) return new Set();
  try {
    return new Set(
      fs
        .readdirSync(dir)
        .filter((f) => f.endsWith(".tsx"))
        .map((f) => f.replace(/\.tsx$/, "")),
    );
  } catch {
    return new Set();
  }
}
