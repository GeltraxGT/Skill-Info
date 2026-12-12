import { Field, FieldDescription, FieldLabel } from "@/registry/ui/field";
import { Input } from "@/registry/ui/text-field";

export default function FieldHorizontal() {
  return (
    <Field orientation="horizontal">
      <FieldLabel>Username</FieldLabel>
      <Input placeholder="johndoe" />
    </Field>
  );
}
