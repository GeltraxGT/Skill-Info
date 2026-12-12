// Shared catalog instance for compose API routes.
// Re-exports the pre-built Catalog (with Zod schemas, validation, etc.)
// so that all route handlers share a single instance.
//
// Note: We import from the package's catalog sub-export which contains
// defineCatalog, buildSystemPrompt, etc. The actual catalog instance
// comes from the components sub-export (catalog.generated.ts).

export { catalog } from "@prototyperco/compose/components";
