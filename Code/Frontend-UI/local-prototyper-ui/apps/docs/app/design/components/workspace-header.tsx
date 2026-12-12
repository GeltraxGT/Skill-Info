"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Button } from "@/registry/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/ui/popover";
import { Separator } from "@/registry/ui/separator";
import {
  Zap,
  Copy,
  Code,
  Check,
  Undo2,
  Redo2,
  Bot,
  Plug,
  Unplug,
  Monitor,
  Tablet,
  Smartphone,
} from "lucide-react";
import { toast } from "@/registry/ui/toast";
import { cn } from "@/lib/utils";
import { SessionSwitcher } from "./session-switcher";
import type { AgentPresence } from "../hooks/use-presence";
import { buildAgentPrompt } from "../utils/agent-prompt";
import { buildDesignSessionSearch } from "../utils/workspace-state";

const statusLabels: Record<AgentPresence["status"], string> = {
  idle: "Idle",
  thinking: "Thinking...",
  working: "Working...",
  done: "Done",
  error: "Error",
};

const toolbarTitleClassName = "truncate text-sm font-semibold text-foreground";

interface WorkspaceHeaderProps {
  sessionId: string | null;
  bridgeUrl: string;
  meta: {
    revision: number;
    description?: string;
  } | null;
  elementCount: number;
  spec: unknown;
  canUndo: boolean;
  canRedo: boolean;
  undo: () => void;
  redo: () => void;
  onExport?: () => void;
  exportOpen?: boolean;
  agents: AgentPresence[];
  connected: boolean;
  viewport?: "desktop" | "tablet" | "mobile";
  onViewportChange?: (v: "desktop" | "tablet" | "mobile") => void;
}

export function WorkspaceHeader({
  sessionId,
  bridgeUrl,
  meta,
  elementCount,
  spec,
  canUndo,
  canRedo,
  undo,
  redo,
  onExport,
  exportOpen,
  agents,
  connected,
  viewport = "desktop",
  onViewportChange,
}: WorkspaceHeaderProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopySpec = useCallback(() => {
    if (!spec) return;
    navigator.clipboard.writeText(JSON.stringify(spec, null, 2)).then(() => {
      setCopied("spec");
      toast.success("Spec JSON copied to clipboard");
      setTimeout(() => setCopied(null), 2000);
    });
  }, [spec]);

  const primaryAgent = agents[0];

  return (
    <div className="mx-auto flex h-12 max-w-6xl items-center gap-3">
      {/* Left: Session info */}
      <div className="flex items-center gap-2">
        <Zap className="size-3.5 text-primary" />
        {sessionId ? (
          <SessionSwitcher currentSessionId={sessionId} bridgeUrl={bridgeUrl} />
        ) : (
          <span className={toolbarTitleClassName}>Design Workspace</span>
        )}

        {meta && (
          <span className="max-sm:hidden text-xs text-muted-foreground">
            {elementCount} {elementCount === 1 ? "element" : "elements"}
            {meta.revision > 0 && (
              <>
                {" "}
                · {meta.revision} {meta.revision === 1 ? "update" : "updates"}
              </>
            )}
          </span>
        )}
      </div>

      <div className="flex-1" />

      {/* Center: Actions */}
      <div className="flex items-center gap-1">
        <div className="max-sm:hidden flex items-center gap-1">
          <ActionButton
            icon={<Undo2 className="size-3.5" />}
            label="Undo"
            shortcut={"\u2318Z"}
            onClick={undo}
            disabled={!canUndo}
          />
          <ActionButton
            icon={<Redo2 className="size-3.5" />}
            label="Redo"
            shortcut={"\u2318\u21E7Z"}
            onClick={redo}
            disabled={!canRedo}
          />

          <Separator orientation="vertical" className="!mx-0.5 !h-4" />
        </div>

        <ActionButton
          icon={
            copied === "spec" ? (
              <Check className="size-3.5 text-success" />
            ) : (
              <Copy className="size-3.5" />
            )
          }
          label="Copy Spec JSON"
          onClick={handleCopySpec}
          disabled={!spec}
        />
        <ActionButton
          icon={<Code className="size-3.5" />}
          label="Export"
          shortcut="E"
          onClick={onExport}
          active={exportOpen}
        />

        <Separator
          orientation="vertical"
          className="!mx-0.5 !h-4 max-sm:hidden"
        />

        <div className="max-sm:hidden flex items-center gap-0.5 rounded-md bg-muted p-0.5">
          {(
            [
              { id: "desktop", icon: Monitor, label: "Desktop" },
              { id: "tablet", icon: Tablet, label: "Tablet" },
              { id: "mobile", icon: Smartphone, label: "Mobile" },
            ] as const
          ).map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => onViewportChange?.(id)}
              className={cn(
                "inline-flex size-7 items-center justify-center rounded text-xs",
                "transition-colors duration-150 ease-smooth motion-reduce:transition-none",
                viewport === id
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover-only:hover:text-foreground",
              )}
              aria-label={label}
              aria-pressed={viewport === id}
            >
              <Icon className="size-3.5" />
            </button>
          ))}
        </div>
      </div>

      <Separator orientation="vertical" className="!h-4" />

      {/* Right: Agent presence + connection */}
      {(primaryAgent || sessionId) && (
        <div className="flex items-center gap-2">
          {primaryAgent && (
            <Tooltip>
              <TooltipTrigger
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors duration-150 ease-smooth motion-reduce:transition-none",
                  primaryAgent.status === "working"
                    ? "bg-success/10 text-success"
                    : primaryAgent.status === "thinking"
                      ? "bg-primary/10 text-primary"
                      : primaryAgent.status === "done"
                        ? "bg-success/10 text-success"
                        : primaryAgent.status === "error"
                          ? "bg-destructive/10 text-destructive"
                          : "bg-muted text-muted-foreground",
                )}
              >
                <Bot className="size-3.5" />
                {primaryAgent.status === "working" && (
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex size-2 rounded-full bg-success" />
                  </span>
                )}
                <span className="max-sm:hidden">
                  {primaryAgent.summary || statusLabels[primaryAgent.status]}
                </span>
              </TooltipTrigger>
              <TooltipContent>
                {primaryAgent.name
                  ? `${primaryAgent.name}: ${primaryAgent.summary || statusLabels[primaryAgent.status]}`
                  : `Agent ${primaryAgent.status}`}
              </TooltipContent>
            </Tooltip>
          )}

          {sessionId && (
            <AgentConnectPopover
              sessionId={sessionId}
              bridgeUrl={bridgeUrl}
              connected={connected}
              copied={copied === "agent"}
              onCopiedChange={setCopied}
            />
          )}
        </div>
      )}
    </div>
  );
}

