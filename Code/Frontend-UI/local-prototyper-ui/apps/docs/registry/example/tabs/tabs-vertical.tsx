import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/ui/tabs";

export default function TabsVertical() {
  return (
    <Tabs defaultValue="1" orientation="vertical">
      <TabsList aria-label="Chat log orientation example">
        <TabsTrigger value="1">John Doe</TabsTrigger>
        <TabsTrigger value="2">Jane Doe</TabsTrigger>
        <TabsTrigger value="3">Joe Bloggs</TabsTrigger>
      </TabsList>
      <TabsContent value="1">
        There is no prior chat history with John Doe.
      </TabsContent>
      <TabsContent value="2">
        There is no prior chat history with Jane Doe.
      </TabsContent>
      <TabsContent value="3">
        There is no prior chat history with Joe Bloggs.
      </TabsContent>
    </Tabs>
  );
}
