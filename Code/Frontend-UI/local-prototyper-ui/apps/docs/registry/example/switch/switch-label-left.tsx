import { Switch, SwitchTrack, SwitchThumb } from "@/registry/ui/switch";

export default function SwitchLabelLeft() {
  return (
    <Switch className="flex-row-reverse justify-between w-64">
      <SwitchTrack>
        <SwitchThumb />
      </SwitchTrack>
      Notifications
    </Switch>
  );
}
