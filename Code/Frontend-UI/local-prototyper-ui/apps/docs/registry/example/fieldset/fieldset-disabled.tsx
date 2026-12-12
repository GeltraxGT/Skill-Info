import {
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
} from "@/registry/ui/checkbox";
import { Fieldset, FieldsetLegend } from "@/registry/ui/fieldset";

export default function FieldsetDisabled() {
  return (
    <Fieldset disabled>
      <FieldsetLegend>Notifications (disabled)</FieldsetLegend>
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
    </Fieldset>
  );
}
