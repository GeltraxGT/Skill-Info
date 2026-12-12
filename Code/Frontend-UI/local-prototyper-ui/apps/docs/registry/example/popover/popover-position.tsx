import { Button } from "@/registry/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover";

export default function PopoverPosition() {
  return (
    <div className="flex gap-4">
      <Popover>
        <PopoverTrigger render={<Button variant="outline" size="icon" />}>
          ⬅️
        </PopoverTrigger>
        <PopoverContent side="left" className="max-w-[150px]">
          <div className="p-4">
            In left-to-right, this is on the left. In right-to-left, this is on
            the right.
          </div>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button variant="outline" size="icon" />}>
          ⬆️
        </PopoverTrigger>
        <PopoverContent side="top" className="max-w-[150px]">
          <div className="p-4">This popover is above the button.</div>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button variant="outline" size="icon" />}>
          ⬇️
        </PopoverTrigger>
        <PopoverContent side="bottom" className="max-w-[150px]">
          <div className="p-4">This popover is below the button.</div>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button variant="outline" size="icon" />}>
          ➡️
        </PopoverTrigger>
        <PopoverContent side="right" className="max-w-[150px]">
          <div className="p-4">
            In left-to-right, this is on the right. In right-to-left, this is on
            the left.
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
