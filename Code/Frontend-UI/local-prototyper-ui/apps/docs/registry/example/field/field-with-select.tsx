import { Field, FieldDescription, FieldLabel } from "@/registry/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/ui/select";

export default function FieldWithSelect() {
  return (
    <Field>
      <FieldLabel>Country</FieldLabel>
      <Select defaultValue="us">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="us">United States</SelectItem>
          <SelectItem value="uk">United Kingdom</SelectItem>
          <SelectItem value="de">Germany</SelectItem>
          <SelectItem value="fr">France</SelectItem>
          <SelectItem value="jp">Japan</SelectItem>
        </SelectContent>
      </Select>
      <FieldDescription>Select your country of residence.</FieldDescription>
    </Field>
  );
}
