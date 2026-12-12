import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/ui/tabs";

export default function TabsDisabledDynamic() {
  const tabs = [
    { id: 1, title: "Mouse settings" },
    { id: 2, title: "Keyboard settings" },
    { id: 3, title: "Gamepad settings" },
  ];

  return (
    <Tabs defaultValue="1">
      <TabsList aria-label="Input settings">
        {tabs.map((item) => (
          <TabsTrigger
            key={item.id}
            value={String(item.id)}
            disabled={item.id === 2}
          >
            {item.title}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((item) => (
        <TabsContent key={item.id} value={String(item.id)}>
          {item.title}
        </TabsContent>
      ))}
    </Tabs>
  );
}
