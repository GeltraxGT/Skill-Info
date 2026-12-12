import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";
import { source } from "@/lib/source";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.pageTree}
      nav={{
        title: <span className="font-pixel">Prototyper UI</span>,
      }}
      githubUrl="https://github.com/PrototyperAI/prototyper-ui"
      links={[
        {
          text: "Gallery",
          url: "/gallery",
        },
      ]}
    >
      {children}
    </DocsLayout>
  );
}
