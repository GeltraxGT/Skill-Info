import { Button } from "@/registry/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover";

export default function PopoverContainerPadding() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Container Padding
      </PopoverTrigger>
      <PopoverContent side="top" className="max-w-[150px]">
        <div className="p-4">This is a popover.</div>
      </PopoverContent>
    </Popover>
  );
}