function AgentConnectPopover({
  sessionId,
  bridgeUrl,
  connected,
  copied,
  onCopiedChange,
}: {
  sessionId: string | null;
  bridgeUrl: string;
  connected: boolean;
  copied: boolean;
  onCopiedChange: (value: string | null) => void;
}) {
  const [sessionUrl, setSessionUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setSessionUrl(null);
      return;
    }

    setSessionUrl(
      `${window.location.origin}/design?${buildDesignSessionSearch(sessionId, bridgeUrl)}`,
    );
  }, [bridgeUrl, sessionId]);

  const agentPrompt = buildAgentPrompt(sessionUrl);
  const StatusIcon = connected ? Plug : Unplug;

  const copyAgentPrompt = useCallback(() => {
    void navigator.clipboard.writeText(agentPrompt);
    onCopiedChange("agent");
    setTimeout(() => onCopiedChange(null), 2000);
  }, [agentPrompt, onCopiedChange]);

  return (
    <Popover>
      <PopoverTrigger
        render={
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors duration-150 ease-smooth hover-only:hover:bg-surface-secondary hover-only:hover:text-foreground motion-reduce:transition-none"
          />
        }
      >
        <StatusIcon className="size-3" />
        <span className="max-sm:hidden">
          {connected ? "Canvas live" : "Canvas offline"}
        </span>
      </PopoverTrigger>
      <PopoverContent
        side="bottom"
        align="end"
        sideOffset={8}
        className="w-80 p-4"
      >
        <PopoverHeader>
          <PopoverTitle>Connect an agent</PopoverTitle>
          <PopoverDescription>
            Copy one prompt to connect Claude Code, Codex, Cursor, or another
            MCP-capable agent to this canvas.
          </PopoverDescription>
        </PopoverHeader>

        <div className="mt-4 rounded-lg border border-border bg-surface-secondary p-3">
          <pre className="max-h-40 overflow-y-auto whitespace-pre-wrap font-mono text-[11px] leading-5 text-foreground">
            {agentPrompt}
          </pre>
        </div>

        <Button size="sm" className="mt-3 w-full" onClick={copyAgentPrompt}>
          {copied ? (
            <Check className="mr-2 size-3.5" />
          ) : (
            <Copy className="mr-2 size-3.5" />
          )}
          {copied ? "Copied for your agent" : "Copy for agent"}
        </Button>
      </PopoverContent>
    </Popover>
  );
}

function ActionButton({
  icon,
  label,
  shortcut,
  onClick,
  disabled,
  active,
}: {
  icon: ReactNode;
  label: string;
  shortcut?: string;
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant={active ? "default" : "ghost"}
            size="icon-sm"
            onClick={onClick}
            disabled={disabled}
          />
        }
      >
        {icon}
      </TooltipTrigger>
      <TooltipContent side="bottom">
        {label}
        {shortcut && (
          <kbd className="ml-1.5 text-[10px] opacity-60">{shortcut}</kbd>
        )}
      </TooltipContent>
    </Tooltip>
  );
}
