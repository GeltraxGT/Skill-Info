"use client";

import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group";

import { cn } from "../lib/utils";

function CheckboxGroup({ className, ...props }: CheckboxGroupPrimitive.Props) {
  return (
    <CheckboxGroupPrimitive
      data-slot="checkbox-group"
      className={cn(
        "flex flex-col gap-2",
        "data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:gap-4",
        className,
      )}
      {...props}
    />
  );
}

export { CheckboxGroup };

export type CheckboxGroupProps = React.ComponentProps<typeof CheckboxGroup>;
