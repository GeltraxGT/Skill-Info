import { FieldLabel } from "@/registry/ui/field";
import { Input, TextField } from "@/registry/ui/text-field";

export default function TextFieldDescription() {
  return (
    <TextField>
      <FieldLabel>Email</FieldLabel>
      <Input className="w-fit" />
      <span className="text-sm text-muted-foreground">
        Enter an email for us to contact you about your order.
      </span>
    </TextField>
  );
}
