import { ICON_LIBRARIES, DEFAULT_ICON_LIBRARY } from "../icons/index.js";

export interface TransformIconsOptions {
  /** Source code to transform */
  source: string;
  /** Target icon library name */
  library: string;
}

/**
 * Regex to match `import { Icon1, Icon2 } from "lucide-react"`
 * Captures the named imports and handles multiline.
 */
const LUCIDE_IMPORT_RE =
  /import\s*\{([^}]+)\}\s*from\s*["']lucide-react["'];?/g;

/**
 * Transform icon imports and usages from lucide-react to a target icon library.
 *
 * This is a string-based transform (no AST dependency). It:
 * 1. Finds all `import { ... } from "lucide-react"` statements
 * 2. Maps each icon name to the target library's equivalent
 * 3. Rewrites the import to use the target library's package
 * 4. Replaces JSX usages of renamed icons
 */
export function transformIcons(options: TransformIconsOptions): string {
  const { source, library } = options;

  // No transform needed if target is lucide (the default)
  if (library === DEFAULT_ICON_LIBRARY) {
    return source;
  }

  const lib = ICON_LIBRARIES[library];
  if (!lib) {
    return source;
  }

  // Build a reverse map from lucide canonical names to the library's icon names
  const lucideLib = ICON_LIBRARIES[DEFAULT_ICON_LIBRARY];
  // lucideLib.iconMap maps canonical → lucide name (which are the same for lucide)
  // We need: lucide import name → target library name
  // The canonical names ARE the lucide import names (lucide's iconMap is identity)

  // Collect all renames needed across all import statements
  const renames = new Map<string, string>();
  const unmapped: string[] = [];

  let result = source;

  // First pass: find all lucide imports and build the rename map
  const importMatches = [...source.matchAll(LUCIDE_IMPORT_RE)];
  if (importMatches.length === 0) {
    return source;
  }

  for (const match of importMatches) {
    const importList = match[1];
    const iconNames = importList
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const mappedIcons: string[] = [];
    const unmappedIcons: string[] = [];

    for (const iconName of iconNames) {
      // Find the canonical name for this lucide icon
      // Since lucide's iconMap is identity, the import name IS the canonical name
      const canonicalName = Object.entries(lucideLib.iconMap).find(
        ([, lucideName]) => lucideName === iconName,
      )?.[0];

      if (canonicalName && lib.iconMap[canonicalName]) {
        const targetName = lib.iconMap[canonicalName];
        mappedIcons.push(targetName);
        if (targetName !== iconName) {
          renames.set(iconName, targetName);
        }
      } else {
        // Icon not in the map — keep the original lucide import
        unmappedIcons.push(iconName);
        unmapped.push(iconName);
      }
    }

    // Build the replacement import(s)
    const replacements: string[] = [];

    if (mappedIcons.length > 0) {
      const importStr = lib.importTemplate.replace(
        "{icon}",
        mappedIcons.join(", "),
      );
      replacements.push(importStr);
    }

    if (unmappedIcons.length > 0) {
      // Keep a lucide import for unmapped icons, with a warning comment
      replacements.push(
        `// TODO: The following icons have no mapping in ${lib.displayName}: ${unmappedIcons.join(", ")}`,
      );
      replacements.push(
        `import { ${unmappedIcons.join(", ")} } from "lucide-react"`,
      );
    }

    result = result.replace(match[0], replacements.join("\n"));
  }

  // Second pass: replace JSX usages of renamed icons
  for (const [oldName, newName] of renames) {
    // Replace opening tags: <OldName to <NewName
    // Replace closing tags: </OldName to </NewName
    // Replace as JSX component references (but not inside strings or other identifiers)
    // Use word boundary to avoid partial matches
    const usageRe = new RegExp(
      `(?<=<\\/?|\\b)${escapeRegex(oldName)}(?=\\s|\\/>|>|\\.)`,
      "g",
    );
    result = result.replace(usageRe, newName);
  }

  return result;
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
