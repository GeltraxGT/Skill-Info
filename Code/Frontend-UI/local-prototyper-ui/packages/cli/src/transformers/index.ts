import { Project, type SourceFile } from "ts-morph";
import type { ProjectConfig } from "../config.js";

export interface TransformContext {
  filename: string;
  config: ProjectConfig;
}

export type Transformer = (
  sourceFile: SourceFile,
  ctx: TransformContext,
) => SourceFile;

/**
 * Run a chain of AST transforms on raw source code.
 * Each transformer receives the current ts-morph SourceFile and returns it
 * (possibly mutated in-place). The final full text is returned.
 */
export async function transform(
  raw: string,
  filename: string,
  config: ProjectConfig,
  transformers: Transformer[],
): Promise<string> {
  const project = new Project({ useInMemoryFileSystem: true });
  let sourceFile = project.createSourceFile(filename, raw);

  for (const t of transformers) {
    sourceFile = t(sourceFile, { filename, config });
  }

  return sourceFile.getFullText();
}
