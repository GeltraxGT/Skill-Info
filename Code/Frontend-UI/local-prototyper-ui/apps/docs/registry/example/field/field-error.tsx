import { Field, FieldError, FieldLabel } from "@/registry/ui/field";
import { Input } from "@/registry/ui/text-field";

export default function FieldErrorDemo() {
  return (
    <Field data-invalid="true">
      <FieldLabel>Email</FieldLabel>
      <Input placeholder="you@example.com" />
      <FieldError>Please enter a valid email address.</FieldError>
    </Field>
  );
}
