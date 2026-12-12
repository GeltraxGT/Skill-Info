import { Button } from "@/registry/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover";

export default function PopoverOffset() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Offset
      </PopoverTrigger>
      <PopoverContent sideOffset={50}>
        <div className="p-4">Offset by an additional 50px.</div>
      </PopoverContent>
    </Popover>
  );
}
