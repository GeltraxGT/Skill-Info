"use client";

import { useState, useMemo } from "react";
import { Suspense } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Index } from "@/registry/__registry__";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

type ExampleEntry = string | { name: string; span?: 2 | 3 };

function normalizeExample(entry: ExampleEntry) {
  if (typeof entry === "string") return { name: entry, span: 1 as const };
  return { name: entry.name, span: entry.span ?? (1 as const) };
}

const components: {
  name: string;
  slug: string;
  examples: ExampleEntry[];
}[] = [
  /* ---- Actions ---- */
  {
    name: "Button",
    slug: "button",
    examples: [
      "button-demo",
      "button-secondary",
      "button-destructive",
      "button-outline",
      "button-ghost",
      "button-link",
      "button-icon",
      "button-with-icon",
      "button-loading",
      "button-press",
    ],
  },
  {
    name: "Toggle",
    slug: "toggle",
    examples: [
      "toggle-demo",
      "toggle-outline",
      "toggle-sm",
      "toggle-lg",
      "toggle-with-text",
      "toggle-disabled",
    ],
  },
  {
    name: "Toggle Group",
    slug: "toggle-group",
    examples: [
      "toggle-group-demo",
      "toggle-group-outline",
      "toggle-group-multiple",
      "toggle-group-sm",
      "toggle-group-lg",
      "toggle-group-vertical",
      "toggle-group-disabled",
    ],
  },
  {
    name: "Toolbar",
    slug: "toolbar",
    examples: [{ name: "toolbar-demo", span: 2 }, "toolbar-vertical"],
  },
  {
    name: "Segmented Control",
    slug: "segmented-control",
    examples: ["segmented-control-demo", "segmented-control-small"],
  },
  /* ---- Navigation ---- */
  {
    name: "Navigation Menu",
    slug: "navigation-menu",
    examples: [{ name: "navigation-menu-demo", span: 3 }],
  },
  {
    name: "Tabs",
    slug: "tabs",
    examples: [
      { name: "tabs-demo", span: 3 },
      { name: "tabs-dynamic", span: 3 },
      { name: "tabs-vertical", span: 3 },
      { name: "tabs-disabled", span: 3 },
      { name: "tabs-disabled-items", span: 3 },
      { name: "tabs-focus", span: 3 },
    ],
  },
  /* ---- Layout ---- */
  {
    name: "Accordion",
    slug: "accordion",
    examples: [
      { name: "accordion-demo", span: 3 },
      { name: "accordion-disabled", span: 3 },
    ],
  },
  {
    name: "Collapsible",
    slug: "collapsible",
    examples: [{ name: "collapsible-demo", span: 2 }, "collapsible-disabled"],
  },
  {
    name: "Scroll Area",
    slug: "scroll-area",
    examples: ["scroll-area-demo"],
  },
  {
    name: "Card",
    slug: "card",
    examples: [
      "card-demo",
      "card-elevated",
      "card-interactive",
      { name: "card-with-form", span: 2 },
    ],
  },
  {
    name: "Separator",
    slug: "separator",
    examples: ["separator-demo"],
  },
  /* ---- Data Display ---- */
  {
    name: "Avatar",
    slug: "avatar",
    examples: ["avatar-demo", "avatar-fallback"],
  },
  /* ---- Forms ---- */
  {
    name: "Input",
    slug: "input",
    examples: ["input-demo"],
  },
  {
    name: "Input Group",
    slug: "input-group",
    examples: [{ name: "input-group-demo", span: 2 }],
  },
  {
    name: "Textarea",
    slug: "textarea",
    examples: ["textarea-demo"],
  },
  {
    name: "Label",
    slug: "label",
    examples: ["label-demo", "label-with-input"],
  },
  {
    name: "Field",
    slug: "field",
    examples: [
      "field-demo",
      "field-required",
      "field-error",
      "field-horizontal",
      "field-with-select",
      "field-with-checkbox",
      { name: "field-group", span: 2 },
      { name: "field-fieldset", span: 3 },
    ],
  },
  {
    name: "Autocomplete",
    slug: "autocomplete",
    examples: [
      "autocomplete-demo",
      "autocomplete-modes",
      "autocomplete-sections",
      "autocomplete-trigger",
      "autocomplete-disabled",
    ],
  },
  {
    name: "Checkbox",
    slug: "checkbox",
    examples: [
      "checkbox-demo",
      "checkbox-disabled",
      "checkbox-indeterminate",
      "checkbox-readonly",
      "checkbox-validation",
    ],
  },
  {
    name: "Checkbox Group",
    slug: "checkbox-group",
    examples: [
      "checkbox-group-demo",
      "checkbox-group-parent",
      "checkbox-group-controlled",
      "checkbox-group-disabled",
    ],
  },
  {
    name: "Color Picker",
    slug: "color-picker",
    examples: [
      "color-picker-demo",
      "color-picker-swatches",
      "color-picker-alpha",
      "color-picker-inline",
      "color-picker-form",
      "color-picker-disabled",
    ],
  },
  {
    name: "Combobox",
    slug: "combobox",
    examples: [
      "combobox-demo",
      "combobox-description",
      "combobox-sections",
      "combobox-multiple",
      "combobox-disabled",
      "combobox-validation",
    ],
  },
  {
    name: "Fieldset",
    slug: "fieldset",
    examples: [
      { name: "fieldset-demo", span: 3 },
      { name: "fieldset-with-fields", span: 3 },
      { name: "fieldset-disabled", span: 3 },
    ],
  },
  {
    name: "Form",
    slug: "form",
    examples: [
      { name: "form-demo", span: 3 },
      { name: "form-validation-modes", span: 3 },
      { name: "form-server-errors", span: 3 },
    ],
  },
  {
    name: "NumberField",
    slug: "number-field",
    examples: [
      "number-field-demo",
      "number-field-currency",
      "number-field-percentages",
      "number-field-step-values",
      "number-field-disabled",
      "number-field-validation",
    ],
  },
  {
    name: "Radio Group",
    slug: "radio-group",
    examples: [
      "radio-group-demo",
      "radio-group-description",
      "radio-group-orientation",
      "radio-group-disabled",
      "radio-group-disabled-individual",
      "radio-group-readonly",
      "radio-group-validation",
    ],
  },
  {
    name: "Select",
    slug: "select",
    examples: [
      "select-demo",
      "select-description",
      "select-sections",
      "select-disabled",
      "select-disabled-items",
      "select-validation",
    ],
  },
  {
    name: "Slider",
    slug: "slider",
    examples: [
      { name: "slider-demo", span: 2 },
      "slider-step-values",
      { name: "slider-values", span: 2 },
      "slider-disabled",
      "slider-vertical",
    ],
  },
  {
    name: "Switch",
    slug: "switch",
    examples: [
      "switch-demo",
      "switch-sizes",
      "switch-with-icon",
      "switch-label-left",
      "switch-disabled",
      "switch-readonly",
    ],
  },
  {
    name: "TextField",
    slug: "text-field",
    examples: [
      "text-field-demo",
      "text-field-description",
      "text-field-disabled",
      "text-field-readonly",
      "text-field-multiline",
      "text-field-validation",
    ],
  },
  /* ---- Overlays ---- */
  {
    name: "Alert Dialog",
    slug: "alert-dialog",
    examples: ["alert-dialog-demo", "alert-dialog-destructive"],
  },
  {
    name: "Context Menu",
    slug: "context-menu",
    examples: [{ name: "context-menu-demo", span: 3 }],
  },
  {
    name: "Dialog",
    slug: "dialog",
    examples: [
      "dialog-demo",
      "dialog-alert-demo",
      "dialog-sheet",
      "dialog-popover",
    ],
  },
  {
    name: "Drawer",
    slug: "drawer",
    examples: ["drawer-demo", "drawer-sides"],
  },
  {
    name: "Menu",
    slug: "menu",
    examples: [
      "menu-demo",
      "menu-content",
      "menu-sections",
      "menu-separators",
      "menu-selection-single",
      "menu-selection-multiple",
      "menu-sub-menu",
      "menu-disabled-items",
      "menu-text-slots",
    ],
  },
  {
    name: "Menubar",
    slug: "menubar",
    examples: [{ name: "menubar-demo", span: 3 }],
  },
  {
    name: "Popover",
    slug: "popover",
    examples: [
      "popover-demo",
      "popover-position",
      "popover-offset",
      "popover-cross-offset",
    ],
  },
  {
    name: "Preview Card",
    slug: "preview-card",
    examples: ["preview-card-demo"],
  },
  {
    name: "Tooltip",
    slug: "tooltip",
    examples: [
      "tooltip-demo",
      "tooltip-position",
      "tooltip-offset",
      "tooltip-disabled",
    ],
  },
  /* ---- Feedback ---- */
  {
    name: "Meter",
    slug: "meter",
    examples: [
      { name: "meter-demo", span: 3 },
      { name: "meter-value-format", span: 3 },
      { name: "meter-reusable", span: 3 },
    ],
  },
  {
    name: "Progress",
    slug: "progress",
    examples: [
      { name: "progress-demo", span: 3 },
      { name: "progress-value-format", span: 3 },
      { name: "progress-reusable", span: 3 },
    ],
  },
  {
    name: "Toast",
    slug: "toast",
    examples: ["toast-demo", "toast-variants", "toast-action", "toast-promise"],
  },
];

