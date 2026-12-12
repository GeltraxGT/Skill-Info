import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldSteppers,
} from "@/registry/ui/number-field";
import { FieldLabel } from "@/registry/ui/field";

export default function NumberFieldFormatting() {
  return (
    <NumberField
      defaultValue={0}
      format={{
        signDisplay: "exceptZero",
        minimumFractionDigits: 1,
        maximumFractionDigits: 2,
      }}
    >
      <FieldLabel>Adjust exposure</FieldLabel>
      <NumberFieldGroup>
        <NumberFieldInput />
        <NumberFieldSteppers />
      </NumberFieldGroup>
    </NumberField>
  );
}
