"use client";

import { useState } from "react";
import { Wand2, ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { cn } from "@/lib/utils";

// Static catalog data imported at build time from the generated JSON.
// The compose package exports this JSON via the "./catalog.json" subpath.
import catalogData from "@prototyperco/compose/catalog.json";

interface ComposeUsageProps {
  component: string;
}

interface PropSchema {
  type?: string;
  description?: string;
  enum?: string[];
  anyOf?: Array<{ type: string; enum?: string[] }>;
  items?: { type: string; properties?: Record<string, PropSchema> };
  minimum?: number;
  maximum?: number;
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

const catalog = catalogData as {
  components: Record<string, ComponentEntry>;
};

function resolveType(schema: PropSchema): string {
  if (schema.enum) {
    return schema.enum.map((v) => `"${v}"`).join(" | ");
  }
  if (schema.anyOf) {
    return schema.anyOf
      .map((s) => {
        if (s.enum) return s.enum.map((v) => `"${v}"`).join(" | ");
        return s.type;
      })
      .filter((t) => t !== "null")
      .join(" | ");
  }
  if (schema.type === "array" && schema.items) {
    if (schema.items.properties) return "object[]";
    return `${schema.items.type}[]`;
  }
  if (schema.type === "integer") return "number";
  return schema.type ?? "unknown";
}

export function ComposeUsage({ component }: ComposeUsageProps) {
  const [open, setOpen] = useState(false);

  const entry = catalog.components[component];
  if (!entry) return null;

  const properties = entry.props.properties ?? {};
  const required = new Set(entry.props.required ?? []);
  const propEntries = Object.entries(properties);
  const eventNames = entry.events.map((event) =>
    typeof event === "string" ? event : event.name,
  );

  // Build the example spec
  const exampleProps = entry.example ?? {};
  const specExample = {
    type: component,
    props: exampleProps,
    ...(eventNames.length > 0
      ? {
          on: Object.fromEntries(
            eventNames.map((e) => [
              e,
              { action: `handle${e.charAt(0).toUpperCase()}${e.slice(1)}` },
            ]),
          ),
        }
      : {}),
  };

  const playgroundSpec = encodeURIComponent(JSON.stringify(specExample));

  return (
    <div className="my-6 rounded-lg border border-border bg-surface/50">
      <Button
        variant="ghost"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-sm font-medium text-foreground rounded-lg h-auto justify-start"
      >
        <Wand2 className="size-4 text-muted-foreground shrink-0" />
        <span>Use with Compose</span>
        <ChevronDown
          className={cn(
            "size-3.5 ml-auto text-muted-foreground transition-transform duration-200 motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </Button>

      {open && (
        <div className="border-t border-border px-4 pb-4 pt-3 space-y-4">
          {/* Example spec */}
          <div>
            <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Example Spec
            </h4>
            <pre className="overflow-x-auto rounded-md border border-border bg-surface-secondary p-3 text-xs leading-relaxed">
              <code>{JSON.stringify(specExample, null, 2)}</code>
            </pre>
          </div>

          {/* Props table */}
          {propEntries.length > 0 && (
            <div>
              <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Props
              </h4>
              <div className="overflow-x-auto rounded-md border border-border">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border bg-surface-secondary">
                      <th className="px-3 py-1.5 text-left font-medium text-muted-foreground">
                        Name
                      </th>
                      <th className="px-3 py-1.5 text-left font-medium text-muted-foreground">
                        Type
                      </th>
                      <th className="px-3 py-1.5 text-left font-medium text-muted-foreground">
                        Required
                      </th>
                      <th className="px-3 py-1.5 text-left font-medium text-muted-foreground">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {propEntries.map(([name, schema]) => (
                      <tr
                        key={name}
                        className="border-b border-border last:border-0"
                      >
                        <td className="px-3 py-1.5 font-mono text-foreground">
                          {name}
                        </td>
                        <td className="px-3 py-1.5 font-mono text-muted-foreground max-w-48 truncate">
                          {resolveType(schema)}
                        </td>
                        <td className="px-3 py-1.5 text-muted-foreground">
                          {required.has(name) ? (
                            <span className="text-foreground font-medium">
                              yes
                            </span>
                          ) : (
                            "no"
                          )}
                        </td>
                        <td className="px-3 py-1.5 text-muted-foreground">
                          {schema.description ?? ""}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Events */}
          {entry.events.length > 0 && (
            <div>
              <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Events
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {eventNames.map((event) => (
                  <span
                    key={event}
                    className="rounded-md border border-border bg-surface-secondary px-2 py-0.5 font-mono text-xs text-foreground"
                  >
                    {event}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Slots */}
          {entry.slots.length > 0 && (
            <div>
              <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Slots
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {entry.slots.map((slot) => (
                  <span
                    key={slot}
                    className="rounded-md border border-border bg-surface-secondary px-2 py-0.5 font-mono text-xs text-foreground"
                  >
                    {slot}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Playground link */}
          <div className="pt-1">
            <a
              href={`/compose/playground?spec=${playgroundSpec}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              Try in Playground
              <ArrowRight className="size-3.5" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
