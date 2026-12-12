import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Compose Catalog",
  description:
    "Browse all available Compose components with props, events, and live previews.",
  path: "/compose/catalog",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h1 className="sr-only">Compose Catalog</h1>
      {children}
    </>
  );
}
