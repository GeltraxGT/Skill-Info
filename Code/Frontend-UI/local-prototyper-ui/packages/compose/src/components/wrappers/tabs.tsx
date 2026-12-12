"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp } from "../../react";

interface TabsProps {
  tabs: { label: string; value: string }[];
  value?: string;
  variant?: "default" | "line";
}

export function TabsWrapper({
  props,
  children,
  emit,
  bindings,
}: ComponentRenderProps<TabsProps>) {
  const { tabs = [], variant = "default" } = props;
  const [value, setValue] = useBoundProp<string>(props.value, bindings?.value);
  const activeTab = value ?? tabs[0]?.value;

  return (
    <Tabs
      value={activeTab}
      onValueChange={(val: string | null) => {
        if (val !== null) {
          setValue(val);
          emit("change");
        }
      }}
    >
      <TabsList variant={variant}>
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value={activeTab ?? ""}>{children}</TabsContent>
    </Tabs>
  );
}
