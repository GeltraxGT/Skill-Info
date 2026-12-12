import { FieldLabel } from "@/registry/ui/field";
import { Input, TextField } from "@/registry/ui/text-field";

export default function TextFieldReadonly() {
  return (
    <TextField>
      <FieldLabel>Email</FieldLabel>
      <Input defaultValue="abc@adobe.com" readOnly />
    </TextField>
  );
}
