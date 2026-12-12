import { ArrowRight } from "lucide-react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/ui/input-group";

export default function InputGroupDemo() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupInput placeholder="Enter your email" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="xs">
          Subscribe
          <ArrowRight />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
