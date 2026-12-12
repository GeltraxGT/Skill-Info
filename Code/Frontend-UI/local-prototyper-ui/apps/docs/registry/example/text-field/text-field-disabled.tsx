import { FieldLabel } from "@/registry/ui/field";
import { Input, TextField } from "@/registry/ui/text-field";

export default function TextFieldDisabled() {
  return (
    <TextField disabled>
      <FieldLabel>Email</FieldLabel>
      <Input />
    </TextField>
  );
}
