"use client";

import * as React from "react";
import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import { cva } from "class-variance-authority";
import { ChevronDownIcon } from "lucide-react";

import { cn } from "../lib/utils";

function NavigationMenu({
  align = "start",
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Root.Props &
  Pick<NavigationMenuPrimitive.Positioner.Props, "align">) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className,
      )}
      {...props}
    >
      {children}
      <NavigationMenuPositioner align={align} />
    </NavigationMenuPrimitive.Root>
  );
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn(
        "gap-0 group flex flex-1 list-none items-center justify-center",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  );
}

const navigationMenuTriggerStyle = cva(
  cn(
    // Base
    "no-highlight inline-flex h-9 w-max cursor-pointer items-center justify-center",
    "rounded-md px-4 py-2 text-sm font-medium outline-none",
    "group/navigation-menu-trigger",
    // Transitions
    "transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth",
    "motion-reduce:transition-none motion-safe:active:scale-[0.98]",
    // Idle
    "bg-background",
    "hover-only:hover:bg-surface-secondary",
    "focus:bg-surface-secondary",
    "focus-visible:focus-ring",
    // Popup open
    "data-popup-open:bg-surface-secondary/50",
    "data-popup-open:hover-only:hover:bg-surface-secondary",
    "data-popup-open:focus:bg-surface-secondary",
    // Disabled
    "disabled:status-disabled",
  ),
);

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Trigger.Props) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), "group", className)}
      {...props}
    >
      {children}{" "}
      <ChevronDownIcon
        className={cn(
          "relative top-px ml-1 size-3",
          "transition-transform duration-250 motion-reduce:transition-none",
          "group-data-popup-open/navigation-menu-trigger:rotate-180",
        )}
        aria-hidden="true"
      />
    </NavigationMenuPrimitive.Trigger>
  );
}

function NavigationMenuContent({
  className,
  ...props
}: NavigationMenuPrimitive.Content.Props) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        // Layout
        "h-full w-auto p-2 pr-2.5",
        // Directional slide (Base UI activation direction)
        "data-ending-style:data-activation-direction=left:translate-x-[50%]",
        "data-ending-style:data-activation-direction=right:translate-x-[-50%]",
        "data-starting-style:data-activation-direction=left:translate-x-[-50%]",
        "data-starting-style:data-activation-direction=right:translate-x-[50%]",
        // Fade in/out
        "data-ending-style:opacity-0",
        "data-starting-style:opacity-0",
        // Transition
        "transition-[opacity,transform,translate] duration-[0.35s] ease-out-fluid",
        "motion-reduce:transition-none motion-reduce:animate-none",
        // Nested link focus reset
        "**:data-[slot=navigation-menu-link]:focus:ring-0",
        "**:data-[slot=navigation-menu-link]:focus:outline-none",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuPositioner({
  className,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  collisionPadding = { top: 5, bottom: 5, left: 20, right: 20 },
  collisionAvoidance = { side: "none" },
  ...props
}: NavigationMenuPrimitive.Positioner.Props) {
  return (
    <NavigationMenuPrimitive.Portal>
      <NavigationMenuPrimitive.Positioner
        data-slot="navigation-menu-positioner"
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        collisionAvoidance={collisionAvoidance}
        className={cn(
          // Base
          "isolate z-50",
          "h-(--positioner-height) w-(--positioner-width) max-w-(--available-width)",
          // Transition (positioner slides when switching items)
          "transition-[top,left,right,bottom] duration-[0.35s] ease-out-fluid",
          "motion-reduce:transition-none data-instant:transition-none",
          // Hover bridge — invisible pseudo-element connecting trigger to popup
          "before:absolute before:content-['']",
          "data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5",
          "data-[side=top]:before:bottom-[-10px] data-[side=top]:before:right-0 data-[side=top]:before:left-0 data-[side=top]:before:h-2.5",
          "data-[side=left]:before:right-[-10px] data-[side=left]:before:top-0 data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5",
          "data-[side=right]:before:left-[-10px] data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:w-2.5",
          className,
        )}
        {...props}
      >
        <NavigationMenuPrimitive.Popup
          data-slot="navigation-menu-popup"
          className={cn(
            // Layout
            "relative w-(--popup-width) h-(--popup-height)",
            "origin-(--transform-origin)",
            // Surface
            "bg-overlay text-overlay-foreground rounded-lg shadow-overlay outline-none",
            // Enter
            "data-starting-style:scale-90 data-starting-style:opacity-0",
            // Exit (standard ease per Base UI, not ease-out-fluid)
            "data-ending-style:scale-90 data-ending-style:opacity-0",
            "data-ending-style:duration-150 data-ending-style:easing-[ease]",
            // Transition
            "transition-[opacity,transform,width,height,scale,translate] duration-[0.35s] ease-out-fluid",
            "motion-reduce:transition-none",
          )}
        >
          <NavigationMenuPrimitive.Viewport
            data-slot="navigation-menu-viewport"
            className="relative size-full overflow-hidden"
          />
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  );
}

function NavigationMenuLink({
  className,
  ...props
}: NavigationMenuPrimitive.Link.Props) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        // Base
        "no-highlight flex cursor-pointer items-center gap-1.5 rounded-md p-2 text-sm outline-none",
        // Transitions
        "transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth",
        "motion-reduce:transition-none",
        // Hover & focus
        "hover-only:hover:bg-accent hover-only:hover:text-accent-foreground",
        "focus:bg-accent focus:text-accent-foreground",
        "focus-visible:focus-ring",
        // Active state (current page — Base UI sets boolean data-active)
        "data-active:bg-accent",
        "data-active:hover-only:hover:bg-accent-hover",
        "data-active:focus:bg-accent-hover",
        // Press feedback
        "motion-safe:active:scale-[0.98]",
        // Icons
        "[&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Icon>) {
  return (
    <NavigationMenuPrimitive.Icon
      data-slot="navigation-menu-indicator"
      className={cn(
        "data-open:animate-in data-closed:animate-out data-closed:fade-out data-open:fade-in motion-reduce:animate-none top-full z-1 flex h-1.5 items-end justify-center overflow-hidden",
        className,
      )}
      {...props}
    >
      <div
        data-slot="navigation-menu-indicator-arrow"
        className="bg-border rounded-tl-sm shadow-overlay relative top-[60%] h-2 w-2 rotate-45"
      />
    </NavigationMenuPrimitive.Icon>
  );
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
  NavigationMenuPositioner,
};

export type NavigationMenuProps = React.ComponentProps<typeof NavigationMenu>;
export type NavigationMenuContentProps = React.ComponentProps<
  typeof NavigationMenuContent
>;
export type NavigationMenuItemProps = React.ComponentProps<
  typeof NavigationMenuItem
>;
export type NavigationMenuTriggerProps = React.ComponentProps<
  typeof NavigationMenuTrigger
>;
export type NavigationMenuLinkProps = React.ComponentProps<
  typeof NavigationMenuLink
>;
