import { Switch, SwitchTrack, SwitchThumb } from "@/registry/ui/switch";

export default function SwitchDemo() {
  return (
    <Switch>
      <SwitchTrack>
        <SwitchThumb />
      </SwitchTrack>
      Low power mode
    </Switch>
  );
}
