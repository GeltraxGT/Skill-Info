import * as React from "react";
import type { ComponentPropsWithoutRef } from "react";
import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { unified } from "unified";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export interface MachineMarkdownRenderResult {
  node: React.ReactNode;
  error: string | null;
}

const machineMarkdownComponents = {
  h1: ({ className, ...props }: ComponentPropsWithoutRef<"h1">) => (
    <h1
      className={cn(
        "mt-0 mb-5 text-[1.65rem] leading-tight font-[var(--machine-heading-weight)] text-machine-fg",
        className,
      )}
      {...props}
    />
  ),
  h2: ({ className, ...props }: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className={cn(
        "mt-[var(--machine-section-gap)] mb-4 text-[1.28rem] leading-tight font-[var(--machine-heading-weight)] text-machine-fg",
        className,
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className={cn(
        "mt-7 mb-3 text-[1.05rem] leading-tight font-[var(--machine-heading-weight)] text-machine-fg",
        className,
      )}
      {...props}
    />
  ),
  p: ({ className, ...props }: ComponentPropsWithoutRef<"p">) => (
    <p
      className={cn(
        "my-[var(--machine-block-gap)] text-machine-fg-muted",
        className,
      )}
      {...props}
    />
  ),
  ul: ({ className, ...props }: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className={cn(
        "my-[var(--machine-block-gap)] list-disc space-y-2 pl-6 text-machine-fg-muted marker:text-machine-fg-subtle",
        className,
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className={cn(
        "my-[var(--machine-block-gap)] list-decimal space-y-2 pl-6 text-machine-fg-muted marker:text-machine-fg-subtle",
        className,
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }: ComponentPropsWithoutRef<"li">) => (
    <li className={cn("pl-1", className)} {...props} />
  ),
  a: ({ className, href, ...props }: ComponentPropsWithoutRef<"a">) => {
    const isExternal = typeof href === "string" && /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={cn(
          "underline decoration-machine-fg-subtle decoration-1 underline-offset-3 transition-[color,opacity,decoration-color] duration-150 ease-smooth hover-only:hover:text-machine-fg hover-only:hover:decoration-machine-fg motion-reduce:transition-none",
          className,
        )}
        rel={isExternal ? "noopener noreferrer" : undefined}
        target={isExternal ? "_blank" : undefined}
        {...props}
      />
    );
  },
  blockquote: ({
    className,
    ...props
  }: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className={cn(
        "my-[var(--machine-block-gap)] border-l border-machine-rule pl-4 text-machine-fg-muted",
        className,
      )}
      {...props}
    />
  ),
  hr: ({ className, ...props }: ComponentPropsWithoutRef<"hr">) => (
    <hr className={cn("my-8 border-machine-rule", className)} {...props} />
  ),
  table: ({
    className,
    children,
    ...props
  }: ComponentPropsWithoutRef<"table">) => (
    <div className="my-[var(--machine-block-gap)] overflow-x-auto">
      <table
        className={cn(
          "w-full min-w-[32rem] border-collapse text-left text-machine-fg-muted",
          className,
        )}
        {...props}
      >
        {children}
      </table>
    </div>
  ),
  th: ({ className, ...props }: ComponentPropsWithoutRef<"th">) => (
    <th
      className={cn(
        "border border-machine-border bg-machine-panel px-3 py-2 text-[0.8rem] tracking-wide text-machine-fg",
        className,
      )}
      {...props}
    />
  ),
  td: ({ className, ...props }: ComponentPropsWithoutRef<"td">) => (
    <td
      className={cn(
        "border border-machine-border px-3 py-2 align-top",
        className,
      )}
      {...props}
    />
  ),
  pre: ({ className, ...props }: ComponentPropsWithoutRef<"pre">) => (
    <pre
      className={cn(
        "my-[var(--machine-block-gap)] overflow-x-auto border border-machine-border bg-machine-panel px-4 py-3 text-machine-fg",
        className,
      )}
      {...props}
    />
  ),
  code: ({ className, ...props }: ComponentPropsWithoutRef<"code">) => (
    <code
      className={cn(
        "text-[length:var(--machine-code-size)]",
        !className?.includes("language-") &&
          "rounded bg-machine-panel px-1.5 py-0.5 text-machine-fg",
        className,
      )}
      {...props}
    />
  ),
};

function createMachineMarkdownProcessor() {
  return unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: false });
}

export function renderMachineMarkdown(
  markdown: string,
): MachineMarkdownRenderResult {
  try {
    const processor = createMachineMarkdownProcessor();
    const tree = processor.runSync(processor.parse(markdown));
    const hastTree = tree as Parameters<typeof toJsxRuntime>[0];

    return {
      node: toJsxRuntime(hastTree, {
        Fragment,
        jsx,
        jsxs,
        components: machineMarkdownComponents,
      }),
      error: null,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown markdown parsing error";
    return {
      node: null,
      error: message,
    };
  }
}
