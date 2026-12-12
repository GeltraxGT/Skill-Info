import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/ui/select";

export default function SelectTextSlots() {
  return (
    <Select>
      <SelectTrigger className="w-[200px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="read" className="flex flex-col items-start">
          <span className="font-medium">Read only</span>
          <span className="text-sm text-muted-foreground">Read only</span>
        </SelectItem>
        <SelectItem value="write" className="flex flex-col items-start">
          <span className="font-medium">Write</span>
          <span className="text-sm text-muted-foreground">
            Read and write only
          </span>
        </SelectItem>
        <SelectItem value="admin" className="flex flex-col items-start">
          <span className="font-medium">Admin</span>
          <span className="text-sm text-muted-foreground">Full access</span>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
