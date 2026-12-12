import { NuqsAdapter } from "nuqs/adapters/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Theme Builder",
  description:
    "Create custom Prototyper UI themes with the interactive OKLCH color picker. Export CSS tokens for your project.",
  path: "/themes",
});

export default function ThemesLayout({ children }: { children: ReactNode }) {
  return (
    <NuqsAdapter>
      <Header borderOnScroll hideThemeToggle />
      {children}
    </NuqsAdapter>
  );
}
