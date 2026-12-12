import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Index } from "@/registry/__registry__";
import { highlight } from "fumadocs-core/highlight";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { ComponentSourceCollapsible } from "@/components/component-source-collapsible";

interface ComponentSourceProps {
  name: string;
}

export async function ComponentSource({ name }: ComponentSourceProps) {
  const entry = Index[name];

  if (!entry) {
    return (
      <p className="text-sm text-muted-foreground">
        Component{" "}
        <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">
          {name}
        </code>{" "}
        not found in registry.
      </p>
    );
  }

  const filePath = entry.files[0];
  if (!filePath) {
    return null;
  }

  const absolutePath = join(process.cwd(), filePath);
  const source = await readFile(absolutePath, "utf-8");

  const highlighted = await highlight(source, {
    lang: "tsx",
    themes: {
      light: "github-light",
      dark: "github-dark",
    },
  });

  return (
    <ComponentSourceCollapsible>
      <CodeBlock className="my-0">
        <Pre>{highlighted}</Pre>
      </CodeBlock>
    </ComponentSourceCollapsible>
  );
}
