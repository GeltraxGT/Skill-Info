"use client";

import dynamic from "next/dynamic";
import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Input } from "@/registry/ui/input";
import { Button } from "@/registry/ui/button";
import { Search, X } from "lucide-react";
import { Renderer } from "@prototyperco/compose/react";
import { prototyperComponents } from "@prototyperco/compose/components";
import type { Spec } from "@prototyperco/compose/core";
import catalogJson from "@prototyperco/compose/catalog.json";

// ---------------------------------------------------------------------------
// Types derived from the catalog JSON
// ---------------------------------------------------------------------------

interface PropSchema {
  type?: string;
  description?: string;
  enum?: string[];
  anyOf?: Array<{ type?: string; enum?: string[] }>;
  minimum?: number;
  maximum?: number;
  items?: PropSchema & {
    properties?: Record<string, PropSchema>;
    required?: string[];
  };
  properties?: Record<string, PropSchema>;
  required?: string[];
}

interface EventEntry {
  name: string;
  description?: string;
  payload?: string;
}

interface ComponentEntry {
  description: string;
  props: {
    properties?: Record<string, PropSchema>;
    required?: string[];
  };
  events: Array<string | EventEntry>;
  slots: string[];
  example: Record<string, unknown> | null;
}

// ---------------------------------------------------------------------------
// Category mapping
// ---------------------------------------------------------------------------

const CATEGORIES: Record<string, string[]> = {
  Actions: ["Button", "Toggle", "ToggleGroup", "Toolbar", "SegmentedControl"],
  Layout: [
    "Card",
    "Accordion",
    "Collapsible",
    "Separator",
    "Tabs",
    "ScrollArea",
  ],
  Typography: ["Heading", "Text", "Label"],
  Forms: [
    "Input",
    "InputGroup",
    "Textarea",
    "Checkbox",
    "CheckboxGroup",
    "RadioGroup",
    "Select",
    "Slider",
    "Switch",
    "NumberField",
    "Field",
    "Fieldset",
    "Form",
  ],
  Feedback: ["Progress", "Meter", "Alert", "Badge", "Toast"],
  Overlays: [
    "Dialog",
    "AlertDialog",
    "Drawer",
    "Popover",
    "PreviewCard",
    "Tooltip",
    "Menu",
    "ContextMenu",
  ],
  Navigation: ["NavigationMenu", "Menubar"],
  Data: ["Avatar"],
};

// Build a flat ordered list of component names from categories
const ORDERED_NAMES = Object.values(CATEGORIES).flat();

// Catch any components not yet categorised
const allNames = Object.keys(
  (catalogJson as { components: Record<string, ComponentEntry> }).components,
);
const uncategorised = allNames.filter((n) => !ORDERED_NAMES.includes(n));
if (uncategorised.length > 0) {
  CATEGORIES["Other"] = uncategorised;
}

