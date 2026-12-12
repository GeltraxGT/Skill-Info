"use client";

import * as React from "react";

import {
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
} from "@/registry/ui/checkbox";
import { CheckboxGroup } from "@/registry/ui/checkbox-group";

const allToppings = ["cheese", "pepperoni", "mushrooms", "olives"];

export default function CheckboxGroupParent() {
  const [value, setValue] = React.useState<string[]>(["cheese", "pepperoni"]);

  return (
    <CheckboxGroup
      value={value}
      onValueChange={setValue}
      allValues={allToppings}
    >
      <Checkbox parent>
        <CheckboxControl>
          <CheckboxIndicator />
        </CheckboxControl>
        Select all toppings
      </Checkbox>
      <div className="ml-6 flex flex-col gap-2">
        <Checkbox value="cheese">
          <CheckboxControl>
            <CheckboxIndicator />
          </CheckboxControl>
          Cheese
        </Checkbox>
        <Checkbox value="pepperoni">
          <CheckboxControl>
            <CheckboxIndicator />
          </CheckboxControl>
          Pepperoni
        </Checkbox>
        <Checkbox value="mushrooms">
          <CheckboxControl>
            <CheckboxIndicator />
          </CheckboxControl>
          Mushrooms
        </Checkbox>
        <Checkbox value="olives">
          <CheckboxControl>
            <CheckboxIndicator />
          </CheckboxControl>
          Olives
        </Checkbox>
      </div>
    </CheckboxGroup>
  );
}
