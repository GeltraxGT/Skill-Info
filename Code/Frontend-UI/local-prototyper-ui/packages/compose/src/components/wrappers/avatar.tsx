"use client";

import { Avatar, AvatarImage, AvatarFallback } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface AvatarProps {
  src?: string;
  fallback: string;
  alt?: string;
  size?: "sm" | "default" | "lg";
}

export function AvatarWrapper({ props }: ComponentRenderProps<AvatarProps>) {
  const { src, fallback, alt, size = "default" } = props;

  return (
    <Avatar size={size}>
      {src && <AvatarImage src={src} alt={alt ?? fallback} />}
      <AvatarFallback>{fallback}</AvatarFallback>
    </Avatar>
  );
}
