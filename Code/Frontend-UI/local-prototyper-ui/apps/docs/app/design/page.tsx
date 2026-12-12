"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/registry/ui/skeleton";

const DesignWorkspace = dynamic(() => import("./design-workspace"), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen items-center justify-center bg-background">
      <Skeleton className="h-4 w-32" />
    </div>
  ),
});

export default function DesignPage() {
  return (
    <>
      <h1 className="sr-only">Design Workspace</h1>
      <DesignWorkspace />
    </>
  );
}
