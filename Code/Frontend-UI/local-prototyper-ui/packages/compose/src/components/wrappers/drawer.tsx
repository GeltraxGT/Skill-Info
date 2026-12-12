"use client";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useStateBinding } from "../../react";

interface DrawerProps {
  title?: string;
  description?: string;
  direction?: "top" | "bottom" | "left" | "right";
  openPath: string;
}

export function DrawerWrapper({
  props,
  children,
  emit,
}: ComponentRenderProps<DrawerProps>) {
  const { title, description, openPath, direction = "bottom" } = props;
  const [open, setOpen] = useStateBinding<boolean>(openPath);

  return (
    <Drawer
      open={open ?? false}
      onOpenChange={(val: boolean) => {
        setOpen(val);
        if (!val) emit("close");
      }}
    >
      <DrawerContent direction={direction}>
        {(title || description) && (
          <DrawerHeader direction={direction}>
            {title && <DrawerTitle>{title}</DrawerTitle>}
            {description && (
              <DrawerDescription>{description}</DrawerDescription>
            )}
          </DrawerHeader>
        )}
        {children}
      </DrawerContent>
    </Drawer>
  );
}
