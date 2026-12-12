import { FieldLabel } from "@/registry/ui/field";
import { RadioGroup, RadioGroupItem } from "@/registry/ui/radio-group";

export default function RadioGroupOrientation() {
  return (
    <RadioGroup className="flex flex-row gap-4">
      <FieldLabel>Favorite avatar</FieldLabel>
      <label className="flex items-center gap-2">
        <RadioGroupItem value="wizard" />
        Wizard
      </label>
      <label className="flex items-center gap-2">
        <RadioGroupItem value="dragon" />
        Dragon
      </label>
    </RadioGroup>
  );
}
