import { FieldLabel } from "@/registry/ui/field";
import { RadioGroup, RadioGroupItem } from "@/registry/ui/radio-group";

export default function RadioGroupDisabled() {
  return (
    <RadioGroup disabled>
      <FieldLabel>Favorite sport</FieldLabel>
      <label className="flex items-center gap-2">
        <RadioGroupItem value="soccer" />
        Soccer
      </label>
      <label className="flex items-center gap-2">
        <RadioGroupItem value="baseball" />
        Baseball
      </label>
      <label className="flex items-center gap-2">
        <RadioGroupItem value="basketball" />
        Basketball
      </label>
    </RadioGroup>
  );
}
