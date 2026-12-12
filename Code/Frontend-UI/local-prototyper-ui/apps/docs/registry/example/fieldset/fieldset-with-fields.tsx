import { Field, FieldLabel, FieldDescription } from "@/registry/ui/field";
import { Fieldset, FieldsetLegend } from "@/registry/ui/fieldset";
import { Input } from "@/registry/ui/input";

export default function FieldsetWithFields() {
  return (
    <Fieldset>
      <FieldsetLegend>Shipping Address</FieldsetLegend>
      <Field>
        <FieldLabel>Street</FieldLabel>
        <Input name="street" placeholder="123 Main St" />
      </Field>
      <Field>
        <FieldLabel>City</FieldLabel>
        <Input name="city" placeholder="San Francisco" />
      </Field>
      <Field>
        <FieldLabel>ZIP Code</FieldLabel>
        <Input name="zip" placeholder="94102" />
        <FieldDescription>5-digit ZIP code.</FieldDescription>
      </Field>
    </Fieldset>
  );
}
