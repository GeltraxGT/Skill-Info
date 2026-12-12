"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useStateBinding } from "../../react";

interface DialogProps {
  title: string;
  description?: string;
  openPath: string;
  side?: "top" | "bottom" | "left" | "right";
}

export function DialogWrapper({
  props,
  children,
}: ComponentRenderProps<DialogProps>) {
  const { title, description, openPath, side } = props;
  const [open, setOpen] = useStateBinding<boolean>(openPath);

  return (
    <Dialog open={open ?? false} onOpenChange={setOpen}>
      <DialogContent side={side}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
