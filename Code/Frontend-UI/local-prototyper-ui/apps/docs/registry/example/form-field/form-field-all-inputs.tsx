"use client";

import * as React from "react";
import { useForm, FormProvider, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormField } from "@/registry/ui/form-field";
import { Field, FieldLabel, FieldError } from "@/registry/ui/field";
import { Input } from "@/registry/ui/input";
import { Textarea } from "@/registry/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/registry/ui/select";
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldSteppers,
} from "@/registry/ui/number-field";
import {
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
} from "@/registry/ui/checkbox";
import { Switch, SwitchTrack, SwitchThumb } from "@/registry/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/registry/ui/radio-group";
import { Button } from "@/registry/ui/button";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  bio: z.string().optional(),
  role: z.string().min(1, "Please select a role"),
  age: z.number().min(18, "Must be at least 18"),
  terms: z.boolean().refine((v) => v, "You must accept the terms"),
  notifications: z.boolean().optional(),
  plan: z.string().min(1, "Please select a plan"),
});

type FormValues = z.infer<typeof schema>;

export default function FormFieldAllInputs() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      bio: "",
      role: "",
      age: 25,
      terms: false,
      notifications: true,
      plan: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full max-w-sm space-y-4"
      >
        {/* TextField — works directly with FormField */}
        <FormField name="name" label="Name" required>
          <Input placeholder="Jane Doe" />
        </FormField>

        {/* Textarea — works directly with FormField */}
        <FormField name="bio" label="Bio" description="Optional short bio.">
          <Textarea placeholder="Tell us about yourself..." />
        </FormField>

        {/* Select — use Controller for onValueChange mapping */}
        <Controller
          name="role"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.error ? true : undefined}>
              <FieldLabel required>Role</FieldLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="developer">Developer</SelectItem>
                  <SelectItem value="designer">Designer</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                </SelectContent>
              </Select>
              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />

        {/* NumberField — use Controller for onValueChange mapping */}
        <Controller
          name="age"
          control={form.control}
          render={({ field, fieldState }) => (
            <NumberField
              value={field.value}
              onValueChange={field.onChange}
              min={0}
              max={120}
            >
              <FieldLabel required>Age</FieldLabel>
              <NumberFieldGroup>
                <NumberFieldInput />
                <NumberFieldSteppers />
              </NumberFieldGroup>
              <FieldError>{fieldState.error?.message}</FieldError>
            </NumberField>
          )}
        />

        {/* Checkbox — use Controller for checked/onCheckedChange */}
        <Controller
          name="terms"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.error ? true : undefined}>
              <Checkbox checked={field.value} onCheckedChange={field.onChange}>
                <CheckboxControl>
                  <CheckboxIndicator />
                </CheckboxControl>
                I accept the terms and conditions
              </Checkbox>
              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />

        {/* Switch — use Controller for checked/onCheckedChange */}
        <Controller
          name="notifications"
          control={form.control}
          render={({ field }) => (
            <Field>
              <FieldLabel>Email Notifications</FieldLabel>
              <Switch checked={field.value} onCheckedChange={field.onChange}>
                <SwitchTrack>
                  <SwitchThumb />
                </SwitchTrack>
              </Switch>
            </Field>
          )}
        />

        {/* RadioGroup — use Controller for onValueChange */}
        <Controller
          name="plan"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.error ? true : undefined}>
              <FieldLabel required>Plan</FieldLabel>
              <RadioGroup value={field.value} onValueChange={field.onChange}>
                <RadioGroupItem value="free">Free</RadioGroupItem>
                <RadioGroupItem value="pro">Pro</RadioGroupItem>
                <RadioGroupItem value="enterprise">Enterprise</RadioGroupItem>
              </RadioGroup>
              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />

        <Button type="submit">Submit</Button>
      </form>
    </FormProvider>
  );
}
