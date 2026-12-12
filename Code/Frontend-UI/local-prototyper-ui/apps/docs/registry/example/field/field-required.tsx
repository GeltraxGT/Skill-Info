import { Field, FieldDescription, FieldLabel } from "@/registry/ui/field";
import { Input } from "@/registry/ui/text-field";

export default function FieldRequired() {
  return (
    <Field>
      <FieldLabel required>Full name</FieldLabel>
      <Input placeholder="Jane Doe" />
      <FieldDescription>Your legal full name.</FieldDescription>
    </Field>
  );
}
