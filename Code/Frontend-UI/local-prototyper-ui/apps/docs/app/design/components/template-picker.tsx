"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/ui/card";
import { Button } from "@/registry/ui/button";
import { Badge } from "@/registry/ui/badge";
import { Skeleton } from "@/registry/ui/skeleton";
import {
  Layout,
  BarChart3,
  Settings,
  LogIn,
  FileText,
  CreditCard,
  AlertTriangle,
  Footprints,
  Plus,
} from "lucide-react";
import {
  buildDesignSessionSearch,
  rememberDesignSession,
} from "../utils/workspace-state";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface TemplateInfo {
  id: string;
  name: string;
  description: string;
  elementCount: number;
  category: "page" | "app" | "form" | "utility";
}

interface TemplatePickerProps {
  bridgeUrl: string;
  onSessionCreated: (sessionId: string) => void;
}

// ---------------------------------------------------------------------------
// Icon mapping
// ---------------------------------------------------------------------------

const templateIcons: Record<string, React.ElementType> = {
  "landing-page": Layout,
  dashboard: BarChart3,
  settings: Settings,
  login: LogIn,
  "blog-post": FileText,
  pricing: CreditCard,
  "404": AlertTriangle,
  onboarding: Footprints,
};

const categoryColors: Record<string, string> = {
  page: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  app: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  form: "bg-green-500/10 text-green-600 dark:text-green-400",
  utility: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function TemplatePicker({
  bridgeUrl,
  onSessionCreated,
}: TemplatePickerProps) {
  const router = useRouter();
  const [templates, setTemplates] = useState<TemplateInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTemplates() {
      try {
        const res = await fetch(`${bridgeUrl}/api/templates`);
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data?.templates)) {
          setTemplates(data.templates);
        }
      } catch {
        // Bridge may be unreachable — templates won't show
      } finally {
        setLoading(false);
      }
    }
    fetchTemplates();
  }, [bridgeUrl]);

  const createFromTemplate = useCallback(
    async (templateId: string) => {
      setCreating(templateId);
      try {
        const template = templates.find((t) => t.id === templateId);
        const res = await fetch(`${bridgeUrl}/api/sessions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: template?.name ?? "Untitled",
            template: templateId,
          }),
        });
        if (!res.ok) return;
        const data = await res.json();
        const session = data?.session;
        if (session?.id) {
          rememberDesignSession(session, bridgeUrl);
          onSessionCreated(session.id);
          router.push(
            `/design?${buildDesignSessionSearch(session.id, bridgeUrl)}`,
          );
        }
      } catch {
        // Bridge may be unreachable
      } finally {
        setCreating(null);
      }
    },
    [bridgeUrl, templates, router, onSessionCreated],
  );

  const createBlank = useCallback(async () => {
    setCreating("blank");
    try {
      const res = await fetch(`${bridgeUrl}/api/sessions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Untitled" }),
      });
      if (!res.ok) return;
      const data = await res.json();
      const session = data?.session;
      if (session?.id) {
        rememberDesignSession(session, bridgeUrl);
        onSessionCreated(session.id);
        router.push(
          `/design?${buildDesignSessionSearch(session.id, bridgeUrl)}`,
        );
      }
    } catch {
      // Bridge may be unreachable
    } finally {
      setCreating(null);
    }
  }, [bridgeUrl, router, onSessionCreated]);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-5 w-32" />
        <div className="grid gap-3 @sm/preview:grid-cols-2 @2xl/preview:grid-cols-3 @4xl/preview:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-36 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (templates.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">
          Start from a template
        </p>
        <Button
          size="sm"
          variant="outline"
          onClick={createBlank}
          disabled={creating !== null}
        >
          <Plus className="mr-2 size-3.5" />
          {creating === "blank" ? "Creating..." : "Blank canvas"}
        </Button>
      </div>

      <div className="grid gap-3 @sm/preview:grid-cols-2 @2xl/preview:grid-cols-3 @4xl/preview:grid-cols-4">
        {templates.map((template) => {
          const Icon = templateIcons[template.id] ?? Layout;
          const isCreating = creating === template.id;

          return (
            <button
              key={template.id}
              type="button"
              disabled={creating !== null}
              onClick={() => createFromTemplate(template.id)}
              className="group flex flex-col items-start gap-3 rounded-lg border border-border bg-surface p-4 text-left transition-colors duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:bg-surface-secondary focus-visible:focus-ring disabled:opacity-50 no-highlight"
            >
              <div className="flex w-full items-start justify-between">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="size-4 text-primary" />
                </div>
                <Badge
                  variant="secondary"
                  className={`text-[10px] ${categoryColors[template.category] ?? ""}`}
                >
                  {template.category}
                </Badge>
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-sm font-medium text-foreground">
                  {isCreating ? "Creating..." : template.name}
                </h3>
                <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                  {template.description}
                </p>
                <p className="mt-1.5 text-[10px] text-muted-foreground">
                  {template.elementCount} elements
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