/* ---- Compose catalog data ---- */

interface ComposeComponent {
  type: string;
  description: string;
  events: string[];
  slots: string[];
  example: Record<string, unknown> | null;
}

const composeComponents: ComposeComponent[] = [
  {
    type: "Accordion",
    description: "A collapsible accordion with expandable sections",
    events: [],
    slots: [],
    example: null,
  },
  {
    type: "Alert",
    description:
      "An alert banner for displaying important messages with variant-based styling",
    events: [],
    slots: [],
    example: { title: "Heads up!", variant: "info" },
  },
  {
    type: "Avatar",
    description:
      "A circular avatar displaying a user image or fallback initials",
    events: [],
    slots: [],
    example: { fallback: "JD", size: "default" },
  },
  {
    type: "Badge",
    description: "A small label for status, categories, or counts",
    events: [],
    slots: [],
    example: { text: "New", variant: "default" },
  },
  {
    type: "Button",
    description: "A clickable button that triggers actions",
    events: ["press"],
    slots: [],
    example: { label: "Click me", variant: "default" },
  },
  {
    type: "Card",
    description: "A container card with optional header and content sections",
    events: [],
    slots: ["content"],
    example: {
      title: "Welcome",
      description: "Get started with your dashboard",
      variant: "default",
    },
  },
  {
    type: "Checkbox",
    description: "A checkbox toggle for boolean values",
    events: ["change"],
    slots: [],
    example: { label: "I agree to the terms", checked: false },
  },
  {
    type: "Dialog",
    description: "A modal dialog or side sheet overlay",
    events: [],
    slots: [],
    example: { title: "Confirm action", openPath: "/dialogOpen" },
  },
  {
    type: "Heading",
    description: "A heading element for section titles and page structure",
    events: [],
    slots: [],
    example: { text: "Section Title", level: 2 },
  },
  {
    type: "Input",
    description: "A text input field for user data entry",
    events: ["change", "focus", "blur", "submit"],
    slots: [],
    example: {
      label: "Name",
      placeholder: "Enter your name\u2026",
      type: "text",
    },
  },
  {
    type: "Progress",
    description: "A progress bar indicating completion status",
    events: [],
    slots: [],
    example: {
      value: 65,
      label: "Upload progress",
      color: "default",
      size: "md",
    },
  },
  {
    type: "RadioGroup",
    description:
      "A group of radio buttons for selecting a single option from a list",
    events: ["change"],
    slots: [],
    example: null,
  },
  {
    type: "Select",
    description: "A dropdown select field for choosing from a list of options",
    events: ["change", "blur"],
    slots: [],
    example: null,
  },
  {
    type: "Separator",
    description: "A visual divider between sections of content",
    events: [],
    slots: [],
    example: { orientation: "horizontal" },
  },
  {
    type: "Slider",
    description:
      "A range slider input for selecting a numeric value within a range",
    events: ["change", "blur"],
    slots: [],
    example: { label: "Volume", min: 0, max: 100, step: 1, value: 50 },
  },
  {
    type: "Switch",
    description: "A toggle switch for on/off states",
    events: ["change"],
    slots: [],
    example: { label: "Enable notifications", checked: false, size: "md" },
  },
  {
    type: "Tabs",
    description: "A tabbed interface for switching between content panels",
    events: ["change"],
    slots: [],
    example: null,
  },
  {
    type: "Text",
    description: "A paragraph of text with optional styling variants",
    events: [],
    slots: [],
    example: { content: "This is a paragraph of text.", variant: "body" },
  },
  {
    type: "Textarea",
    description: "A multi-line text area for longer form input",
    events: ["change", "blur", "focus"],
    slots: [],
    example: {
      label: "Message",
      placeholder: "Type your message\u2026",
      rows: 3,
    },
  },
  {
    type: "Tooltip",
    description:
      "A tooltip that displays informational text when hovering over its trigger content",
    events: [],
    slots: [],
    example: { content: "More information" },
  },
];

