import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldSteppers,
} from "@/registry/ui/number-field";
import { Button } from "@/registry/ui/button";
import { FieldError, FieldLabel } from "@/registry/ui/field";

export default function NumberFieldValidationError() {
  return (
    <form className="flex flex-col gap-2">
      <NumberField className="group" name="width" required>
        <FieldLabel>Width</FieldLabel>
        <NumberFieldGroup>
          <NumberFieldInput />
          <NumberFieldSteppers />
        </NumberFieldGroup>
        <FieldError />
      </NumberField>
      <Button type="submit" className="w-fit">
        Submit
      </Button>
    </form>
  );
}
