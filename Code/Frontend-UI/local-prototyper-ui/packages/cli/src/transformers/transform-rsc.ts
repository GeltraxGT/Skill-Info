import { SyntaxKind } from "ts-morph";
import type { SourceFile } from "ts-morph";
import type { Transformer, TransformContext } from "./index.js";

/**
 * Remove the `"use client"` directive when RSC mode is disabled.
 *
 * The transform checks for the first ExpressionStatement whose expression
 * is a string literal equal to `"use client"` (single or double quotes).
 */
export const transformRsc: Transformer = (
  sourceFile: SourceFile,
  _ctx: TransformContext,
): SourceFile => {
  for (const stmt of sourceFile.getStatements()) {
    if (stmt.getKind() !== SyntaxKind.ExpressionStatement) continue;

    const text = stmt.getText().trim();
    if (
      text === '"use client"' ||
      text === "'use client'" ||
      text === '"use client";' ||
      text === "'use client';"
    ) {
      stmt.remove();
      break;
    }
  }

  return sourceFile;
};
