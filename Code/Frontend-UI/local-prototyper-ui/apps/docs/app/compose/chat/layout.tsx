import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Compose Chat",
  description: "Chat interface for generating UI with AI using Compose specs.",
  path: "/compose/chat",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h1 className="sr-only">Compose Chat</h1>
      {children}
    </>
  );
}
