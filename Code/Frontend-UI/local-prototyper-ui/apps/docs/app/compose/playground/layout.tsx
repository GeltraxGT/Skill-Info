import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Compose Playground",
  description:
    "Interactive playground for building and testing Compose UI specs.",
  path: "/compose/playground",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
