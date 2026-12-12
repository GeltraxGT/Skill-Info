"use client";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useStateBinding } from "../../react";

interface AlertDialogProps {
  title: string;
  description?: string;
  action: string;
  cancel?: string;
  variant?: "default" | "destructive";
  openPath: string;
}

export function AlertDialogWrapper({
  props,
  emit,
}: ComponentRenderProps<AlertDialogProps>) {
  const {
    title,
    description,
    action,
    cancel = "Cancel",
    variant = "default",
    openPath,
  } = props;
  const [open, setOpen] = useStateBinding<boolean>(openPath);

  return (
    <AlertDialog open={open ?? false} onOpenChange={setOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description && (
            <AlertDialogDescription>{description}</AlertDialogDescription>
          )}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => emit("cancel")}>
            {cancel}
          </AlertDialogCancel>
          <AlertDialogAction
            variant={variant === "destructive" ? "destructive" : "default"}
            onClick={() => emit("confirm")}
          >
            {action}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
