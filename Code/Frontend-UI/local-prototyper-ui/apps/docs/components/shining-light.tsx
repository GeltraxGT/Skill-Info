import { useId } from "react";
import { cn } from "@/lib/utils";

export function TopLeftShiningLight({ className }: { className?: string }) {
  const id = useId();
  const filterId = `${id}-blur`;
  const grad1Id = `${id}-g1`;
  const grad2Id = `${id}-g2`;
  const grad3Id = `${id}-g3`;

  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none h-[500px] w-[600px]", className)}
      viewBox="0 0 600 500"
      fill="none"
      preserveAspectRatio="none"
      style={{ mixBlendMode: "lighten" }}
    >
      <defs>
        <filter id={filterId}>
          <feGaussianBlur stdDeviation="60" />
        </filter>
        <radialGradient id={grad1Id} cx="50%" cy="0%" r="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.12" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={grad2Id} cx="30%" cy="0%" r="80%">
          <stop offset="0%" stopColor="white" stopOpacity="0.08" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={grad3Id} cx="60%" cy="10%" r="70%">
          <stop offset="0%" stopColor="white" stopOpacity="0.06" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        cx="150"
        cy="0"
        rx="350"
        ry="200"
        fill={`url(#${grad1Id})`}
        filter={`url(#${filterId})`}
      />
      <ellipse
        cx="100"
        cy="50"
        rx="250"
        ry="150"
        fill={`url(#${grad2Id})`}
        filter={`url(#${filterId})`}
      />
      <ellipse
        cx="250"
        cy="30"
        rx="200"
        ry="120"
        fill={`url(#${grad3Id})`}
        filter={`url(#${filterId})`}
      />
    </svg>
  );
}

export function TopRightShiningLight({ className }: { className?: string }) {
  const id = useId();
  const filterId = `${id}-blur`;
  const grad1Id = `${id}-g1`;
  const grad2Id = `${id}-g2`;
  const grad3Id = `${id}-g3`;

  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none h-[500px] w-[600px]", className)}
      viewBox="0 0 600 500"
      fill="none"
      preserveAspectRatio="none"
      style={{ mixBlendMode: "lighten" }}
    >
      <defs>
        <filter id={filterId}>
          <feGaussianBlur stdDeviation="60" />
        </filter>
        <radialGradient id={grad1Id} cx="50%" cy="0%" r="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.12" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={grad2Id} cx="70%" cy="0%" r="80%">
          <stop offset="0%" stopColor="white" stopOpacity="0.08" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={grad3Id} cx="40%" cy="10%" r="70%">
          <stop offset="0%" stopColor="white" stopOpacity="0.06" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        cx="450"
        cy="0"
        rx="350"
        ry="200"
        fill={`url(#${grad1Id})`}
        filter={`url(#${filterId})`}
      />
      <ellipse
        cx="500"
        cy="50"
        rx="250"
        ry="150"
        fill={`url(#${grad2Id})`}
        filter={`url(#${filterId})`}
      />
      <ellipse
        cx="350"
        cy="30"
        rx="200"
        ry="120"
        fill={`url(#${grad3Id})`}
        filter={`url(#${filterId})`}
      />
    </svg>
  );
}
