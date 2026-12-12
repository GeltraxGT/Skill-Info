import { z } from "zod";

/**
 * Zod schema for registry JSON responses.
 * Validates the contract between the CLI and registry server.
 */

/**
 * Package name format: scoped (@org/pkg) or unscoped (pkg), optionally with version.
 * Examples: "react", "@base-ui/react", "clsx@^2.0.0"
 */
const packageNameRegex =
  /^(@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*(@.*)?$/;

// ---------------------------------------------------------------------------
// Discriminated union for file types
// ---------------------------------------------------------------------------

const registryFileBase = {
  path: z.string(),
  content: z.string(),
};

/** registry:file and registry:page require a target path */
const registryFileWithTarget = z.object({
  ...registryFileBase,
  type: z.enum(["registry:file", "registry:page"]),
  target: z
    .string()
    .min(1, "target is required for registry:file and registry:page"),
});

/** Other file types have an optional target */
const registryFileWithoutTarget = z.object({
  ...registryFileBase,
  type: z.enum([
    "registry:ui",
    "registry:lib",
    "registry:style",
    "registry:example",
  ]),
  target: z.string().optional(),
});

const registryFileSchema = z.union([
  registryFileWithTarget,
  registryFileWithoutTarget,
]);

export const registryItemSchema = z.object({
  name: z
    .string()
    .min(1, "Component name must not be empty")
    .max(100, "Component name must be 100 characters or fewer")
    .regex(/^[a-z][a-z0-9-]*$/, "Invalid component name format"),
  type: z.enum([
    "registry:ui",
    "registry:lib",
    "registry:style",
    "registry:example",
    "registry:file",
    "registry:page",
  ]),
  description: z
    .string()
    .max(500, "Description must be 500 characters or fewer")
    .optional(),
  dependencies: z
    .array(z.string().regex(packageNameRegex, "Invalid package name format"))
    .optional()
    .default([]),
  devDependencies: z
    .array(z.string().regex(packageNameRegex, "Invalid package name format"))
    .optional()
    .default([]),
  registryDependencies: z.array(z.string()).optional().default([]),
  files: z.array(registryFileSchema),
  catalog: z
    .object({
      props: z.record(z.string(), z.unknown()).default({}),
      events: z
        .array(
          z.union([
            z.string(),
            z.object({
              name: z.string(),
              description: z.string().optional(),
              payload: z.string().optional(),
            }),
          ]),
        )
        .default([]),
      slots: z
        .union([
          z.array(z.string()),
          z.record(
            z.string(),
            z.object({
              description: z.string().optional(),
              accepts: z.array(z.string()).optional(),
            }),
          ),
        ])
        .default([]),
      example: z.record(z.string(), z.unknown()).default({}),
      // Compose-specific metadata
      usageContext: z
        .object({
          whenToUse: z.string().optional(),
          compositionHints: z.array(z.string()).optional(),
          isContainer: z.boolean().optional(),
        })
        .optional(),
      compoundStructure: z
        .object({
          parent: z.string().optional(),
          requiredChildren: z.array(z.string()).optional(),
          example: z.record(z.string(), z.unknown()).optional(),
        })
        .optional(),
      negativeGuidance: z.string().optional(),
    })
    .optional(),
});

export type ValidatedRegistryItem = z.infer<typeof registryItemSchema>;

/**
 * Parse and validate a registry JSON response.
 * Throws a readable error on validation failure.
 */
export function parseRegistryItem(
  data: unknown,
  name: string,
): ValidatedRegistryItem {
  const result = registryItemSchema.safeParse(data);
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `  - ${i.path.join(".")}: ${i.message}`)
      .join("\n");
    throw new Error(`Invalid registry response for "${name}":\n${issues}`);
  }
  return result.data;
}
