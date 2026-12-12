import { cn } from "@/lib/utils";

const statusStyles = {
  stable: "bg-accent text-muted-foreground",
  beta: "bg-accent text-muted-foreground",
  experimental: "bg-accent text-muted-foreground",
} as const;

const statusLabels = {
  stable: "Stable",
  beta: "Beta",
  experimental: "Experimental",
} as const;

export function SkillBadge({
  status,
  className,
}: {
  status: "stable" | "beta" | "experimental";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        statusStyles[status],
        className,
      )}
    >
      {statusLabels[status]}
    </span>
  );
}

export function VerifiedBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-muted-foreground",
        className,
      )}
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
      Verified
    </span>
  );
}
