import { Field, FieldDescription, FieldLabel } from "@/registry/ui/field";
import { Input } from "@/registry/ui/text-field";

export default function FieldDemo() {
  return (
    <Field>
      <FieldLabel>Email</FieldLabel>
      <Input placeholder="you@example.com" />
      <FieldDescription>We will never share your email.</FieldDescription>
    </Field>
  );
}
