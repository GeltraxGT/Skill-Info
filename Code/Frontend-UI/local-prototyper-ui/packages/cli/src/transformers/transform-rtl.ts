/**
 * Prefix mappings — keys end with `-` and match when the class starts with them.
 * These are safe for startsWith matching because the trailing `-` prevents partial matches.
 * Order matters: more specific prefixes must come before less specific ones.
 */
const PREFIX_MAPPINGS: [string, string][] = [
  // Border radius (before border-)
  ["rounded-tl-", "rounded-ss-"],
  ["rounded-tr-", "rounded-se-"],
  ["rounded-bl-", "rounded-es-"],
  ["rounded-br-", "rounded-ee-"],
  ["rounded-l-", "rounded-s-"],
  ["rounded-r-", "rounded-e-"],

  // Scroll margin/padding (before generic margin/padding)
  ["scroll-ml-", "scroll-ms-"],
  ["scroll-mr-", "scroll-me-"],
  ["scroll-pl-", "scroll-ps-"],
  ["scroll-pr-", "scroll-pe-"],

  // Margin
  ["ml-", "ms-"],
  ["mr-", "me-"],

  // Padding
  ["pl-", "ps-"],
  ["pr-", "pe-"],

  // Positioning
  ["left-", "start-"],
  ["right-", "end-"],

  // Border
  ["border-l-", "border-s-"],
  ["border-r-", "border-e-"],
];

/**
 * Exact mappings — keys match the entire utility (no trailing `-`).
 * These require an exact match to prevent false positives like `rounded-l` matching `rounded-lg`.
 */
const EXACT_MAPPINGS: Record<string, string> = {
  "rounded-tl": "rounded-ss",
  "rounded-tr": "rounded-se",
  "rounded-bl": "rounded-es",
  "rounded-br": "rounded-ee",
  "rounded-l": "rounded-s",
  "rounded-r": "rounded-e",
  "border-l": "border-s",
  "border-r": "border-e",
  "text-left": "text-start",
  "text-right": "text-end",
  "float-left": "float-start",
  "float-right": "float-end",
};

/**
 * Transform a single Tailwind class to use logical properties.
 * Handles modifiers (hover:, md:, etc.) and negative values (-ml-4).
 */
function transformClass(cls: string): string {
  // Split into modifier part and utility part at the last `:`
  const lastColon = cls.lastIndexOf(":");
  let modifiers = "";
  let utility = cls;

  if (lastColon !== -1) {
    modifiers = cls.slice(0, lastColon + 1);
    utility = cls.slice(lastColon + 1);
  }

  // Handle negative prefix
  let negative = "";
  let base = utility;
  if (base.startsWith("-")) {
    negative = "-";
    base = base.slice(1);
  }

  // Try exact mappings first
  if (base in EXACT_MAPPINGS) {
    return `${modifiers}${negative}${EXACT_MAPPINGS[base]}`;
  }

  // Try prefix mappings (all end with `-`, safe for startsWith)
  for (const [from, to] of PREFIX_MAPPINGS) {
    if (base.startsWith(from)) {
      const rest = base.slice(from.length);
      return `${modifiers}${negative}${to}${rest}`;
    }
  }

  return cls;
}

/**
 * Replace all physical classes with logical equivalents in a class string.
 */
function replaceClasses(classStr: string): string {
  return classStr.split(/\s+/).filter(Boolean).map(transformClass).join(" ");
}

/**
 * Transform physical Tailwind CSS properties to logical properties for RTL support.
 *
 * This is a string-based transform (no AST). It scans className attributes
 * and cn() calls, replacing physical properties (ml-, mr-, left-, right-, etc.)
 * with their logical equivalents (ms-, me-, start-, end-, etc.).
 */
export function transformRtl(source: string): string {
  if (!source) return source;

  let result = source;

  // Handle className="..."
  result = result.replace(
    /className\s*=\s*"([^"]*)"/g,
    (_match, classes: string) => {
      return `className="${replaceClasses(classes)}"`;
    },
  );

  // Handle className='...'
  result = result.replace(
    /className\s*=\s*'([^']*)'/g,
    (_match, classes: string) => {
      return `className='${replaceClasses(classes)}'`;
    },
  );

  // Handle className={`...`}
  result = result.replace(
    /className\s*=\s*\{`([^`]*)`\}/g,
    (_match, classes: string) => {
      return `className={\`${replaceClasses(classes)}\`}`;
    },
  );

  // Handle string literals inside cn() calls
  result = result.replace(/cn\(([^)]*)\)/g, (_match, args: string) => {
    let newArgs = args.replace(/"([^"]*)"/g, (_m: string, classes: string) => {
      return `"${replaceClasses(classes)}"`;
    });
    newArgs = newArgs.replace(/'([^']*)'/g, (_m: string, classes: string) => {
      return `'${replaceClasses(classes)}'`;
    });
    return `cn(${newArgs})`;
  });

  return result;
}
