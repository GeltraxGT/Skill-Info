import { FieldLabel } from "@/registry/ui/field";
import { TextArea, TextField } from "@/registry/ui/text-field";

export default function TextFieldMultiline() {
  return (
    <TextField>
      <FieldLabel>Comment</FieldLabel>
      <TextArea />
    </TextField>
  );
}
