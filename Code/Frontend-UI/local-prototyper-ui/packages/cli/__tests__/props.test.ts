import { describe, it, expect } from "vitest";
import {
  parseCvaVariants,
  parseExports,
  parsePropsFromZodSource,
} from "../src/props.js";

// ---- Button source (simplified for testing) ----
const BUTTON_SOURCE = `"use client"

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/utils"

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center",
    "focus-visible:focus-ring",
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive-hover",
        outline: "border border-border bg-background",
        secondary: "bg-secondary text-secondary-foreground",
        ghost: "hover:bg-accent",
        "primary-soft": "bg-primary-soft",
        "destructive-soft": "bg-destructive-soft",
        success: "bg-success text-success-foreground",
        warning: "bg-warning text-warning-foreground",
        link: "underline-offset-4",
      },
      size: {
        default: "h-9 px-4",
        xs: "h-6 px-2",
        sm: "h-8 px-3",
        lg: "h-10 px-8",
        icon: "size-9",
        "icon-xs": "size-6",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  isPending,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants> & { isPending?: boolean }) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
export type ButtonProps = React.ComponentProps<typeof Button>
`;

const BUTTON_ZOD_SOURCE = `z.object({
    label: z.string().describe("Button text content"),
    variant: z
      .enum([
        "default",
        "destructive",
        "outline",
        "secondary",
        "ghost",
        "link",
        "primary-soft",
        "destructive-soft",
        "success",
        "warning",
      ])
      .optional()
      .describe("Visual style variant"),
    size: z
      .enum(["default", "xs", "sm", "lg", "icon"])
      .optional()
      .describe("Button size"),
    disabled: z.boolean().optional().describe("Whether the button is disabled"),
    isPending: z
      .boolean()
      .optional()
      .describe("Whether the button shows a loading spinner"),
  })`;

describe("props: parseCvaVariants", () => {
  it("extracts variant names and options from button source", () => {
    const variants = parseCvaVariants(BUTTON_SOURCE);

    expect(variants).toHaveProperty("variant");
    expect(variants).toHaveProperty("size");

    expect(variants.variant).toContain("default");
    expect(variants.variant).toContain("destructive");
    expect(variants.variant).toContain("outline");
    expect(variants.variant).toContain("secondary");
    expect(variants.variant).toContain("ghost");
    expect(variants.variant).toContain("primary-soft");
    expect(variants.variant).toContain("destructive-soft");
    expect(variants.variant).toContain("success");
    expect(variants.variant).toContain("warning");
    expect(variants.variant).toContain("link");
    expect(variants.variant).toHaveLength(10);

    expect(variants.size).toContain("default");
    expect(variants.size).toContain("xs");
    expect(variants.size).toContain("sm");
    expect(variants.size).toContain("lg");
    expect(variants.size).toContain("icon");
    expect(variants.size).toContain("icon-xs");
    expect(variants.size).toContain("icon-sm");
    expect(variants.size).toContain("icon-lg");
    expect(variants.size).toHaveLength(8);
  });

  it("returns empty object for source without CVA", () => {
    const source = `"use client"\nexport function Separator() { return <div /> }`;
    const variants = parseCvaVariants(source);
    expect(Object.keys(variants)).toHaveLength(0);
  });

  it("returns empty object for empty source", () => {
    const variants = parseCvaVariants("");
    expect(Object.keys(variants)).toHaveLength(0);
  });
});

describe("props: parsePropsFromZodSource", () => {
  it("parses button props with types and descriptions", () => {
    const props = parsePropsFromZodSource(BUTTON_ZOD_SOURCE);

    expect(props.length).toBeGreaterThanOrEqual(4);

    const label = props.find((p) => p.name === "label");
    expect(label).toBeDefined();
    expect(label!.type).toBe("string");
    expect(label!.description).toBe("Button text content");

    const variant = props.find((p) => p.name === "variant");
    expect(variant).toBeDefined();
    expect(variant!.type).toContain("default");
    expect(variant!.type).toContain("destructive");
    expect(variant!.type).toContain("optional");
    expect(variant!.description).toBe("Visual style variant");

    const disabled = props.find((p) => p.name === "disabled");
    expect(disabled).toBeDefined();
    expect(disabled!.type).toContain("boolean");
    expect(disabled!.type).toContain("optional");

    const isPending = props.find((p) => p.name === "isPending");
    expect(isPending).toBeDefined();
    expect(isPending!.type).toContain("boolean");
    expect(isPending!.description).toBe(
      "Whether the button shows a loading spinner",
    );
  });

  it("returns empty array for empty zod source", () => {
    const props = parsePropsFromZodSource("");
    expect(props).toHaveLength(0);
  });

  it("returns empty array for zod source without object", () => {
    const props = parsePropsFromZodSource("z.string()");
    expect(props).toHaveLength(0);
  });
});

describe("props: parseExports", () => {
  it("finds named exports from button source", () => {
    const exports = parseExports(BUTTON_SOURCE);
    expect(exports).toContain("Button");
    expect(exports).toContain("buttonVariants");
    expect(exports).toContain("ButtonProps");
  });

  it("returns empty array for source without exports", () => {
    const exports = parseExports("const x = 1;");
    expect(exports).toHaveLength(0);
  });
});

describe("props: multiple components", () => {
  it("parses different component sources independently", () => {
    const selectSource = `"use client"
import { cva } from "class-variance-authority"

const selectTriggerVariants = cva(
  ["flex w-full"],
  {
    variants: {
      size: {
        default: "h-9",
        sm: "h-8",
        lg: "h-10",
      },
    },
    defaultVariants: { size: "default" },
  }
)

export { Select, SelectTrigger, selectTriggerVariants, SelectContent, SelectItem, SelectValue }
export type SelectProps = React.ComponentProps<typeof Select>
`;

    const buttonVariants = parseCvaVariants(BUTTON_SOURCE);
    const selectVariants = parseCvaVariants(selectSource);

    // Button has variant + size
    expect(Object.keys(buttonVariants)).toHaveLength(2);
    expect(buttonVariants.variant).toHaveLength(10);

    // Select only has size
    expect(Object.keys(selectVariants)).toHaveLength(1);
    expect(selectVariants.size).toEqual(["default", "sm", "lg"]);

    // Exports differ
    const buttonExports = parseExports(BUTTON_SOURCE);
    const selectExports = parseExports(selectSource);
    expect(buttonExports).toContain("Button");
    expect(selectExports).toContain("SelectTrigger");
    expect(selectExports).not.toContain("Button");
  });
});

describe("props: JSON output structure", () => {
  it("produces valid JSON-serializable results from parsed data", () => {
    const variants = parseCvaVariants(BUTTON_SOURCE);
    const props = parsePropsFromZodSource(BUTTON_ZOD_SOURCE);
    const exports = parseExports(BUTTON_SOURCE);

    const result = {
      name: "button",
      displayName: "Button",
      variants,
      props,
      events: ["press"],
      exports,
      importPath: `import { Button } from "@/components/proto/button"`,
    };

    // Should serialize without errors
    const json = JSON.stringify(result);
    const parsed = JSON.parse(json);

    expect(parsed.name).toBe("button");
    expect(parsed.displayName).toBe("Button");
    expect(parsed.variants.variant).toHaveLength(10);
    expect(parsed.props.length).toBeGreaterThanOrEqual(4);
    expect(parsed.events).toEqual(["press"]);
    expect(parsed.exports).toContain("Button");
    expect(parsed.importPath).toContain("@/components/proto/button");
  });
});
