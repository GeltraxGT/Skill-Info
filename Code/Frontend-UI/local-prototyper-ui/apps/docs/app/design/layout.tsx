import type { ReactNode } from "react";
import { NuqsAdapter } from "nuqs/adapters/next";
import type { Metadata } from "next";
import { Header } from "@/components/header";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Design",
  description:
    "AI-powered design workspace with live preview, theme controls, and agent-driven UI generation.",
  path: "/design",
});

export default function DesignLayout({ children }: { children: ReactNode }) {
  return (
    <NuqsAdapter>
      <Header borderOnScroll hideThemeToggle />
      {children}
    </NuqsAdapter>
  );
}