/* ---- Compose availability set ---- */

const COMPOSE_COMPONENTS = new Set([
  "Button",
  "Card",
  "Input",
  "Select",
  "Checkbox",
  "Switch",
  "Heading",
  "Text",
  "Badge",
  "Avatar",
  "Separator",
  "Textarea",
  "Slider",
  "Tabs",
  "Accordion",
  "Progress",
  "Dialog",
  "Tooltip",
  "Alert",
  "RadioGroup",
]);

/* ---- Shared constants ---- */

const spanClass = {
  1: "",
  2: "sm:col-span-2",
  3: "sm:col-span-2 lg:col-span-3",
} as const;

/* ---- Components view card ---- */

function ExampleCard({ name, span }: { name: string; span: 1 | 2 | 3 }) {
  const entry = Index[name];
  if (!entry)
    return <div className="text-destructive text-sm">Missing: {name}</div>;
  const Component = entry.component;
  const prettyName = name
    .replace(/^[^-]+-/, "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return (
    <div className={cn("flex flex-col bg-surface", spanClass[span])}>
      <div className="flex min-h-[80px] flex-1 items-center justify-center p-6">
        <Suspense
          fallback={
            <div className="text-muted-foreground text-sm">Loading...</div>
          }
        >
          <Component />
        </Suspense>
      </div>
      <div className="flex items-center border-t border-border px-4 py-3">
        <span className="text-xs text-muted-foreground">{prettyName}</span>
      </div>
    </div>
  );
}

