import { FieldLabel } from "@/registry/ui/field";
import { Input, TextField } from "@/registry/ui/text-field";

export default function TextFieldDemo() {
  return (
    <TextField>
      <FieldLabel>First name</FieldLabel>
      <Input />
    </TextField>
  );
}
