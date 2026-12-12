"use client";

import { useState } from "react";
import {
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
} from "@/registry/ui/checkbox";
import { CheckboxGroup } from "@/registry/ui/checkbox-group";

export default function CheckboxGroupControlled() {
  const [value, setValue] = useState<string[]>(["light"]);

  return (
    <div className="flex flex-col gap-4">
      <CheckboxGroup value={value} onValueChange={setValue}>
        <Checkbox name="light" value="light">
          <CheckboxControl>
            <CheckboxIndicator />
          </CheckboxControl>
          Light mode
        </Checkbox>
        <Checkbox name="dark" value="dark">
          <CheckboxControl>
            <CheckboxIndicator />
          </CheckboxControl>
          Dark mode
        </Checkbox>
        <Checkbox name="system" value="system">
          <CheckboxControl>
            <CheckboxIndicator />
          </CheckboxControl>
          System preference
        </Checkbox>
      </CheckboxGroup>
      <p className="text-sm text-muted-foreground">
        Selected: {value.length > 0 ? value.join(", ") : "none"}
      </p>
    </div>
  );
}
