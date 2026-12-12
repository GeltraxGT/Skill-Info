import * as p from "@clack/prompts";
import pc from "picocolors";
import { banner, BASE_URL, fuzzyMatch } from "./utils.js";
import { loadConfig } from "./config.js";
import { isRichTerminal, renderComponentCard } from "./ui/index.js";
import { isBunRuntime } from "./ui/renderer.js";

interface PropsOptions {
  json?: boolean;
}

interface RegistryItem {
  name: string;
  type: string;
  description?: string;
  category?: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files: { path: string; content?: string; type: string }[];
  catalog?: {
    props?: { type?: string; "x-zod-source"?: string };
    events?: string[];
    slots?: string[];
  };
}

interface PropsResult {
  name: string;
  displayName: string;
  variants: Record<string, string[]>;
  props: { name: string; type: string; description: string }[];
  events: string[];
  exports: string[];
  importPath: string;
}

/** Fetch the registry index. */
async function fetchRegistry(): Promise<RegistryItem[]> {
  const res = await fetch(`${BASE_URL}/r/index.json`, {
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`Failed to fetch registry: ${res.status}`);
  return res.json() as Promise<RegistryItem[]>;
}

/** Fetch a single component's full registry JSON. */
async function fetchComponent(name: string): Promise<RegistryItem> {
  const res = await fetch(`${BASE_URL}/r/${name}.json`, {
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok)
    throw new Error(`Failed to fetch component ${name}: ${res.status}`);
  return res.json() as Promise<RegistryItem>;
}

/** Convert kebab-case to PascalCase. */
function toPascalCase(name: string): string {
  return name
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");
}

/** Parse CVA variant names and their options from component source. */
export function parseCvaVariants(source: string): Record<string, string[]> {
  const variants: Record<string, string[]> = {};

  const cvaMatch = source.match(/cva\s*\(\s*\[?[\s\S]*?\]?\s*,\s*\{/);
  if (!cvaMatch) return variants;

  const variantsStart = source.indexOf("variants:", cvaMatch.index!);
  if (variantsStart === -1) return variants;

  let depth = 0;
  let started = false;
  let blockStart = 0;
  for (let i = variantsStart; i < source.length; i++) {
    if (source[i] === "{") {
      if (!started) {
        started = true;
        blockStart = i + 1;
      }
      depth++;
    } else if (source[i] === "}") {
      depth--;
      if (started && depth === 0) {
        const block = source.slice(blockStart, i);
        const variantGroupRe = /(\w[\w-]*)\s*:\s*\{/g;
        let groupMatch;
        while ((groupMatch = variantGroupRe.exec(block)) !== null) {
          const groupName = groupMatch[1];
          let groupDepth = 1;
          let j = groupMatch.index! + groupMatch[0].length;
          const groupBlockStart = j;
          while (j < block.length && groupDepth > 0) {
            if (block[j] === "{") groupDepth++;
            else if (block[j] === "}") groupDepth--;
            j++;
          }
          const groupBlock = block.slice(groupBlockStart, j - 1);
          const keys: string[] = [];
          const keyRe = /(?:^|,)\s*"?([\w-]+)"?\s*:/gm;
          let keyMatch;
          while ((keyMatch = keyRe.exec(groupBlock)) !== null) {
            keys.push(keyMatch[1]);
          }
          if (keys.length > 0) {
            variants[groupName] = keys;
          }
        }
        break;
      }
    }
  }

  return variants;
}

/** Find export statements in source. */
export function parseExports(source: string): string[] {
  const exports: string[] = [];
  const namedRe = /export\s*\{([^}]+)\}/g;
  let match;
  while ((match = namedRe.exec(source)) !== null) {
    const names = match[1].split(",").map((s) =>
      s
        .trim()
        .split(/\s+as\s+/)
        .pop()!
        .trim(),
    );
    exports.push(...names.filter(Boolean));
  }
  const directRe = /export\s+(?:function|const|let|type|interface)\s+(\w+)/g;
  while ((match = directRe.exec(source)) !== null) {
    exports.push(match[1]);
  }
  if (/export\s+default\s/.test(source)) {
    exports.push("default");
  }
  return [...new Set(exports)];
}

/** Parse props from the catalog's x-zod-source field. */
export function parsePropsFromZodSource(
  zodSource: string,
): { name: string; type: string; description: string }[] {
  const props: { name: string; type: string; description: string }[] = [];

  // Find all top-level property starts: "propName: z" (z may be followed by . or newline)
  const propStarts: { name: string; index: number }[] = [];
  const startRe = /^\s+(\w+)\s*:\s*z(?:\s*\.|\s*\n)/gm;
  let startMatch;
  while ((startMatch = startRe.exec(zodSource)) !== null) {
    // Find where 'z' starts in the match
    const zOffset = startMatch[0].lastIndexOf("z");
    propStarts.push({
      name: startMatch[1],
      index: startMatch.index + zOffset,
    });
  }

  for (let i = 0; i < propStarts.length; i++) {
    const start = propStarts[i];
    const end =
      i + 1 < propStarts.length ? propStarts[i + 1].index : zodSource.length;
    const rawDefinition = zodSource.slice(start.index, end);
    // Normalize: collapse whitespace so "z\n      .enum" becomes "z.enum"
    const definition = rawDefinition.replace(/\s+/g, " ").trim();

    // Extract type from z.<type>(
    let type = "unknown";
    const typeMatch = definition.match(/^z\s*\.\s*(\w+)/);
    if (typeMatch) {
      type = typeMatch[1];
    }

    // Check for enum values
    const enumMatch = definition.match(/enum\(\[([\s\S]*?)\]\)/);
    if (enumMatch) {
      const values: string[] = [];
      const valRe = /["']([^"']+)["']/g;
      let valMatch;
      while ((valMatch = valRe.exec(enumMatch[1])) !== null) {
        values.push(valMatch[1]);
      }
      if (values.length > 0) {
        type = values.join(" | ");
      }
    }

    // Check if optional
    const isOptional = definition.includes(".optional()");
    const isNullable = definition.includes(".nullable()");
    if (isOptional) type += " (optional)";
    if (isNullable) type += " (nullable)";

    // Extract description
    let description = "";
    const descMatch = definition.match(/\.describe\("([^"]+)"\)/);
    if (descMatch) {
      description = descMatch[1];
    }

    props.push({ name: start.name, type, description });
  }

  return props;
}

/** Build the import path for a component. */
function getImportPath(name: string): string {
  const config = loadConfig(process.cwd());
  const alias = config?.raw.aliases.proto ?? "@/components/proto";
  return `import { ${toPascalCase(name)} } from "${alias}/${name}"`;
}

/** Process a single component and return its props result. */
async function processComponent(
  name: string,
  registry: RegistryItem[],
): Promise<PropsResult | { error: string }> {
  const uiComponents = registry.filter((r) => r.type === "registry:ui");
  const item = uiComponents.find((r) => r.name === name);

  if (!item) {
    const allNames = uiComponents.map((r) => r.name);
    const suggestions = fuzzyMatch(name, allNames);
    const hint =
      suggestions.length > 0 ? ` Did you mean: ${suggestions.join(", ")}?` : "";
    return { error: `Component "${name}" not found.${hint}` };
  }

  // Fetch full component data
  let component: RegistryItem;
  try {
    component = await fetchComponent(name);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { error: `Could not fetch source for "${name}": ${msg}` };
  }

  const source = component.files?.[0]?.content ?? "";
  const displayName = toPascalCase(name);
  const variants = parseCvaVariants(source);
  const exports = parseExports(source);

  // Parse props from catalog zod source
  let props: { name: string; type: string; description: string }[] = [];
  const zodSource = component.catalog?.props?.["x-zod-source"];
  if (zodSource) {
    props = parsePropsFromZodSource(zodSource);
  }

  // Events from catalog
  const events = component.catalog?.events ?? [];

  // Import path
  const importPath = getImportPath(name);

  return {
    name,
    displayName,
    variants,
    props,
    events,
    exports,
    importPath,
  };
}

export async function propsLookup(
  components: string[],
  options: PropsOptions = {},
): Promise<void> {
  const names = components.map((c) => c.trim().toLowerCase()).filter(Boolean);

  if (names.length === 0) {
    if (options.json) {
      console.log(JSON.stringify({ error: "No component names provided" }));
    } else {
      p.log.error(
        "Please provide component names. Usage: prototyper-ui props <name...>",
      );
    }
    return;
  }

  if (!options.json) {
    p.intro(banner("Props"));
  }

  // Fetch registry
  let registry: RegistryItem[];
  try {
    registry = await fetchRegistry();
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (options.json) {
      console.log(JSON.stringify({ error: msg }));
    } else {
      p.log.error(`Could not fetch registry: ${msg}`);
    }
    return;
  }

  const results: (PropsResult | { error: string })[] = [];

  for (const name of names) {
    const result = await processComponent(name, registry);
    results.push(result);
  }

  if (options.json) {
    console.log(JSON.stringify(results, null, 2));
    return;
  }

  // Pretty print each component
  const useRich = isRichTerminal();

  // Use full TUI when running under Bun with rich terminal
  if (useRich && isBunRuntime()) {
    const validResults = results.filter(
      (r): r is PropsResult => !("error" in r),
    );
    // Print errors first
    for (const r of results) {
      if ("error" in r) p.log.error(r.error);
    }
    if (validResults.length > 0) {
      const { launchTUI } = await import("./tui/app.js");
      await launchTUI({
        initialRoute: { type: "props", items: validResults },
        standalone: true,
      });
      return;
    }
    p.outro("Done");
    return;
  }

  for (let i = 0; i < results.length; i++) {
    const result = results[i];

    if ("error" in result) {
      p.log.error(result.error);
      continue;
    }

    if (i > 0) {
      console.log(""); // separator between components
    }

    if (useRich) {
      // Rich terminal: compact component card
      console.log(
        renderComponentCard(
          {
            name: result.name,
            description: "",
            variants: result.variants,
            props: result.props.map((prop) => ({
              name: prop.name,
              type: prop.type,
              optional: prop.type.includes("optional"),
            })),
            events: result.events,
            importPath: result.importPath,
          },
          { compact: true },
        ),
      );
      continue;
    }

    // Plain text fallback
    p.log.info(pc.bold(result.displayName));

    // Variants
    if (Object.keys(result.variants).length > 0) {
      p.log.message(`  ${pc.bold("Variants")}`);
      for (const [variantName, values] of Object.entries(result.variants)) {
        p.log.message(`    ${pc.cyan(variantName)}: ${values.join(" | ")}`);
      }
    }

    // Props
    if (result.props.length > 0) {
      p.log.message(`  ${pc.bold("Props")}`);
      for (const prop of result.props) {
        const desc = prop.description
          ? ` ${pc.dim(`(${prop.description})`)}`
          : "";
        p.log.message(`    ${pc.green(prop.name)}: ${prop.type}${desc}`);
      }
    }

    // Events
    if (result.events.length > 0) {
      p.log.message(`  ${pc.bold("Events")}`);
      for (const event of result.events) {
        p.log.message(`    ${event}`);
      }
    }

    // Exports
    if (result.exports.length > 0) {
      p.log.message(`  ${pc.bold("Exports")}`);
      p.log.message(`    ${result.exports.join(", ")}`);
    }

    // Import
    p.log.message(`  ${pc.bold("Import")}`);
    p.log.message(`    ${pc.dim(result.importPath)}`);
  }

  p.outro("Done");
}
