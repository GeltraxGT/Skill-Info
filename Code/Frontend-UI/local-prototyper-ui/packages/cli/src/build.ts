import fs from "node:fs";
import path from "node:path";
import pc from "picocolors";
import { registryAuthorSchema } from "./registry-author-schema.js";
import { logger } from "./logger.js";
import { PrototyperError } from "./errors.js";
import { ErrorCode } from "./error-codes.js";

interface BuildOptions {
  output: string;
  dryRun?: boolean;
  json?: boolean;
}

/**
 * Build a registry from a registry.json manifest.
 *
 * Reads the manifest, validates it, reads file contents from disk,
 * and writes individual item JSONs + an index.json to the output directory.
 */
export async function buildRegistry(
  input: string,
  opts: BuildOptions,
): Promise<void> {
  const inputPath = path.resolve(input);

  // Read and parse input file
  if (!fs.existsSync(inputPath)) {
    throw new PrototyperError(
      `Registry manifest not found: ${inputPath}`,
      ErrorCode.LOCAL_FILE_ERROR,
      { path: inputPath },
      `Create a registry.json file or specify a different path.`,
    );
  }

  let rawJson: unknown;
  try {
    rawJson = JSON.parse(fs.readFileSync(inputPath, "utf-8"));
  } catch (cause) {
    throw new PrototyperError(
      `Failed to parse ${inputPath}`,
      ErrorCode.PARSE_ERROR,
      { path: inputPath },
      "Check the file for JSON syntax errors.",
      { cause },
    );
  }

  // Validate against schema
  const parseResult = registryAuthorSchema.safeParse(rawJson);
  if (!parseResult.success) {
    const issues = parseResult.error.issues
      .map((i) => `  ${i.path.join(".")}: ${i.message}`)
      .join("\n");
    throw new PrototyperError(
      `Invalid registry manifest:\n${issues}`,
      ErrorCode.VALIDATION_ERROR,
      { path: inputPath },
      "Fix the issues above and try again.",
    );
  }

  const registry = parseResult.data;
  const baseDir = path.dirname(inputPath);
  const outputDir = path.resolve(opts.output);

  // Check for duplicate item names
  const names = new Set<string>();
  for (const item of registry.items) {
    if (names.has(item.name)) {
      throw new PrototyperError(
        `Duplicate item name: "${item.name}"`,
        ErrorCode.VALIDATION_ERROR,
        { name: item.name, path: inputPath },
        "Each item must have a unique name.",
      );
    }
    names.add(item.name);
  }

  // Process each item: read file contents
  const builtItems: Array<Record<string, unknown>> = [];
  const indexItems: Array<Record<string, unknown>> = [];

  for (const item of registry.items) {
    const filesWithContent: Array<Record<string, unknown>> = [];

    for (const file of item.files) {
      const filePath = path.resolve(baseDir, file.path);

      if (!fs.existsSync(filePath)) {
        throw new PrototyperError(
          `File not found: ${file.path} (resolved to ${filePath})`,
          ErrorCode.LOCAL_FILE_ERROR,
          { itemName: item.name, filePath: file.path, resolved: filePath },
          "Check that the file path in registry.json is correct.",
        );
      }

      const content = fs.readFileSync(filePath, "utf-8");
      filesWithContent.push({
        path: file.path,
        type: file.type,
        content,
      });
    }

    // Full item with file content (for individual JSON)
    const fullItem: Record<string, unknown> = {
      name: item.name,
      type: item.type,
      description: item.description,
      dependencies: item.dependencies,
      devDependencies: item.devDependencies,
      registryDependencies: item.registryDependencies,
      files: filesWithContent,
    };
    if (item.catalog) {
      fullItem.catalog = item.catalog;
    }
    builtItems.push(fullItem);

    // Index item without file content (for listing/search)
    const indexItem: Record<string, unknown> = {
      name: item.name,
      type: item.type,
      description: item.description,
      dependencies: item.dependencies,
      devDependencies: item.devDependencies,
      registryDependencies: item.registryDependencies,
    };
    if (item.catalog) {
      indexItem.catalog = item.catalog;
    }
    indexItems.push(indexItem);
  }

  // Dry-run: report what would be built
  if (opts.dryRun) {
    if (opts.json) {
      console.log(
        JSON.stringify({
          dryRun: true,
          registry: registry.name,
          itemCount: builtItems.length,
          items: builtItems.map((i) => i.name),
          outputDir,
        }),
      );
    } else {
      logger.info(`Dry run — no files will be written.\n`);
      logger.log(`Registry: ${pc.bold(registry.name)}`);
      logger.log(`Output:   ${pc.dim(outputDir)}`);
      logger.log(`Items:    ${builtItems.length}\n`);
      for (const item of builtItems) {
        logger.log(`  ${pc.cyan(item.name as string)}`);
      }
    }
    return;
  }

  // Write output
  fs.mkdirSync(outputDir, { recursive: true });

  for (const item of builtItems) {
    const itemPath = path.join(outputDir, `${item.name}.json`);
    fs.writeFileSync(itemPath, JSON.stringify(item, null, 2) + "\n", "utf-8");
  }

  const indexPath = path.join(outputDir, "index.json");
  const indexData = {
    name: registry.name,
    homepage: registry.homepage,
    items: indexItems,
  };
  fs.writeFileSync(
    indexPath,
    JSON.stringify(indexData, null, 2) + "\n",
    "utf-8",
  );

  // Report
  if (opts.json) {
    console.log(
      JSON.stringify({
        registry: registry.name,
        itemCount: builtItems.length,
        items: builtItems.map((i) => i.name),
        outputDir,
      }),
    );
  } else {
    logger.success(
      `Built ${pc.bold(String(builtItems.length))} item${builtItems.length === 1 ? "" : "s"} → ${pc.dim(outputDir)}`,
    );
    for (const item of builtItems) {
      logger.log(`  ${pc.cyan(item.name as string)}.json`);
    }
    logger.log(`  ${pc.dim("index.json")}`);
  }
}
