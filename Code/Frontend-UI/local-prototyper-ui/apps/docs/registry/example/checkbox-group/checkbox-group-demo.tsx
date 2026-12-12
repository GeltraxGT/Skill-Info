import {
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
} from "@/registry/ui/checkbox";
import { CheckboxGroup } from "@/registry/ui/checkbox-group";

export default function CheckboxGroupDemo() {
  return (
    <CheckboxGroup defaultValue={["react"]}>
      <Checkbox name="react" value="react">
        <CheckboxControl>
          <CheckboxIndicator />
        </CheckboxControl>
        React
      </Checkbox>
      <Checkbox name="vue" value="vue">
        <CheckboxControl>
          <CheckboxIndicator />
        </CheckboxControl>
        Vue
      </Checkbox>
      <Checkbox name="svelte" value="svelte">
        <CheckboxControl>
          <CheckboxIndicator />
        </CheckboxControl>
        Svelte
      </Checkbox>
    </CheckboxGroup>
  );
}
