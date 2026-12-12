export interface TransformTwPrefixOptions {
  source: string;
  prefix: string; // e.g., "proto-"
}

/**
 * Patterns that should NOT be prefixed:
 * - Arbitrary values: [color:red], [&>div]:flex
 * - Custom data attributes: data-[state=open]:flex
 */
function shouldPrefix(cls: string): boolean {
  // Skip empty
  if (!cls) return false;

  // Skip arbitrary values [...]
  if (cls.includes("[")) return false;

  return true;
}

/**
 * Add a prefix to a single Tailwind utility class.
 *
 * Handles modifiers by inserting the prefix after the last `:`.
 * Handles negative values by inserting prefix after the leading `-`.
 *
 * Examples:
 *   "flex"               → "proto-flex"
 *   "hover:bg-accent"    → "hover:proto-bg-accent"
 *   "md:hover:bg-accent" → "md:hover:proto-bg-accent"
 *   "-ml-4"              → "-proto-ml-4"
 *   "md:-ml-4"           → "md:-proto-ml-4"
 */
function prefixClass(cls: string, prefix: string): string {
  if (!shouldPrefix(cls)) return cls;

  // Split into modifier part and utility part at the last `:`
  const lastColon = cls.lastIndexOf(":");
  let modifiers = "";
  let utility = cls;

  if (lastColon !== -1) {
    modifiers = cls.slice(0, lastColon + 1);
    utility = cls.slice(lastColon + 1);
  }

  // Check if already prefixed
  if (utility.startsWith(prefix) || utility.startsWith(`-${prefix}`)) {
    return cls;
  }

  // Handle negative prefix: -ml-4 → -proto-ml-4
  if (utility.startsWith("-")) {
    return `${modifiers}-${prefix}${utility.slice(1)}`;
  }

  return `${modifiers}${prefix}${utility}`;
}

/**
 * Add a prefix to all classes in a class string.
 */
function prefixClasses(classStr: string, prefix: string): string {
  return classStr
    .split(/\s+/)
    .filter(Boolean)
    .map((cls) => prefixClass(cls, prefix))
    .join(" ");
}

/**
 * Transform Tailwind utility classes to add a custom prefix.
 *
 * This is a string-based transform (no AST). It scans className attributes
 * and cn() calls, adding the specified prefix to each utility class.
 */
export function transformTwPrefix(options: TransformTwPrefixOptions): string {
  const { source, prefix } = options;

  if (!source || !prefix) return source;

  let result = source;

  // Handle className="..."
  result = result.replace(
    /className\s*=\s*"([^"]*)"/g,
    (_match, classes: string) => {
      return `className="${prefixClasses(classes, prefix)}"`;
    },
  );

  // Handle className='...'
  result = result.replace(
    /className\s*=\s*'([^']*)'/g,
    (_match, classes: string) => {
      return `className='${prefixClasses(classes, prefix)}'`;
    },
  );

  // Handle className={`...`}
  result = result.replace(
    /className\s*=\s*\{`([^`]*)`\}/g,
    (_match, classes: string) => {
      return `className={\`${prefixClasses(classes, prefix)}\`}`;
    },
  );

  // Handle string literals inside cn() calls
  result = result.replace(/cn\(([^)]*)\)/g, (_match, args: string) => {
    let newArgs = args.replace(/"([^"]*)"/g, (_m: string, classes: string) => {
      return `"${prefixClasses(classes, prefix)}"`;
    });
    newArgs = newArgs.replace(/'([^']*)'/g, (_m: string, classes: string) => {
      return `'${prefixClasses(classes, prefix)}'`;
    });
    return `cn(${newArgs})`;
  });

  return result;
}
