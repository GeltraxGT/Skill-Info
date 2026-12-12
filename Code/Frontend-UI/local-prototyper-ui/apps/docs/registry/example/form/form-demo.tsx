"use client";

import { Field, FieldLabel, FieldDescription } from "@/registry/ui/field";
import { Form } from "@/registry/ui/form";
import { Input } from "@/registry/ui/input";
import { Button } from "@/registry/ui/button";

export default function FormDemo() {
  return (
    <Form
      onFormSubmit={(formValues) => {
        alert(JSON.stringify(formValues, null, 2));
      }}
      className="w-full max-w-sm"
    >
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input name="name" placeholder="Enter your name" required />
      </Field>
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input
          name="email"
          type="email"
          placeholder="Enter your email"
          required
        />
        <FieldDescription>We will never share your email.</FieldDescription>
      </Field>
      <Button type="submit">Submit</Button>
    </Form>
  );
}
