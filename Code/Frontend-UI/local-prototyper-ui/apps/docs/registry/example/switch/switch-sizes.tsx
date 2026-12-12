import { Switch, SwitchTrack, SwitchThumb } from "@/registry/ui/switch";

export default function SwitchSizes() {
  return (
    <div className="flex flex-col gap-4">
      <Switch size="sm">
        <SwitchTrack>
          <SwitchThumb />
        </SwitchTrack>
        Small
      </Switch>
      <Switch size="md">
        <SwitchTrack>
          <SwitchThumb />
        </SwitchTrack>
        Medium
      </Switch>
      <Switch size="lg">
        <SwitchTrack>
          <SwitchThumb />
        </SwitchTrack>
        Large
      </Switch>
    </div>
  );
}
