"use client";

import { ExternalLink } from "lucide-react";

interface OpenInPlaygroundProps {
  /** The spec object to open in the playground */
  spec: object;
  /** Button text (default: "Open in Playground") */
  label?: string;
}

export function OpenInPlayground({
  spec,
  label = "Open in Playground",
}: OpenInPlaygroundProps) {
  const encoded = encodeURIComponent(JSON.stringify(spec));
  const href = `/compose/playground?spec=${encoded}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm text-primary no-underline hover:underline"
    >
      {label}
      <ExternalLink className="size-3.5" />
    </a>
  );
}