/* ---- Compose view card ---- */

function buildPlaygroundUrl(comp: ComposeComponent): string {
  const spec = {
    version: "1",
    root: {
      type: comp.type,
      props: comp.example ?? {},
    },
  };
  return `/compose/playground?spec=${encodeURIComponent(JSON.stringify(spec))}`;
}

function ComposeCard({ comp }: { comp: ComposeComponent }) {
  const specSnippet = useMemo(() => {
    const obj: Record<string, unknown> = {
      type: comp.type,
      props: comp.example ?? {},
    };
    return JSON.stringify(obj, null, 2);
  }, [comp]);

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-surface">
      {/* Header */}
      <div className="flex items-start gap-3 border-b border-border px-4 py-3">
        <div className="flex-1">
          <h3 className="text-sm font-semibold tracking-tight text-foreground">
            {comp.type}
          </h3>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
            {comp.description}
          </p>
        </div>
      </div>

      {/* JSON spec snippet */}
      <div className="flex-1 bg-surface-secondary px-4 py-3">
        <pre className="overflow-x-auto text-[11px] leading-relaxed text-foreground font-mono">
          <code>{specSnippet}</code>
        </pre>
      </div>

      {/* Footer: events + playground link */}
      <div className="flex items-center gap-2 border-t border-border px-4 py-2.5">
        <div className="flex flex-1 flex-wrap gap-1">
          {comp.events.length > 0 ? (
            comp.events.map((event) => (
              <span
                key={event}
                className="inline-flex items-center rounded-full bg-accent px-2 py-0.5 text-[10px] font-medium text-accent-foreground"
              >
                {event}
              </span>
            ))
          ) : (
            <span className="text-[10px] text-muted-foreground">No events</span>
          )}
          {comp.slots.length > 0 &&
            comp.slots.map((slot) => (
              <span
                key={slot}
                className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary"
              >
                slot: {slot}
              </span>
            ))}
        </div>
        <Link
          href={buildPlaygroundUrl(comp)}
          className="shrink-0 text-[11px] font-medium text-primary transition-colors duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:underline focus-visible:focus-ring rounded-sm no-highlight"
        >
          Open in Playground &rarr;
        </Link>
      </div>
    </div>
  );
}

/* ---- View toggle ---- */

type ViewMode = "components" | "compose";

