import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldSteppers,
} from "@/registry/ui/number-field";
import { FieldLabel } from "@/registry/ui/field";

export default function NumberFieldCurrency() {
  return (
    <NumberField
      defaultValue={45}
      format={{
        style: "currency",
        currency: "EUR",
        currencyDisplay: "code",
        currencySign: "accounting",
      }}
    >
      <FieldLabel>Transaction amount</FieldLabel>
      <NumberFieldGroup>
        <NumberFieldInput />
        <NumberFieldSteppers />
      </NumberFieldGroup>
    </NumberField>
  );
}
