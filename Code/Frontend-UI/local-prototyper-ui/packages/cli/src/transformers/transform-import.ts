import type { SourceFile } from "ts-morph";
import type { Transformer, TransformContext } from "./index.js";

/**
 * Rewrite registry import paths to the user's configured aliases.
 *
 * - `@/registry/ui/X`       → config.raw.aliases.proto + `/X`
 * - `@/registry/lib/utils`  → config.raw.aliases.utils
 * - `@/registry/lib/X`      → config.raw.aliases.lib + `/X`
 */
export const transformImport: Transformer = (
  sourceFile: SourceFile,
  ctx: TransformContext,
): SourceFile => {
  const { proto, utils, lib } = ctx.config.raw.aliases;

  for (const literal of sourceFile.getImportStringLiterals()) {
    const value = literal.getLiteralValue();

    // @/registry/lib/utils → user's utils alias
    if (value === "@/registry/lib/utils") {
      literal.setLiteralValue(utils);
      continue;
    }

    // @/registry/lib/X → user's lib alias + /X
    if (value.startsWith("@/registry/lib/")) {
      const rest = value.slice("@/registry/lib/".length);
      literal.setLiteralValue(`${lib}/${rest}`);
      continue;
    }

    // @/registry/ui/X → user's proto alias + /X
    if (value.startsWith("@/registry/ui/")) {
      const rest = value.slice("@/registry/ui/".length);
      literal.setLiteralValue(`${proto}/${rest}`);
      continue;
    }
  }

  return sourceFile;
};
