import { Suspense } from "react";
import PlaygroundClient from "./playground-client";

function PlaygroundFallback() {
  return (
    <div
      data-slot="playground-loading"
      className="flex min-h-0 flex-1 flex-col bg-background"
    >
      <div className="h-12 shrink-0 border-b bg-surface" />
      <div className="grid min-h-0 flex-1 gap-px bg-border md:grid-cols-2">
        <div className="bg-background p-4">
          <div className="h-full animate-pulse rounded-md bg-surface motion-reduce:animate-none" />
        </div>
        <div className="bg-background p-4">
          <div className="h-full animate-pulse rounded-md bg-surface motion-reduce:animate-none" />
        </div>
      </div>
    </div>
  );
}

export default function PlaygroundPage() {
  return (
    <>
      <h1 className="sr-only">Compose Playground</h1>
      <Suspense fallback={<PlaygroundFallback />}>
        <PlaygroundClient />
      </Suspense>
    </>
  );
}
