import {
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
} from "@/registry/ui/checkbox";

export default function CheckboxDisabled() {
  return (
    <Checkbox disabled>
      <CheckboxControl>
        <CheckboxIndicator />
      </CheckboxControl>
      Subscribe
    </Checkbox>
  );
}
