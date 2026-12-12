import {
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
} from "@/registry/ui/checkbox";
import { Field, FieldContent, FieldDescription } from "@/registry/ui/field";

export default function FieldWithCheckbox() {
  return (
    <Field orientation="horizontal">
      <Checkbox>
        <CheckboxControl>
          <CheckboxIndicator />
        </CheckboxControl>
      </Checkbox>
      <FieldContent>
        <span className="text-sm font-medium leading-snug">
          Accept terms and conditions
        </span>
        <FieldDescription>
          You agree to our Terms of Service and Privacy Policy.
        </FieldDescription>
      </FieldContent>
    </Field>
  );
}
