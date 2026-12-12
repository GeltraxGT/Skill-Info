import { z } from "zod";

/**
 * Zod schemas for authoring a component registry.
 * Used by `build` and `registry validate` commands.
 */

export const registryAuthorFileSchema = z.object({
  path: z.string().min(1),
  type: z.string().default("registry:ui"),
});

export const registryAuthorItemSchema = z.object({
  name: z
    .string()
    .min(1)
    .regex(/^[a-z][a-z0-9-]*$/, "Component names must be kebab-case"),
  type: z.string().default("registry:ui"),
  description: z.string().optional().default(""),
  dependencies: z.array(z.string()).optional().default([]),
  devDependencies: z.array(z.string()).optional().default([]),
  registryDependencies: z.array(z.string()).optional().default([]),
  files: z
    .array(registryAuthorFileSchema)
    .min(1, "At least one file is required"),
  catalog: z
    .object({
      props: z.record(z.string(), z.unknown()).optional().default({}),
      events: z.array(z.string()).optional().default([]),
      slots: z.array(z.string()).optional().default([]),
      example: z.record(z.string(), z.unknown()).optional().default({}),
    })
    .optional(),
});

export const registryAuthorSchema = z.object({
  name: z.string().min(1),
  homepage: z.string().url().optional(),
  items: z
    .array(registryAuthorItemSchema)
    .min(1, "At least one item is required"),
});

export type RegistryAuthorFile = z.infer<typeof registryAuthorFileSchema>;
export type RegistryAuthorItem = z.infer<typeof registryAuthorItemSchema>;
export type RegistryAuthor = z.infer<typeof registryAuthorSchema>;
