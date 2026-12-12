import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/ui/select";

export default function SelectDescription() {
  return (
    <div className="flex flex-col gap-2">
      <Select>
        <SelectTrigger className="w-[200px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="aardvark">Aardvark</SelectItem>
          <SelectItem value="cat">Cat</SelectItem>
          <SelectItem value="dog">Dog</SelectItem>
          <SelectItem value="kangaroo">Kangaroo</SelectItem>
          <SelectItem value="panda">Panda</SelectItem>
          <SelectItem value="snake">Snake</SelectItem>
        </SelectContent>
      </Select>
      <p className="text-sm text-muted-foreground">Please select an animal.</p>
    </div>
  );
}
