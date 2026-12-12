"use client";

import type { ComponentProps, RefObject } from "react";
import type { CodeBlockProps } from "fumadocs-ui/components/codeblock";

import { useRef } from "react";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { useCopyButton } from "fumadocs-ui/utils/use-copy-button";
import { Check, Clipboard } from "lucide-react";
import { cn } from "@/lib/utils";

const MAX_LINES_FOR_LINE_NUMBERS = 20;

/**
 * Custom code block component wrapping Fumadocs CodeBlock.
 *
 * - Adds line numbers for blocks with more than 20 lines
 * - Uses a styled copy button with `.nd-copy-ignore` filtering
 * - Designed to be registered as the MDX `pre` override
 */
export function CustomCodeBlock({
  children,
  className,
  ...props
}: ComponentProps<"pre">) {
  const areaRef = useRef<HTMLDivElement>(null);

  // Count lines to decide whether to show line numbers
  const lineCount = countLines(children);
  const showLineNumbers = lineCount > MAX_LINES_FOR_LINE_NUMBERS;

  return (
    <CodeBlock
      {...(props as CodeBlockProps)}
      className={cn(
        showLineNumbers && "docs-code-block-line-numbers",
        className,
      )}
      // @ts-expect-error -- fumadocs viewportProps ref typing mismatch
      viewportProps={{ ref: areaRef }}
      Actions={(actionsProps) => (
        <div
          {...actionsProps}
          className={cn("empty:hidden", actionsProps.className)}
        >
          <CopyButton containerRef={areaRef} />
        </div>
      )}
    >
      <Pre>{children}</Pre>
    </CodeBlock>
  );
}

/**
 * Copy button using fumadocs `useCopyButton`.
 * Filters `.nd-copy-ignore` elements from clipboard text.
 */
function CopyButton({
  className,
  containerRef,
  ...props
}: ComponentProps<"button"> & {
  containerRef: RefObject<HTMLElement | null>;
}) {
  const [checked, onClick] = useCopyButton(() => {
    const pre = containerRef.current?.getElementsByTagName("pre").item(0);
    if (!pre) return;

    const clone = pre.cloneNode(true) as HTMLElement;
    clone.querySelectorAll(".nd-copy-ignore").forEach((node) => {
      node.replaceWith("\n");
    });

    void navigator.clipboard.writeText(clone.textContent ?? "");
  });

  return (
    <button
      type="button"
      aria-label={checked ? "Copied Text" : "Copy Text"}
      data-checked={checked || undefined}
      className={cn(
        "inline-flex items-center justify-center rounded-md p-1.5",
        "text-fd-muted-foreground transition-colors duration-100",
        "hover:text-fd-accent-foreground",
        "data-[checked]:text-fd-accent-foreground",
        className,
      )}
      onClick={onClick}
      {...props}
    >
      {checked ? (
        <Check className="size-3.5" />
      ) : (
        <Clipboard className="size-3.5" />
      )}
    </button>
  );
}

/**
 * Recursively extract text from React children and count newlines.
 */
function countLines(node: unknown): number {
  const text = extractText(node);
  return text.split("\n").length;
}

function extractText(node: unknown): string {
  if (typeof node === "string") return node;
  if (typeof node !== "object" || node === null) return "";

  // React element with props.children
  if ("props" in node) {
    const props = (node as { props?: { children?: unknown } }).props;
    if (props?.children) {
      if (Array.isArray(props.children)) {
        return props.children.map(extractText).join("");
      }
      return extractText(props.children);
    }
  }

  return "";
}
