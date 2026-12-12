import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/ui/select";

export default function SelectReusable() {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium">Ice cream flavor</label>
      <Select>
        <SelectTrigger className="w-[200px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="chocolate">Chocolate</SelectItem>
          <SelectItem value="mint">Mint</SelectItem>
          <SelectItem value="strawberry">Strawberry</SelectItem>
          <SelectItem value="vanilla">Vanilla</SelectItem>
        </SelectContent>
      </Select>
      <p className="text-sm text-muted-foreground">Select a flavor</p>
    </div>
  );
}
