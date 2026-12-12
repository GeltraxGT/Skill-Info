"use client";

import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";

import { cn } from "../lib/utils";

function Toolbar({ className, ...props }: ToolbarPrimitive.Root.Props) {
  return (
    <ToolbarPrimitive.Root
      data-slot="toolbar"
      className={cn(
        "flex gap-2",
        "data-[orientation=vertical]:flex-col",
        "data-disabled:status-disabled",
        className,
      )}
      {...props}
    />
  );
}

function ToolbarButton({ className, ...props }: ToolbarPrimitive.Button.Props) {
  return (
    <ToolbarPrimitive.Button
      data-slot="toolbar-button"
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium transform-gpu transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-150 ease-smooth",
        "motion-safe:active:scale-[0.97] motion-safe:active:bg-muted",
        "motion-reduce:transition-none",
        "no-highlight",
        "focus-visible:focus-ring focus-visible:z-10",
        "disabled:status-disabled",
        "hover-only:hover:bg-accent hover-only:hover:text-accent-foreground",
        "h-9 px-3",
        className,
      )}
      {...props}
    />
  );
}

function ToolbarLink({ className, ...props }: ToolbarPrimitive.Link.Props) {
  return (
    <ToolbarPrimitive.Link
      data-slot="toolbar-link"
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium transform-gpu transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-150 ease-smooth",
        "motion-safe:active:scale-[0.97] motion-safe:active:bg-muted",
        "motion-reduce:transition-none",
        "no-highlight",
        "focus-visible:focus-ring focus-visible:z-10",
        "hover-only:hover:bg-accent hover-only:hover:text-accent-foreground",
        "h-9 px-3",
        className,
      )}
      {...props}
    />
  );
}

function ToolbarGroup({ className, ...props }: ToolbarPrimitive.Group.Props) {
  return (
    <ToolbarPrimitive.Group
      data-slot="toolbar-group"
      className={cn(
        "flex items-center",
        "[&>*]:rounded-none [&>*:first-child]:rounded-s-md [&>*:last-child]:rounded-e-md",
        "[&>*]:focus-within:z-10",
        "data-disabled:status-disabled",
        className,
      )}
      {...props}
    />
  );
}

function ToolbarSeparator({
  className,
  orientation = "vertical",
  ...props
}: ToolbarPrimitive.Separator.Props) {
  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border-light",
        orientation === "horizontal"
          ? "h-[1px] w-full"
          : "h-5 self-center w-[1px]",
        className,
      )}
      {...props}
    />
  );
}

function ToolbarInput({ className, ...props }: ToolbarPrimitive.Input.Props) {
  return (
    <ToolbarPrimitive.Input
      data-slot="toolbar-input"
      className={cn(
        "flex h-9 w-full rounded-md border border-field-border bg-field-background px-3 py-1 text-sm shadow-field transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth",
        "motion-reduce:transition-none",
        "file:border-0 file:bg-transparent file:text-sm file:font-medium",
        "placeholder:text-muted-foreground",
        "hover-only:border-field-border-hover",
        "focus-visible:focus-field-ring",
        "disabled:status-disabled",
        className,
      )}
      {...props}
    />
  );
}

export {
  Toolbar,
  ToolbarButton,
  ToolbarLink,
  ToolbarGroup,
  ToolbarSeparator,
  ToolbarInput,
};

export type ToolbarProps = React.ComponentProps<typeof Toolbar>;
export type ToolbarButtonProps = React.ComponentProps<typeof ToolbarButton>;
