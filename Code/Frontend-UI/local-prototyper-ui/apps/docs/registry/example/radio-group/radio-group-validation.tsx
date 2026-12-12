import { Button } from "@/registry/ui/button";
import { FieldError, FieldLabel } from "@/registry/ui/field";
import { RadioGroup, RadioGroupItem } from "@/registry/ui/radio-group";

export default function RadioGroupValidation() {
  return (
    <form className="flex flex-col gap-2">
      <RadioGroup className="group" name="pet" required>
        <FieldLabel>Favorite pet</FieldLabel>
        <label className="flex items-center gap-2">
          <RadioGroupItem value="dogs" />
          Dog
        </label>
        <label className="flex items-center gap-2">
          <RadioGroupItem value="cats" />
          Cat
        </label>
        <label className="flex items-center gap-2">
          <RadioGroupItem value="dragon" />
          Dragon
        </label>
        <FieldError />
      </RadioGroup>
      <Button className="w-fit" type="submit">
        Submit
      </Button>
    </form>
  );
}
