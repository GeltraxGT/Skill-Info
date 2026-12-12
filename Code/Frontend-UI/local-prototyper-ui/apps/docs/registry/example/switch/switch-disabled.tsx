import { Switch, SwitchTrack, SwitchThumb } from "@/registry/ui/switch";

export default function SwitchDisabled() {
  return (
    <Switch disabled>
      <SwitchTrack>
        <SwitchThumb />
      </SwitchTrack>
      Airplane Mode
    </Switch>
  );
}
