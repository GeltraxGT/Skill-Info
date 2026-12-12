export default function Loading() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero skeleton */}
      <div className="flex flex-col items-center justify-center px-6 py-16 md:py-24">
        <div className="h-12 w-64 animate-pulse rounded-lg bg-surface md:h-16 md:w-80" />
        <div className="mt-4 h-6 w-96 max-w-full animate-pulse rounded-lg bg-surface" />
        <div className="mt-8 flex gap-4">
          <div className="h-11 w-36 animate-pulse rounded-lg bg-surface" />
          <div className="h-11 w-36 animate-pulse rounded-lg bg-surface" />
        </div>
      </div>

      {/* Mission skeleton */}
      <div className="mx-auto max-w-2xl space-y-4 px-6 py-16 md:py-24">
        <div className="h-4 w-full animate-pulse rounded bg-surface" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-surface" />
        <div className="h-4 w-full animate-pulse rounded bg-surface" />
        <div className="h-4 w-4/6 animate-pulse rounded bg-surface" />
      </div>

      {/* Showcase skeleton */}
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="mx-auto mb-4 h-8 w-64 animate-pulse rounded-lg bg-surface" />
        <div className="mx-auto mb-12 h-5 w-96 max-w-full animate-pulse rounded bg-surface" />
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-36 animate-pulse rounded-xl bg-surface" />
          ))}
        </div>
      </div>
    </main>
  );
}
