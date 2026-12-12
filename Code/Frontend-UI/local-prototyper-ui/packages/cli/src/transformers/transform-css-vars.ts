export interface TransformCssVarsOptions {
  source: string;
  /** Whether to inline CSS variable references (default: false) */
  inline?: boolean;
}

/**
 * Mapping of common Tailwind hardcoded color classes to Prototyper UI token classes.
 * Empty string means the class should be removed entirely.
 */
const COLOR_MAPPINGS: Record<string, string> = {
  // Backgrounds
  "bg-white": "bg-background",
  "bg-gray-50": "bg-surface",
  "bg-gray-100": "bg-surface-secondary",
  "bg-gray-200": "bg-surface-tertiary",
  "bg-slate-50": "bg-surface",
  "bg-slate-100": "bg-surface-secondary",
  "bg-slate-200": "bg-surface-tertiary",
  "bg-zinc-50": "bg-surface",
  "bg-zinc-100": "bg-surface-secondary",
  "bg-zinc-200": "bg-surface-tertiary",
  "bg-neutral-50": "bg-surface",
  "bg-neutral-100": "bg-surface-secondary",
  "bg-neutral-200": "bg-surface-tertiary",

  // Text
  "text-gray-900": "text-foreground",
  "text-gray-800": "text-foreground",
  "text-gray-700": "text-foreground",
  "text-gray-500": "text-muted-foreground",
  "text-gray-400": "text-muted-foreground",
  "text-slate-900": "text-foreground",
  "text-slate-800": "text-foreground",
  "text-slate-700": "text-foreground",
  "text-slate-500": "text-muted-foreground",
  "text-slate-400": "text-muted-foreground",
  "text-zinc-900": "text-foreground",
  "text-zinc-700": "text-foreground",
  "text-zinc-500": "text-muted-foreground",
  "text-zinc-400": "text-muted-foreground",

  // Borders
  "border-gray-200": "border-border",
  "border-gray-300": "border-border",
  "border-slate-200": "border-border",
  "border-slate-300": "border-border",
  "border-zinc-200": "border-border",
  "border-zinc-300": "border-border",

  // Interactive states
  "hover:bg-gray-100": "hover-only:hover:bg-accent",
  "hover:bg-gray-50": "hover-only:hover:bg-accent",
  "hover:bg-slate-100": "hover-only:hover:bg-accent",
  "hover:bg-slate-50": "hover-only:hover:bg-accent",

  // Focus — replaced by utility classes
  "focus:ring-blue-500": "focus-visible:focus-ring",
  "focus:ring-2": "",
  "focus:ring-offset-2": "",

  // Status
  "bg-red-500": "bg-destructive",
  "bg-red-600": "bg-destructive",
  "text-red-500": "text-destructive",
  "text-red-600": "text-destructive",
  "bg-green-500": "bg-success",
  "bg-green-600": "bg-success",
  "text-green-500": "text-success",
  "text-green-600": "text-success",

  // Dark mode variants
  "dark:bg-gray-900": "dark:bg-background",
  "dark:bg-gray-800": "dark:bg-surface",
  "dark:bg-gray-700": "dark:bg-surface-secondary",
  "dark:text-gray-100": "dark:text-foreground",
  "dark:text-gray-400": "dark:text-muted-foreground",
  "dark:border-gray-700": "dark:border-border",
  "dark:border-gray-600": "dark:border-border",
};

/**
 * Regex to find className attribute values in JSX.
 * Matches:
 * - className="..."
 * - className='...'
 * - className={`...`}
 * - className={cn("...", ...)}  (content inside cn() string args)
 */
const CLASS_NAME_PATTERNS = [
  // className="..." or className='...'
  /className\s*=\s*"([^"]*)"/g,
  /className\s*=\s*'([^']*)'/g,
  // className={`...`}
  /className\s*=\s*\{`([^`]*)`\}/g,
  // cn("...", ...) — match string arguments inside cn()
  /cn\(([^)]*)\)/g,
];

/**
 * Replace classes in a single class string.
 */
function replaceClasses(classStr: string): string {
  let result = classStr;

  for (const [from, to] of Object.entries(COLOR_MAPPINGS)) {
    // Build a regex that matches the class as a whole word
    const escaped = from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(?<=^|\\s)${escaped}(?=$|\\s)`, "g");
    result = result.replace(re, to);
  }

  // Clean up multiple spaces from empty replacements
  result = result.replace(/\s{2,}/g, " ").trim();
  return result;
}

/**
 * Transform hardcoded Tailwind color classes to Prototyper UI CSS variable token classes.
 *
 * This is a string-based transform (no AST). It scans className attributes
 * and cn() calls, replacing known color utility classes with their token equivalents.
 */
export function transformCssVars(options: TransformCssVarsOptions): string {
  const { source } = options;

  if (!source) return source;

  let result = source;

  // Handle className="..." and className='...'
  result = result.replace(
    /className\s*=\s*"([^"]*)"/g,
    (_match, classes: string) => {
      const replaced = replaceClasses(classes);
      return `className="${replaced}"`;
    },
  );

  result = result.replace(
    /className\s*=\s*'([^']*)'/g,
    (_match, classes: string) => {
      const replaced = replaceClasses(classes);
      return `className='${replaced}'`;
    },
  );

  // Handle className={`...`} (template literals without expressions)
  result = result.replace(
    /className\s*=\s*\{`([^`]*)`\}/g,
    (_match, classes: string) => {
      const replaced = replaceClasses(classes);
      return `className={\`${replaced}\`}`;
    },
  );

  // Handle string literals inside cn() calls
  result = result.replace(/cn\(([^)]*)\)/g, (_match, args: string) => {
    // Replace classes within double-quoted strings
    let newArgs = args.replace(/"([^"]*)"/g, (_m: string, classes: string) => {
      return `"${replaceClasses(classes)}"`;
    });
    // Replace classes within single-quoted strings
    newArgs = newArgs.replace(/'([^']*)'/g, (_m: string, classes: string) => {
      return `'${replaceClasses(classes)}'`;
    });
    return `cn(${newArgs})`;
  });

  return result;
}
