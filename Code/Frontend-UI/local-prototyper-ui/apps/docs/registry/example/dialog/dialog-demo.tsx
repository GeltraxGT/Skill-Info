import { Button } from "@/registry/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/ui/dialog";
import { FieldLabel } from "@/registry/ui/field";
import { TextField, Input } from "@/registry/ui/text-field";

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Sign up...
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Sign up</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <TextField autoFocus>
            <FieldLabel>First Name</FieldLabel>
            <Input />
          </TextField>
          <TextField>
            <FieldLabel>Last Name</FieldLabel>
            <Input />
          </TextField>
        </div>
        <DialogFooter>
          <DialogClose render={<Button type="submit" />}>
            Save changes
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
