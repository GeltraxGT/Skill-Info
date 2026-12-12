import { Field, FieldGroup, FieldLabel } from "@/registry/ui/field";
import { Input } from "@/registry/ui/text-field";

export default function FieldGroupDemo() {
  return (
    <Field>
      <FieldLabel>Price</FieldLabel>
      <FieldGroup>
        <span className="text-muted-foreground pl-1 text-sm">$</span>
        <Input
          className="border-none shadow-none focus-visible:ring-0"
          placeholder="0.00"
        />
        <span className="text-muted-foreground pr-1 text-sm">USD</span>
      </FieldGroup>
    </Field>
  );
}
