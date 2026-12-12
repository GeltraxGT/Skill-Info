import { Button } from "@/registry/ui/button";
import { FieldError, FieldLabel } from "@/registry/ui/field";
import { Input, TextField } from "@/registry/ui/text-field";

export default function TextFieldValidation() {
  return (
    <form className="flex flex-col gap-2">
      <TextField className="group">
        <FieldLabel>Email</FieldLabel>
        <Input name="email" type="email" required />
        <FieldError />
      </TextField>
      <Button className="w-fit" type="submit">
        Submit
      </Button>
    </form>
  );
}
