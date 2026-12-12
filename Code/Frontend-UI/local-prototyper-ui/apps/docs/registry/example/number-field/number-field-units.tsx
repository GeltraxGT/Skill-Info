import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldSteppers,
} from "@/registry/ui/number-field";
import { FieldLabel } from "@/registry/ui/field";

export default function NumberFieldUnits() {
  return (
    <NumberField
      defaultValue={4}
      format={{
        style: "unit",
        unit: "inch",
        unitDisplay: "long",
      }}
    >
      <FieldLabel>Package width</FieldLabel>
      <NumberFieldGroup>
        <NumberFieldInput />
        <NumberFieldSteppers />
      </NumberFieldGroup>
    </NumberField>
  );
}
