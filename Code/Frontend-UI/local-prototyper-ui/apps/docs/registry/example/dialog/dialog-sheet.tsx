import { Button } from "@/registry/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/ui/dialog";
import { FieldLabel } from "@/registry/ui/field";
import { Switch } from "@/registry/ui/switch";
import { TextField, Input } from "@/registry/ui/text-field";

export default function DialogSheet() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Open Settings
      </DialogTrigger>
      <DialogContent side="right">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Manage your account preferences and notification settings.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-6 py-2">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-medium">Profile</p>
            <TextField>
              <FieldLabel>Display Name</FieldLabel>
              <Input placeholder="Your name" />
            </TextField>
            <TextField>
              <FieldLabel>Email</FieldLabel>
              <Input type="email" placeholder="you@example.com" />
            </TextField>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium">Notifications</p>
            <div className="flex items-center justify-between">
              <span className="text-sm">Email notifications</span>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Marketing emails</span>
              <Switch />
            </div>
          </div>
        </div>
        <DialogFooter showCloseButton>
          <DialogClose render={<Button />}>Save changes</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