// Reverse lookup: name -> category
const NAME_TO_CATEGORY: Record<string, string> = {};
for (const [cat, names] of Object.entries(CATEGORIES)) {
  for (const name of names) {
    NAME_TO_CATEGORY[name] = cat;
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatType(schema: PropSchema): string {
  if (schema.anyOf) {
    const parts = schema.anyOf
      .map((s) => {
        if (s.type === "null") return "null";
        if (s.enum) return s.enum.map((v) => `"${v}"`).join(" | ");
        if (s.type === "array") return "array";
        return s.type ?? "unknown";
      })
      .filter(Boolean);
    return parts.join(" | ");
  }
  if (schema.enum) {
    return schema.enum.map((v) => `"${v}"`).join(" | ");
  }
  if (schema.type === "array") {
    if (schema.items?.properties) {
      const keys = Object.keys(schema.items.properties);
      return `{ ${keys.join(", ")} }[]`;
    }
    return "array";
  }
  if (schema.type === "integer") return "number";
  return schema.type ?? "unknown";
}

function buildExampleSpec(
  name: string,
  example: Record<string, unknown> | null,
): Spec {
  const props = example ?? {};
  return {
    root: "example",
    elements: {
      example: {
        type: name,
        props,
      },
    },
  } as Spec;
}

// ---------------------------------------------------------------------------
// Mini Preview Component
// ---------------------------------------------------------------------------

function MiniPreviewInner({
  name,
  example,
}: {
  name: string;
  example: Record<string, unknown> | null;
}) {
  const spec = useMemo(() => buildExampleSpec(name, example), [name, example]);

  return (
    <div className="h-[120px] w-[160px] overflow-hidden rounded-md bg-background">
      <div
        className="origin-top-left"
        style={{ transform: "scale(0.5)", width: "320px", height: "240px" }}
      >
        <Renderer spec={spec} registry={prototyperComponents} />
      </div>
    </div>
  );
}

const MiniPreview = dynamic(() => Promise.resolve(MiniPreviewInner), {
  ssr: false,
  loading: () => (
    <div className="h-[120px] w-[160px] animate-pulse motion-reduce:animate-none rounded-md bg-muted" />
  ),
});

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const components = (
  catalogJson as { components: Record<string, ComponentEntry> }
).components;

export default function CatalogPage() {
  const router = useRouter();
  const [filter, setFilter] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // Global "/" shortcut to focus search
  useEffect(() => {
    function handleGlobalKey(e: KeyboardEvent) {
      if (
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleGlobalKey);
    return () => document.removeEventListener("keydown", handleGlobalKey);
  }, []);

  const filteredCategories = useMemo(() => {
    const lowerFilter = filter.toLowerCase();
    const result: Record<string, string[]> = {};
    for (const [cat, names] of Object.entries(CATEGORIES)) {
      const filtered = names.filter(
        (n) =>
          n.toLowerCase().includes(lowerFilter) ||
          components[n]?.description.toLowerCase().includes(lowerFilter),
      );
      if (filtered.length > 0) result[cat] = filtered;
    }
    return result;
  }, [filter]);

  const totalFiltered = useMemo(
    () => Object.values(filteredCategories).flat().length,
    [filteredCategories],
  );

  const toggleExpanded = useCallback((name: string) => {
    setExpanded((prev) => (prev === name ? null : name));
  }, []);

  const clearFilter = useCallback(() => {
    setFilter("");
    searchRef.current?.focus();
  }, []);

  return (
    <div
      data-slot="catalog-page"
      className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-background"
    >
      {/* Search bar */}
      <div
        data-slot="catalog-search"
        className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm"
      >
        <div className="mx-auto max-w-5xl px-6 py-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              ref={searchRef}
              type="text"
              placeholder="Search components..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="!pl-10 !pr-16"
            />
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              {filter ? (
                <button
                  type="button"
                  onClick={clearFilter}
                  aria-label="Clear search"
                  className="pointer-events-auto flex size-5 items-center justify-center rounded text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              ) : (
                <kbd className="inline-flex h-5 items-center rounded bg-surface-secondary px-1.5 font-mono text-[10px] text-muted-foreground">
                  /
                </kbd>
              )}
            </div>
          </div>
          <div className="mt-2 text-xs text-muted-foreground">
            {totalFiltered} of {allNames.length} components
          </div>
        </div>
      </div>

      {/* Card grid by category */}
      <div
        data-slot="catalog-grid"
        className="mx-auto w-full max-w-5xl px-6 py-6"
      >
        {Object.entries(filteredCategories).map(([category, names]) => (
          <div key={category} className="mb-10">
            {/* Category header */}
            <div className="mb-4">
              <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {category} ({names.length})
              </h2>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {names.map((name) => {
                const comp = components[name];
                if (!comp) return null;
                const isExpanded = expanded === name;
                const exampleSpec = buildExampleSpec(name, comp.example);
                const playgroundUrl = `/compose/playground?spec=${encodeURIComponent(JSON.stringify(exampleSpec))}`;

                return (
                  <div
                    key={name}
                    className={cn(isExpanded && "sm:col-span-2 lg:col-span-3")}
                  >
                    <div
                      className={cn(
                        "w-full overflow-hidden rounded-xl bg-surface shadow-surface",
                        "transition-[color,background-color,box-shadow] duration-150 motion-reduce:transition-none",
                        isExpanded && "ring-1 ring-ring",
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => toggleExpanded(name)}
                        className="flex w-full cursor-pointer items-start justify-between gap-2 p-4 text-left hover-only:hover:bg-surface-secondary"
                      >
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-foreground">
                            {name}
                          </h3>
                          <p className="mt-0.5 truncate text-xs text-muted-foreground">
                            {comp.description}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-md bg-surface-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                          {NAME_TO_CATEGORY[name] ?? "Other"}
                        </span>
                      </button>

                      {/* Mini preview — nested surface for depth */}
                      <div className="mx-3 mb-3 flex justify-center rounded-lg bg-surface-secondary p-4">
                        <MiniPreview name={name} example={comp.example} />
                      </div>
                    </div>

                    {/* Expanded detail section */}
                    {isExpanded && (
                      <div className="mt-2 rounded-xl bg-surface p-6 shadow-surface transition-[color,background-color,box-shadow] duration-250 motion-reduce:transition-none">
                        {/* Props table */}
                        {comp.props.properties &&
                          Object.keys(comp.props.properties).length > 0 && (
                            <section className="mb-6">
                              <h4 className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground mb-3">
                                Props
                              </h4>
                              <div className="overflow-hidden rounded-lg bg-surface-secondary">
                                <table className="w-full text-sm">
                                  <thead>
                                    <tr className="text-left">
                                      <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground">
                                        Prop
                                      </th>
                                      <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground">
                                        Type
                                      </th>
                                      <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground">
                                        Required
                                      </th>
                                      <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground">
                                        Description
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody className="bg-surface">
                                    {Object.entries(comp.props.properties).map(
                                      ([propName, schema]) => {
                                        const isRequired = new Set(
                                          comp.props.required ?? [],
                                        ).has(propName);
                                        return (
                                          <tr
                                            key={propName}
                                            className="border-t border-border/50"
                                          >
                                            <td className="px-4 py-2 font-mono text-xs text-foreground">
                                              {propName}
                                            </td>
                                            <td className="px-4 py-2">
                                              <code className="rounded bg-surface-secondary px-1.5 py-0.5 font-mono text-xs text-foreground">
                                                {formatType(schema)}
                                              </code>
                                            </td>
                                            <td className="px-4 py-2 text-xs text-muted-foreground">
                                              {isRequired ? (
                                                <span className="font-medium text-foreground">
                                                  Yes
                                                </span>
                                              ) : (
                                                "No"
                                              )}
                                            </td>
                                            <td className="px-4 py-2 text-xs text-muted-foreground">
                                              {schema.description ?? "-"}
                                            </td>
                                          </tr>
                                        );
                                      },
                                    )}
                                  </tbody>
                                </table>
                              </div>
                            </section>
                          )}

                        {/* Events */}
                        {comp.events.length > 0 && (
                          <section className="mb-6">
                            <h4 className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground mb-3">
                              Events
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {comp.events.map((event) => {
                                const eventName =
                                  typeof event === "string"
                                    ? event
                                    : event.name;
                                return (
                                  <span
                                    key={eventName}
                                    className="inline-flex items-center rounded-md bg-surface-secondary px-2.5 py-1 font-mono text-xs text-foreground"
                                  >
                                    {eventName}
                                  </span>
                                );
                              })}
                            </div>
                          </section>
                        )}

                        {/* Slots */}
                        {comp.slots.length > 0 && (
                          <section className="mb-6">
                            <h4 className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground mb-3">
                              Slots
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {comp.slots.map((slot) => (
                                <span
                                  key={slot}
                                  className="inline-flex items-center rounded-md bg-surface-secondary px-2.5 py-1 font-mono text-xs text-foreground"
                                >
                                  {slot}
                                </span>
                              ))}
                            </div>
                          </section>
                        )}

                        {/* Open in Playground */}
                        <Button render={<Link href={playgroundUrl} />}>
                          Open in Playground &rarr;
                        </Button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Empty state */}
        {Object.keys(filteredCategories).length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <p className="mb-3 text-sm text-muted-foreground">
              No components match your search.
            </p>
            <Button variant="outline" size="sm" onClick={clearFilter}>
              Clear filter
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
