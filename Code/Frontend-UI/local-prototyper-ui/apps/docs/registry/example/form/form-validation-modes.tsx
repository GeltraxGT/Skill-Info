"use client";

import { Field, FieldLabel, FieldError } from "@/registry/ui/field";
import { Form } from "@/registry/ui/form";
import { Input } from "@/registry/ui/input";
import { Button } from "@/registry/ui/button";

export default function FormValidationModes() {
  return (
    <Form
      validationMode="onBlur"
      onFormSubmit={(formValues) => {
        alert(JSON.stringify(formValues, null, 2));
      }}
      className="w-full max-w-sm"
    >
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input
          name="email"
          type="email"
          placeholder="Validates on blur"
          required
        />
        <FieldError />
      </Field>
      <Field>
        <FieldLabel>Website</FieldLabel>
        <Input
          name="website"
          type="url"
          placeholder="https://example.com"
          required
        />
        <FieldError />
      </Field>
      <Button type="submit">Submit</Button>
    </Form>
  );
}
