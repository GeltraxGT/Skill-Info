import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldSteppers,
} from "@/registry/ui/number-field";
import { FieldLabel } from "@/registry/ui/field";

export default function NumberFieldReadonly() {
  return (
    <NumberField readOnly value={32}>
      <FieldLabel>Read only</FieldLabel>
      <NumberFieldGroup>
        <NumberFieldInput />
        <NumberFieldSteppers />
      </NumberFieldGroup>
    </NumberField>
  );
}
