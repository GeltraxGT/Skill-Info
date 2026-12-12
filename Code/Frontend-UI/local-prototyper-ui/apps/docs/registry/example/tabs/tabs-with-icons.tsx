import { Music, ImageIcon, Video } from "lucide-react";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/ui/tabs";

export default function TabsWithIcons() {
  return (
    <Tabs defaultValue="music">
      <TabsList aria-label="Media library">
        <TabsTrigger value="music">
          <Music /> Music
        </TabsTrigger>
        <TabsTrigger value="photos">
          <ImageIcon /> Photos
        </TabsTrigger>
        <TabsTrigger value="videos">
          <Video /> Videos
        </TabsTrigger>
      </TabsList>
      <TabsContent value="music">
        Browse and manage your music collection.
      </TabsContent>
      <TabsContent value="photos">
        View, organize, and share your photo albums.
      </TabsContent>
      <TabsContent value="videos">
        Watch and manage your saved video clips.
      </TabsContent>
    </Tabs>
  );
}
