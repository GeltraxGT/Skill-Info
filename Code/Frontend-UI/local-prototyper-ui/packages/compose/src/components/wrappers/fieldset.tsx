"use client";

import { Fieldset, FieldsetLegend } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface FieldsetProps {
  legend?: string;
  disabled?: boolean;
}

export function FieldsetWrapper({
  props,
  children,
}: ComponentRenderProps<FieldsetProps>) {
  const { legend, disabled = false } = props;

  return (
    <Fieldset disabled={disabled}>
      {legend && <FieldsetLegend>{legend}</FieldsetLegend>}
      {children}
    </Fieldset>
  );
}
