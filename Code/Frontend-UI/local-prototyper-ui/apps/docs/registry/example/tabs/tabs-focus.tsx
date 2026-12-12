import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/ui/tabs";
import { Input } from "@/registry/ui/text-field";

export default function TabsFocus() {
  return (
    <Tabs defaultValue="1">
      <TabsList aria-label="Notes app">
        <TabsTrigger value="1">Jane Doe</TabsTrigger>
        <TabsTrigger value="2">John Doe</TabsTrigger>
        <TabsTrigger value="3">Joe Bloggs</TabsTrigger>
      </TabsList>
      <TabsContent value="1">
        <label>
          Leave a note for Jane: <Input type="text" />
        </label>
      </TabsContent>
      <TabsContent value="2">Senatus Populusque Romanus.</TabsContent>
      <TabsContent value="3">Alea jacta est.</TabsContent>
    </Tabs>
  );
}
