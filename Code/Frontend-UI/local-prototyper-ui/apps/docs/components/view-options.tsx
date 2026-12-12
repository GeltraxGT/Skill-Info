"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import {
  Copy,
  Check,
  Loader2,
  ChevronDown,
  ExternalLink,
  FileText,
} from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "@/registry/ui/popover";
import { fetchCachedText } from "@/lib/client-text-cache";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://prototyper-ui.com";

const MCP_CONFIG = Buffer.from(
  JSON.stringify({
    command: "npx",
    args: ["-y", "@prototyperco/mcp@latest"],
  }),
).toString("base64");

const CURSOR_DEEPLINK = `cursor://anysphere.cursor-deeplink/mcp/install?name=prototyper-ui&config=${MCP_CONFIG}`;
const VSCODE_DEEPLINK = `vscode:mcp/install?${encodeURIComponent(
  JSON.stringify({
    name: "prototyper-ui",
    command: "npx",
    args: ["-y", "@prototyperco/mcp@latest"],
  }),
)}`;

export function ViewOptions() {
  const pathname = usePathname();
  // "/docs/components/button" → "components/button"
  const slug = pathname.replace(/^\/docs\//, "");

  const [copyState, setCopyState] = React.useState<
    "idle" | "loading" | "copied"
  >("idle");

  async function handleCopy() {
    if (copyState !== "idle") return;
    setCopyState("loading");
    try {
      const text = await fetchCachedText(`/llms/${slug}`);
      await navigator.clipboard.writeText(text);
      setCopyState("copied");
      setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setCopyState("idle");
    }
  }

  const openInClaudeUrl = `https://claude.ai/new?q=${encodeURIComponent(
    `Read ${SITE_URL}/docs/${slug}, I want to ask questions about it.`,
  )}`;
  const openInChatGPTUrl = `https://chatgpt.com/?q=${encodeURIComponent(
    `Read ${SITE_URL}/docs/${slug}, I want to ask questions about it.`,
  )}`;

  return (
    <div className="flex items-center gap-1 shrink-0">
      <button
        onClick={handleCopy}
        disabled={copyState === "loading"}
        className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md text-xs font-medium text-muted-foreground hover-only:hover:bg-accent hover-only:hover:text-accent-foreground transition-colors duration-100 disabled:opacity-50 disabled:cursor-not-allowed"
        title="Copy page as Markdown"
      >
        {copyState === "loading" ? (
          <Loader2 className="size-3.5 animate-spin" />
        ) : copyState === "copied" ? (
          <Check className="size-3.5" />
        ) : (
          <Copy className="size-3.5" />
        )}
        <span>{copyState === "copied" ? "Copied!" : "Copy Markdown"}</span>
      </button>

      <Popover>
        <PopoverTrigger
          className="inline-flex items-center justify-center h-8 w-8 rounded-md text-muted-foreground hover-only:hover:bg-accent hover-only:hover:text-accent-foreground transition-colors duration-100"
          title="More options"
        >
          <ChevronDown className="size-3.5" />
        </PopoverTrigger>
        <PopoverContent
          align="end"
          side="bottom"
          sideOffset={4}
          className="p-1 min-w-[200px]"
        >
          <div className="flex flex-col">
            <a
              href={`/llms/${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-2 py-1.5 rounded-md text-sm hover-only:hover:bg-accent hover-only:hover:text-accent-foreground transition-colors duration-100"
            >
              <FileText className="size-3.5 text-muted-foreground" />
              View as Markdown
              <ExternalLink className="size-3 text-muted-foreground ml-auto" />
            </a>
            <a
              href={CURSOR_DEEPLINK}
              className="flex items-center gap-2 px-2 py-1.5 rounded-md text-sm hover-only:hover:bg-accent hover-only:hover:text-accent-foreground transition-colors duration-100"
            >
              <svg
                className="size-3.5 text-muted-foreground shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 1L3 7v10l9 6 9-6V7L12 1zm0 2.236L19.5 8.5v7l-7.5 5-7.5-5v-7L12 3.236z" />
              </svg>
              Add to Cursor
            </a>
            <a
              href={VSCODE_DEEPLINK}
              className="flex items-center gap-2 px-2 py-1.5 rounded-md text-sm hover-only:hover:bg-accent hover-only:hover:text-accent-foreground transition-colors duration-100"
            >
              <svg
                className="size-3.5 text-muted-foreground shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 19.06V4.94a1.5 1.5 0 0 0-.85-1.353zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" />
              </svg>
              Add to VS Code
            </a>
            <div className="h-px bg-border my-1" />
            <a
              href={openInClaudeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-2 py-1.5 rounded-md text-sm hover-only:hover:bg-accent hover-only:hover:text-accent-foreground transition-colors duration-100"
            >
              <svg
                className="size-3.5 text-muted-foreground shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M11.999 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.626 0 11.999 0zM7.03 8.38c.274-.87.548-1.73.83-2.588.01-.03.034-.077.064-.077.026 0 .047.038.06.066.222.48.448.958.674 1.436.106.223.213.446.32.67l-.006.008-1.942.485zm6.585 7.26h-3.23l-.86 2.56H7.91l3.41-9.512h1.36l3.412 9.512h-1.616l-.862-2.56zm4.38 2.56L14.572 8.68l2.03-.503 2.82 10.023h-1.427z" />
              </svg>
              Open in Claude
              <ExternalLink className="size-3 text-muted-foreground ml-auto" />
            </a>
            <a
              href={openInChatGPTUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-2 py-1.5 rounded-md text-sm hover-only:hover:bg-accent hover-only:hover:text-accent-foreground transition-colors duration-100"
            >
              <svg
                className="size-3.5 text-muted-foreground shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.896zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08-4.778 2.758a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
              </svg>
              Open in ChatGPT
              <ExternalLink className="size-3 text-muted-foreground ml-auto" />
            </a>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
