import {
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
} from "@/registry/ui/checkbox";
import { CheckboxGroup } from "@/registry/ui/checkbox-group";

export default function CheckboxGroupDisabled() {
  return (
    <CheckboxGroup defaultValue={["terms"]} disabled>
      <Checkbox name="terms" value="terms">
        <CheckboxControl>
          <CheckboxIndicator />
        </CheckboxControl>
        Accept terms
      </Checkbox>
      <Checkbox name="privacy" value="privacy">
        <CheckboxControl>
          <CheckboxIndicator />
        </CheckboxControl>
        Accept privacy policy
      </Checkbox>
    </CheckboxGroup>
  );
}
