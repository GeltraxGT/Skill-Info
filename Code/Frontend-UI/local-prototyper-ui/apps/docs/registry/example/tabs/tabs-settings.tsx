import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/ui/tabs";
import { FieldLabel } from "@/registry/ui/field";
import { Input, TextField } from "@/registry/ui/text-field";
import { Button } from "@/registry/ui/button";

export default function TabsSettings() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-md">
      <TabsList aria-label="Settings">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <form className="flex flex-col gap-4 pt-2">
          <TextField>
            <FieldLabel>Name</FieldLabel>
            <Input placeholder="Your name" />
          </TextField>
          <TextField>
            <FieldLabel>Email</FieldLabel>
            <Input type="email" placeholder="your@email.com" />
          </TextField>
          <Button type="submit" className="w-fit">
            Save changes
          </Button>
        </form>
      </TabsContent>
      <TabsContent value="password">
        <form className="flex flex-col gap-4 pt-2">
          <TextField>
            <FieldLabel>Current password</FieldLabel>
            <Input type="password" />
          </TextField>
          <TextField>
            <FieldLabel>New password</FieldLabel>
            <Input type="password" />
          </TextField>
          <Button type="submit" className="w-fit">
            Update password
          </Button>
        </form>
      </TabsContent>
    </Tabs>
  );
}
