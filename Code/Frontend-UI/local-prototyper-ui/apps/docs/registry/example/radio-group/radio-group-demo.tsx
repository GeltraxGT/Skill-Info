import { FieldLabel } from "@/registry/ui/field";
import { RadioGroup, RadioGroupItem } from "@/registry/ui/radio-group";

export default function RadioGroupDemo() {
  return (
    <RadioGroup>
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
    </RadioGroup>
  );
}
