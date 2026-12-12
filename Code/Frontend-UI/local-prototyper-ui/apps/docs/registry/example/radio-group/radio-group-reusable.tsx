import { RadioGroup, RadioGroupItem } from "@/registry/ui/radio-group";
import { FieldLabel } from "@/registry/ui/field";

export default function RadioGroupReusable() {
  return (
    <RadioGroup>
      <FieldLabel>
        Favorite sport <span className="text-destructive">*</span>
      </FieldLabel>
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
      <p className="text-sm text-muted-foreground">Select a favorite sport</p>
    </RadioGroup>
  );
}
