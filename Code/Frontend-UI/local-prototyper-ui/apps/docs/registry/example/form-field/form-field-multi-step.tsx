"use client";

import * as React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormField } from "@/registry/ui/form-field";
import { Input } from "@/registry/ui/input";
import { Textarea } from "@/registry/ui/textarea";
import { Button } from "@/registry/ui/button";

const step1Schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email"),
});

const step2Schema = z.object({
  company: z.string().min(1, "Company is required"),
  role: z.string().min(1, "Role is required"),
});

const step3Schema = z.object({
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const fullSchema = step1Schema.merge(step2Schema).merge(step3Schema);
type FormValues = z.infer<typeof fullSchema>;

const stepSchemas = [step1Schema, step2Schema, step3Schema] as const;
const stepFields: (keyof FormValues)[][] = [
  ["firstName", "lastName", "email"],
  ["company", "role"],
  ["message"],
];

export default function FormFieldMultiStep() {
  const [step, setStep] = React.useState(0);

  const form = useForm<FormValues>({
    resolver: zodResolver(fullSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      role: "",
      message: "",
    },
    mode: "onTouched",
  });

  const goNext = async () => {
    const fields = stepFields[step];
    const valid = await form.trigger(fields);
    if (valid) setStep((s) => s + 1);
  };

  const goBack = () => setStep((s) => s - 1);

  const onSubmit = (data: FormValues) => {
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full max-w-sm space-y-4"
      >
        <div className="flex gap-1.5">
          {stepSchemas.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${
                i <= step ? "bg-primary" : "bg-muted"
              }`}
            />
          ))}
        </div>

        <p className="text-muted-foreground text-sm">
          Step {step + 1} of {stepSchemas.length}
        </p>

        {step === 0 && (
          <div className="space-y-4">
            <FormField name="firstName" label="First Name" required>
              <Input placeholder="Jane" />
            </FormField>
            <FormField name="lastName" label="Last Name" required>
              <Input placeholder="Doe" />
            </FormField>
            <FormField name="email" label="Email" required>
              <Input type="email" placeholder="jane@example.com" />
            </FormField>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <FormField name="company" label="Company" required>
              <Input placeholder="Acme Inc." />
            </FormField>
            <FormField name="role" label="Role" required>
              <Input placeholder="Software Engineer" />
            </FormField>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <FormField
              name="message"
              label="Message"
              description="Tell us about your project."
            >
              <Textarea placeholder="Describe your goals..." />
            </FormField>
          </div>
        )}

        <div className="flex gap-2">
          {step > 0 && (
            <Button type="button" variant="outline" onClick={goBack}>
              Back
            </Button>
          )}
          {step < stepSchemas.length - 1 ? (
            <Button type="button" onClick={goNext}>
              Continue
            </Button>
          ) : (
            <Button type="submit">Submit</Button>
          )}
        </div>
      </form>
    </FormProvider>
  );
}
