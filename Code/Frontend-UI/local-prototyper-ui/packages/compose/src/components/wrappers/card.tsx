"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import type { ReactNode } from "react";
import { getIcon } from "./icon";

interface CardProps {
  title?: string;
  description?: string;
  variant?: "default" | "secondary" | "tertiary" | "elevated" | "transparent";
  interactive?: boolean;
  className?: string;
  header?: boolean | string;
  footer?: ReactNode;
  titleSlot?: ReactNode;
  descriptionSlot?: ReactNode;
  /** Lucide icon name in kebab-case shown above the title */
  icon?: string;
}

export function CardWrapper({
  props,
  children,
}: ComponentRenderProps<CardProps>) {
  const {
    title,
    description,
    variant = "default",
    interactive,
    className,
    header,
    footer,
    titleSlot,
    descriptionSlot,
    icon,
  } = props;

  const resolvedTitle = titleSlot ?? title;
  const resolvedDescription = descriptionSlot ?? description;
  const showHeader =
    header !== false &&
    (resolvedTitle || resolvedDescription || header || icon);

  const IconComponent = icon ? getIcon(icon) : null;

  return (
    <Card variant={variant} interactive={interactive} className={className}>
      {showHeader && (
        <CardHeader>
          {IconComponent && (
            <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <IconComponent size={20} className="text-primary" />
            </div>
          )}
          {typeof header === "string" && !resolvedTitle ? (
            <CardTitle>{header}</CardTitle>
          ) : (
            resolvedTitle && <CardTitle>{resolvedTitle}</CardTitle>
          )}
          {resolvedDescription && (
            <CardDescription>{resolvedDescription}</CardDescription>
          )}
        </CardHeader>
      )}
      {children && (
        <CardContent className="flex flex-col gap-3">{children}</CardContent>
      )}
      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  );
}
