import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/ui/tabs";

export default function TabsLine() {
  return (
    <Tabs defaultValue="overview">
      <TabsList variant="line" aria-label="Project dashboard">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        A summary of your project status and key metrics.
      </TabsContent>
      <TabsContent value="activity">
        Recent commits, pull requests, and team updates.
      </TabsContent>
      <TabsContent value="settings">
        Configure repository access, webhooks, and integrations.
      </TabsContent>
    </Tabs>
  );
}
