"use client";

import { cn } from "../lib/utils";

const maxWidthMap = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  full: "max-w-full",
} as const;

const paddingMap = {
  none: "",
  sm: "px-3",
  md: "px-6",
  lg: "px-8",
} as const;

function Container({
  className,
  maxWidth = "5xl",
  padding = "md",
  centered = true,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  maxWidth?: keyof typeof maxWidthMap;
  padding?: keyof typeof paddingMap;
  centered?: boolean;
}) {
  return (
    <div
      data-slot="container"
      className={cn(
        maxWidthMap[maxWidth],
        paddingMap[padding],
        centered && "mx-auto",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export { Container };

export type ContainerProps = React.ComponentProps<typeof Container>;
