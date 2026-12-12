import {
  Field,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/registry/ui/field";
import { Input } from "@/registry/ui/text-field";

export default function FieldFieldset() {
  return (
    <FieldSet>
      <FieldLegend>Shipping Address</FieldLegend>
      <Field>
        <FieldLabel>Street</FieldLabel>
        <Input placeholder="123 Main St" />
      </Field>
      <FieldSeparator />
      <Field>
        <FieldLabel>City</FieldLabel>
        <Input placeholder="San Francisco" />
      </Field>
      <FieldSeparator />
      <Field>
        <FieldLabel>Zip code</FieldLabel>
        <Input placeholder="94102" />
      </Field>
    </FieldSet>
  );
}
