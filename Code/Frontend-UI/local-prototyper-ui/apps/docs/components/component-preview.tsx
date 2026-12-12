import * as React from "react";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Index } from "@/registry/__registry__";
import { highlight } from "fumadocs-core/highlight";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { ComponentPreviewClient } from "@/components/component-preview-client";

interface ComponentPreviewProps {
  name: string;
  align?: "center" | "start" | "end";
  className?: string;
}

export async function ComponentPreview({
  name,
  align = "center",
  className,
}: ComponentPreviewProps) {
  const entry = Index[name];

  let highlightedSource: React.ReactNode = null;
  let rawSource: string | undefined;

  if (entry) {
    const filePath = entry.files[0];
    if (filePath) {
      try {
        const absolutePath = join(process.cwd(), filePath);
        rawSource = await readFile(absolutePath, "utf-8");

        // Rewrite internal registry paths to distribution paths for display
        rawSource = rawSource.replace(
          /from\s+["']@\/registry\/(ui|lib)\//g,
          'from "@/components/$1/',
        );

        const highlighted = await highlight(rawSource, {
          lang: "tsx",
          themes: {
            light: "github-light",
            dark: "github-dark",
          },
        });

        highlightedSource = (
          <CodeBlock className="my-0">
            <Pre>{highlighted}</Pre>
          </CodeBlock>
        );
      } catch {
        // If source reading fails, continue without source display
      }
    }
  }

  return (
    <ComponentPreviewClient
      name={name}
      align={align}
      className={className}
      highlightedSource={highlightedSource}
      rawSource={rawSource}
    />
  );
}