function ViewToggle({
  view,
  onChange,
}: {
  view: ViewMode;
  onChange: (v: ViewMode) => void;
}) {
  return (
    <div className="mt-5 inline-flex items-center rounded-full border border-border bg-surface p-0.5">
      {(
        [
          { value: "components" as const, label: "Components" },
          { value: "compose" as const, label: "Compose" },
        ] as const
      ).map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={cn(
            "rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-150 ease-smooth motion-reduce:transition-none no-highlight",
            view === value
              ? "bg-foreground text-background shadow-sm"
              : "text-muted-foreground hover-only:hover:text-foreground",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

/* ---- Page ---- */

const totalExamples = components.reduce((sum, g) => sum + g.examples.length, 0);

export default function GalleryPage() {
  const [view, setView] = useState<ViewMode>("components");

  return (
    <div className="min-h-screen bg-background">
      <Header borderOnScroll />

      {/* Page title */}
      <div className="flex flex-col items-center px-6 pt-12 pb-12 text-center md:pt-16 md:pb-16">
        <h1 className="font-pixel text-4xl font-medium tracking-tight md:text-5xl">
          Component Gallery
        </h1>
        <p className="mt-3 max-w-lg text-muted-foreground md:text-lg">
          {view === "components"
            ? `${components.length} components, ${totalExamples} examples — all rendered live.`
            : `${composeComponents.length} compose components — AI-ready specs with events and slots.`}
        </p>
        <ViewToggle view={view} onChange={setView} />
      </div>

      {view === "components" ? (
        <>
          {/* Sticky section nav */}
          <nav className="sticky top-14 z-10 border-b border-border bg-background/80 backdrop-blur-sm">
            <div className="mx-auto max-w-6xl px-6">
              <div className="no-scrollbar flex gap-1 overflow-x-auto py-2">
                {components.map((group) => (
                  <a
                    key={group.slug}
                    href={`#${group.slug}`}
                    className="shrink-0 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground no-highlight transition-colors duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:bg-accent hover-only:hover:text-foreground"
                  >
                    {group.name}
                  </a>
                ))}
              </div>
            </div>
          </nav>

          {/* Gallery */}
          <div className="mx-auto max-w-6xl px-6 pb-20 pt-8">
            <div className="space-y-16">
              {components.map((group) => (
                <section
                  key={group.name}
                  id={group.slug}
                  className="scroll-mt-28"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <h2 className="text-lg font-semibold tracking-tight">
                      {group.name}
                    </h2>
                    {COMPOSE_COMPONENTS.has(group.name.replace(/\s/g, "")) && (
                      <span
                        className="flex items-center gap-1 rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary"
                        title="Available in Compose"
                      >
                        <Sparkles className="h-3 w-3" />
                        AI
                      </span>
                    )}
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {group.examples.length}
                    </span>
                    <div className="h-px flex-1 bg-border" />
                    <Link
                      href={`/docs/components/${group.slug}`}
                      className="text-xs font-medium text-primary transition-colors duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:underline focus-visible:focus-ring rounded-sm no-highlight"
                    >
                      Docs
                    </Link>
                  </div>
                  <div className="grid gap-2 overflow-hidden rounded-xl sm:grid-cols-2 lg:grid-cols-3">
                    {group.examples.map((entry) => {
                      const { name, span } = normalizeExample(entry);
                      return <ExampleCard key={name} name={name} span={span} />;
                    })}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Compose sticky nav */}
          <nav className="sticky top-14 z-10 border-b border-border bg-background/80 backdrop-blur-sm">
            <div className="mx-auto max-w-6xl px-6">
              <div className="no-scrollbar flex gap-1 overflow-x-auto py-2">
                {composeComponents.map((comp) => (
                  <a
                    key={comp.type}
                    href={`#stream-${comp.type}`}
                    className="shrink-0 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground no-highlight transition-colors duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:bg-accent hover-only:hover:text-foreground"
                  >
                    {comp.type}
                  </a>
                ))}
              </div>
            </div>
          </nav>

          {/* Compose grid */}
          <div className="mx-auto max-w-6xl px-6 pb-20 pt-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {composeComponents.map((comp) => (
                <div
                  key={comp.type}
                  id={`stream-${comp.type}`}
                  className="scroll-mt-28"
                >
                  <ComposeCard comp={comp} />
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      <Footer />
    </div>
  );
}
