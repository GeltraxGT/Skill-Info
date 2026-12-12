import { Button } from "@/registry/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover";

export default function PopoverCrossOffset() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Cross offset
      </PopoverTrigger>
      <PopoverContent side="top" alignOffset={100}>
        <div className="p-4">Offset by an additional 100px.</div>
      </PopoverContent>
    </Popover>
  );
}
