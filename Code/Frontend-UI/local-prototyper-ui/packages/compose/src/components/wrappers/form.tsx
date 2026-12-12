"use client";

import { Form } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface FormProps {}

export function FormWrapper({
  props,
  children,
  emit,
}: ComponentRenderProps<FormProps>) {
  return (
    <Form
      onSubmit={(e) => {
        e.preventDefault();
        emit("submit");
      }}
      className="flex flex-col gap-4"
    >
      {children}
    </Form>
  );
}
