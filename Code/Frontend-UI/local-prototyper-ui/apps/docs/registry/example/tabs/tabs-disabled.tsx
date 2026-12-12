import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/ui/tabs";

export default function TabsDisabled() {
  return (
    <Tabs defaultValue="mouse">
      <TabsList aria-label="Input settings">
        <TabsTrigger value="mouse" disabled>
          Mouse Settings
        </TabsTrigger>
        <TabsTrigger value="keyboard" disabled>
          Keyboard Settings
        </TabsTrigger>
        <TabsTrigger value="gamepad" disabled>
          Gamepad Settings
        </TabsTrigger>
      </TabsList>
      <TabsContent value="mouse">Mouse Settings</TabsContent>
      <TabsContent value="keyboard">Keyboard Settings</TabsContent>
      <TabsContent value="gamepad">Gamepad Settings</TabsContent>
    </Tabs>
  );
}
