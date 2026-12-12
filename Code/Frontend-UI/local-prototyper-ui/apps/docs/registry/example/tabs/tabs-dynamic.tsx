"use client";

import React from "react";

import { Button } from "@/registry/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/ui/tabs";

export default function TabsDynamic() {
  const [tabs, setTabs] = React.useState([
    { id: 1, title: "Tab 1", content: "Tab body 1" },
    { id: 2, title: "Tab 2", content: "Tab body 2" },
    { id: 3, title: "Tab 3", content: "Tab body 3" },
  ]);

  const addTab = () => {
    setTabs((tabs) => [
      ...tabs,
      {
        id: tabs.length + 1,
        title: `Tab ${tabs.length + 1}`,
        content: `Tab body ${tabs.length + 1}`,
      },
    ]);
  };

  const removeTab = () => {
    if (tabs.length > 1) {
      setTabs((tabs) => tabs.slice(0, -1));
    }
  };

  return (
    <Tabs defaultValue="1">
      <div className="flex justify-between gap-3">
        <TabsList aria-label="Dynamic tabs" style={{ flex: 1 }}>
          {tabs.map((item) => (
            <TabsTrigger key={item.id} value={String(item.id)}>
              {item.title}
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="flex gap-3">
          <Button variant="outline" onClick={addTab}>
            Add tab
          </Button>
          <Button variant="outline" onClick={removeTab}>
            Remove tab
          </Button>
        </div>
      </div>
      {tabs.map((item) => (
        <TabsContent key={item.id} value={String(item.id)}>
          {item.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
