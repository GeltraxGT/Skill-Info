import {
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
} from "@/registry/ui/checkbox";

export default function CheckboxReadonly() {
  return (
    <Checkbox defaultChecked readOnly>
      <CheckboxControl>
        <CheckboxIndicator />
      </CheckboxControl>
      Agree
    </Checkbox>
  );
}
