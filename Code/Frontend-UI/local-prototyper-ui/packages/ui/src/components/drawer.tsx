"use client";

import * as React from "react";
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils";

function Drawer({ ...props }: DrawerPrimitive.Root.Props) {
  return <DrawerPrimitive.Root data-slot="drawer" {...props} />;
}

function DrawerTrigger({ ...props }: DrawerPrimitive.Trigger.Props) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

function DrawerPortal({ ...props }: DrawerPrimitive.Portal.Props) {
  return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />;
}

function DrawerClose({ ...props }: DrawerPrimitive.Close.Props) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

function DrawerOverlay({
  className,
  ...props
}: DrawerPrimitive.Backdrop.Props) {
  return (
    <DrawerPrimitive.Backdrop
      data-slot="drawer-overlay"
      className={cn(
        "bg-overlay-backdrop supports-backdrop-filter:backdrop-blur-xs fixed inset-0 z-50 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

const drawerVariants = cva(
  [
    "bg-overlay text-overlay-foreground shadow-overlay flex h-auto flex-col text-sm fixed z-50 outline-none",
    "transition-transform duration-250 ease-out-fluid",
    "motion-reduce:transition-none",
  ],
  {
    variants: {
      direction: {
        bottom: "inset-x-0 bottom-0 mt-24 max-h-[80vh] rounded-t-xl border-t",
        top: "inset-x-0 top-0 mb-24 max-h-[80vh] rounded-b-xl border-b",
        left: "inset-y-0 left-0 w-3/4 rounded-r-xl border-r sm:max-w-sm",
        right: "inset-y-0 right-0 w-3/4 rounded-l-xl border-l sm:max-w-sm",
      },
    },
    defaultVariants: {
      direction: "bottom",
    },
  },
);

function DrawerContent({
  className,
  children,
  direction = "bottom",
  ...props
}: DrawerPrimitive.Popup.Props &
  VariantProps<typeof drawerVariants> & {
    direction?: "top" | "bottom" | "left" | "right";
  }) {
  return (
    <DrawerPortal>
      <DrawerOverlay />
      <DrawerPrimitive.Popup
        data-slot="drawer-content"
        data-drawer-direction={direction}
        className={cn(drawerVariants({ direction }), className)}
        {...props}
      >
        {direction === "bottom" && (
          <div className="bg-surface-tertiary mx-auto mt-4 h-1.5 w-[100px] shrink-0 rounded-full" />
        )}
        <DrawerPrimitive.Content>{children}</DrawerPrimitive.Content>
      </DrawerPrimitive.Popup>
    </DrawerPortal>
  );
}

function DrawerHeader({
  className,
  direction,
  ...props
}: React.ComponentProps<"div"> & { direction?: string }) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        "flex flex-col gap-0.5 p-4 md:gap-1.5",
        (direction === "bottom" || direction === "top") &&
          "text-center md:text-left",
        className,
      )}
      {...props}
    />
  );
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  );
}

function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn("text-foreground font-medium", className)}
      {...props}
    />
  );
}

function DrawerDescription({
  className,
  ...props
}: DrawerPrimitive.Description.Props) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  drawerVariants,
};

export type DrawerProps = React.ComponentProps<typeof Drawer>;
export type DrawerContentProps = React.ComponentProps<typeof DrawerContent>;
export type DrawerTriggerProps = React.ComponentProps<typeof DrawerTrigger>;
export type DrawerHeaderProps = React.ComponentProps<typeof DrawerHeader>;
export type DrawerFooterProps = React.ComponentProps<typeof DrawerFooter>;
export type DrawerTitleProps = React.ComponentProps<typeof DrawerTitle>;
