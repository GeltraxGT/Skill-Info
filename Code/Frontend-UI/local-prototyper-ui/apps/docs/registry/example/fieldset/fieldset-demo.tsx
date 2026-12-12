import {
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
} from "@/registry/ui/checkbox";
import { Fieldset, FieldsetLegend } from "@/registry/ui/fieldset";

export default function FieldsetDemo() {
  return (
    <Fieldset>
      <FieldsetLegend>Notifications</FieldsetLegend>
      <Checkbox name="email" defaultChecked>
        <CheckboxControl>
          <CheckboxIndicator />
        </CheckboxControl>
        Email notifications
      </Checkbox>
      <Checkbox name="sms">
        <CheckboxControl>
          <CheckboxIndicator />
        </CheckboxControl>
        SMS notifications
      </Checkbox>
      <Checkbox name="push">
        <CheckboxControl>
          <CheckboxIndicator />
        </CheckboxControl>
        Push notifications
      </Checkbox>
    </Fieldset>
  );
}
