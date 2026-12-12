import { Check } from "lucide-react";

import {
  Switch,
  SwitchTrack,
  SwitchThumb,
  SwitchIcon,
} from "@/registry/ui/switch";

export default function SwitchWithIcon() {
  return (
    <Switch size="lg">
      <SwitchTrack>
        <SwitchThumb>
          <SwitchIcon>
            <Check className="text-muted-foreground group-data-checked:text-primary" />
          </SwitchIcon>
        </SwitchThumb>
      </SwitchTrack>
      Notifications
    </Switch>
  );
}
