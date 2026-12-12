import { Switch, SwitchTrack, SwitchThumb } from "@/registry/ui/switch";

export default function SwitchReadonly() {
  return (
    <Switch readOnly defaultChecked>
      <SwitchTrack>
        <SwitchThumb />
      </SwitchTrack>
      Bluetooth
    </Switch>
  );
}
