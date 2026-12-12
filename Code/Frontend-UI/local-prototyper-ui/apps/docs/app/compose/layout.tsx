import type { ReactNode } from "react";
import { Suspense } from "react";
import { Header } from "@/components/header";
import { ComposeNav } from "./compose-nav";

export default function ComposeLayout({ children }: { children: ReactNode }) {
  return (
    <div data-slot="compose-layout" className="flex h-screen flex-col">
      <Header />
      <ComposeNav />
      <Suspense>
        <main
          data-slot="compose-main"
          className="flex min-h-0 flex-1 flex-col bg-background"
        >
          {children}
        </main>
      </Suspense>
    </div>
  );
}
