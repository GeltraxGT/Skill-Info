import { Button } from "@/registry/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover";
import { Switch } from "@/registry/ui/switch";

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Settings
      </PopoverTrigger>
      <PopoverContent>
        <div className="flex flex-col gap-4 p-4">
          <Switch defaultChecked>Wi-Fi</Switch>
          <Switch defaultChecked>Bluetooth</Switch>
          <Switch>Mute</Switch>
        </div>
      </PopoverContent>
    </Popover>
  );
}
