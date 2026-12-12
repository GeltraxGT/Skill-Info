import { z } from "zod";
import { ICON_LIBRARY_NAMES } from "./icons/index.js";
import { PRESET_NAMES } from "./preset/index.js";

/**
 * Zod schema for prototyper.json — the unified project config file.
 * All sections are optional with sensible defaults.
 *
 * Note: Zod v4 requires explicit full default objects — nested .default()
 * on individual fields won't apply when the parent uses .default({}).
 */

const ALIASES_DEFAULTS = {
  proto: "@/components/proto",
  utils: "@/lib/utils",
  lib: "@/lib",
  hooks: "@/hooks",
} as const;

const TAILWIND_DEFAULTS = {
  css: "app/globals.css",
  prefix: "",
} as const;

const COMPOSE_DEFAULTS = {
  provider: "anthropic" as const,
  endpoint: "/api/compose",
  catalog: "auto" as const,
};

const AI_ENDPOINTS_DEFAULTS = {
  docs: "https://prototyper-ui.com/docs",
  llms: "https://prototyper-ui.com/llms.txt",
} as const;

const AI_DEFAULTS = {
  mcp: true,
  skills: true,
  endpoints: { ...AI_ENDPOINTS_DEFAULTS },
} as const;

const SHADCN_DEFAULTS = {
  extends: false,
} as const;

export const BUILTIN_REGISTRIES = {
  "@prototyper": "https://prototyper-ui.com/r/{name}.json",
} as const;

const aliasesSchema = z.object({
  proto: z.string().default(ALIASES_DEFAULTS.proto),
  utils: z.string().default(ALIASES_DEFAULTS.utils),
  lib: z.string().default(ALIASES_DEFAULTS.lib),
  hooks: z.string().default(ALIASES_DEFAULTS.hooks),
});

const tailwindSchema = z.object({
  css: z.string().default(TAILWIND_DEFAULTS.css),
  prefix: z.string().default(TAILWIND_DEFAULTS.prefix),
});

const composeSchema = z.object({
  provider: z.enum(["anthropic", "openai"]).default(COMPOSE_DEFAULTS.provider),
  endpoint: z.string().default(COMPOSE_DEFAULTS.endpoint),
  catalog: z.enum(["auto", "manual"]).default(COMPOSE_DEFAULTS.catalog),
});

const aiEndpointsSchema = z.object({
  docs: z.string().default(AI_ENDPOINTS_DEFAULTS.docs),
  llms: z.string().default(AI_ENDPOINTS_DEFAULTS.llms),
});

const aiSchema = z.object({
  mcp: z.boolean().default(AI_DEFAULTS.mcp),
  skills: z.boolean().default(AI_DEFAULTS.skills),
  endpoints: aiEndpointsSchema.default({ ...AI_ENDPOINTS_DEFAULTS }),
});

const shadcnSchema = z.object({
  extends: z.boolean().default(SHADCN_DEFAULTS.extends),
});

const registryUrlSchema = z
  .string()
  .refine((s) => s.startsWith("https://") || s.startsWith("http://"), {
    message: "Registry URL must start with http:// or https://",
  });

const registryObjectSchema = z.object({
  url: registryUrlSchema,
  headers: z.record(z.string(), z.string()).optional(),
});

const registriesSchema = z
  .record(
    z.string().startsWith("@"),
    z.union([registryUrlSchema, registryObjectSchema]),
  )
  .optional();

const themeSchema = z.object({
  hue: z.number().min(0).max(360).optional(),
  chroma: z.number().min(0).max(0.4).optional(),
  grayChroma: z.number().min(0).max(0.03).optional(),
  radius: z.number().min(0).optional(),
  font: z.string().optional(),
});

// ---------------------------------------------------------------------------
// Version migration framework
// ---------------------------------------------------------------------------

type MigrationFn = (config: Record<string, unknown>) => Record<string, unknown>;

export const CONFIG_MIGRATIONS: Record<string, MigrationFn> = {
  "1.0": (config) => config,
  "1.1": (config) => {
    const result = { ...config };
    if (result.streamUI && !result.compose) {
      result.compose = result.streamUI;
    }
    delete result.streamUI;
    return result;
  },
  "1.2": (config) => {
    // No structural changes — just adds optional iconLibrary and preset fields
    return config;
  },
};

export const LATEST_CONFIG_VERSION = "1.2";

export const prototyperConfigSchema = z
  .object({
    $schema: z.string().optional(),
    $version: z.string().default("1.0"),
    aliases: aliasesSchema.default({ ...ALIASES_DEFAULTS }),
    tailwind: tailwindSchema.default({ ...TAILWIND_DEFAULTS }),
    compose: composeSchema.optional(),
    /** @deprecated Use `compose` instead. */
    streamUI: composeSchema.optional(),
    ai: aiSchema.default({ ...AI_DEFAULTS }),
    registries: registriesSchema,
    shadcn: shadcnSchema.default({ ...SHADCN_DEFAULTS }),
    theme: themeSchema.optional(),
    iconLibrary: z.enum(ICON_LIBRARY_NAMES as [string, ...string[]]).optional(),
    preset: z.enum(PRESET_NAMES as [string, ...string[]]).optional(),
  })
  .strict()
  .transform((data) => {
    // Apply version migration: streamUI → compose
    if (data.streamUI && !data.compose) {
      return { ...data, compose: data.streamUI, streamUI: undefined };
    }
    return { ...data, streamUI: undefined };
  });

export type PrototyperConfig = z.infer<typeof prototyperConfigSchema>;

/**
 * Parse and validate a raw JSON object against the prototyper.json schema.
 * Returns the validated config with defaults applied, or throws on invalid input.
 */
export function parseConfig(raw: unknown): PrototyperConfig {
  return prototyperConfigSchema.parse(raw);
}

/**
 * Try to parse config, returning null on failure instead of throwing.
 */
export function safeParseConfig(raw: unknown): PrototyperConfig | null {
  const result = prototyperConfigSchema.safeParse(raw);
  if (result.success) return result.data;
  return null;
}

/**
 * Generate a default prototyper.json config object.
 */
export function defaultConfig(
  overrides?: Partial<PrototyperConfig>,
): PrototyperConfig {
  return parseConfig({ ...overrides });
}
