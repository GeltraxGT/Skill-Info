import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldSteppers,
} from "@/registry/ui/number-field";
import { FieldLabel } from "@/registry/ui/field";

export default function NumberFieldDescription() {
  return (
    <NumberField className="group" name="width" required>
      <FieldLabel>Width</FieldLabel>
      <NumberFieldGroup>
        <NumberFieldInput />
        <NumberFieldSteppers />
      </NumberFieldGroup>
      <p className="text-sm text-muted-foreground">
        Enter a width in centimeters.
      </p>
    </NumberField>
  );
}
