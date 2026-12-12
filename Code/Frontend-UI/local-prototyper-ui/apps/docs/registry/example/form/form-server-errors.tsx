"use client";

import { useState } from "react";
import { Field, FieldLabel, FieldError } from "@/registry/ui/field";
import { Form } from "@/registry/ui/form";
import { Input } from "@/registry/ui/input";
import { Button } from "@/registry/ui/button";

export default function FormServerErrors() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <Form
      errors={errors}
      onFormSubmit={(formValues) => {
        const newErrors: Record<string, string> = {};
        if (!formValues.username) {
          newErrors.username = "Username is required.";
        }
        if (!formValues.password) {
          newErrors.password = "Password is required.";
        } else if (formValues.password.length < 8) {
          newErrors.password = "Password must be at least 8 characters.";
        }
        setErrors(newErrors);
      }}
      className="w-full max-w-sm"
    >
      <Field>
        <FieldLabel>Username</FieldLabel>
        <Input name="username" placeholder="Choose a username" />
        <FieldError />
      </Field>
      <Field>
        <FieldLabel>Password</FieldLabel>
        <Input
          name="password"
          type="password"
          placeholder="Choose a password"
        />
        <FieldError />
      </Field>
      <Button type="submit">Create Account</Button>
    </Form>
  );
}
