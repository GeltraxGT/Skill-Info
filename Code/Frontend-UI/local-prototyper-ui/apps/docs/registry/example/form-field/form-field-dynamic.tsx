"use client";

import { useForm, FormProvider, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormField } from "@/registry/ui/form-field";
import { Input } from "@/registry/ui/input";
import { Button } from "@/registry/ui/button";
import { Plus, Trash2 } from "lucide-react";

const schema = z.object({
  teamName: z.string().min(1, "Team name is required"),
  members: z
    .array(
      z.object({
        name: z.string().min(1, "Name is required"),
        email: z.string().email("Invalid email"),
      }),
    )
    .min(1, "Add at least one member"),
});

type FormValues = z.infer<typeof schema>;

export default function FormFieldDynamic() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      teamName: "",
      members: [{ name: "", email: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "members",
  });

  const onSubmit = (data: FormValues) => {
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full max-w-sm space-y-6"
      >
        <FormField name="teamName" label="Team Name" required>
          <Input placeholder="Engineering" />
        </FormField>

        <div className="space-y-4">
          <p className="text-sm font-medium">Team Members</p>

          {fields.map((field, index) => (
            <div key={field.id} className="space-y-3 rounded-md border p-3">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-xs">
                  Member {index + 1}
                </span>
                {fields.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    onClick={() => remove(index)}
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                )}
              </div>

              <FormField name={`members.${index}.name`} label="Name" required>
                <Input placeholder="Jane Doe" />
              </FormField>

              <FormField name={`members.${index}.email`} label="Email" required>
                <Input type="email" placeholder="jane@example.com" />
              </FormField>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => append({ name: "", email: "" })}
          >
            <Plus className="mr-1.5 size-3.5" />
            Add Member
          </Button>
        </div>

        <Button type="submit">Create Team</Button>
      </form>
    </FormProvider>
  );
}
