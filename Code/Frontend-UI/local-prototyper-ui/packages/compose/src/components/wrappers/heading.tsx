"use client";

import type { ComponentRenderProps } from "../../react";

interface HeadingProps {
  text: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

const levelClasses: Record<number, string> = {
  1: "text-3xl font-bold tracking-tight",
  2: "text-2xl font-semibold tracking-tight",
  3: "text-xl font-semibold",
  4: "text-lg font-semibold",
  5: "text-base font-medium",
  6: "text-sm font-medium",
};

export function HeadingWrapper({ props }: ComponentRenderProps<HeadingProps>) {
  const { text, level = 2 } = props;
  const Tag = `h${level}` as const;

  return (
    <Tag data-slot="heading" className={levelClasses[level] ?? levelClasses[2]}>
      {text}
    </Tag>
  );
}
