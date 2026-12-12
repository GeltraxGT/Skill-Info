import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldSteppers,
} from "@/registry/ui/number-field";
import { FieldDescription, FieldLabel } from "@/registry/ui/field";

export default function NumberfieldReusable() {
  return (
    <NumberField required>
      <FieldLabel>Cookies</FieldLabel>
      <NumberFieldGroup>
        <NumberFieldInput />
        <NumberFieldSteppers />
      </NumberFieldGroup>
      <FieldDescription>Please enter a number</FieldDescription>
    </NumberField>
  );
}
