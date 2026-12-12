import fs from "node:fs";
import path from "node:path";
import pc from "picocolors";
import { logger } from "./logger.js";
import { PrototyperError } from "./errors.js";
import { ErrorCode } from "./error-codes.js";

interface RegistryInitOptions {
  force?: boolean;
  json?: boolean;
}

const TEMPLATE_REGISTRY = {
  name: "my-components",
  homepage: "https://example.com",
  items: [
    {
      name: "example-button",
      type: "registry:ui",
      description: "An example button component",
      dependencies: [],
      registryDependencies: [],
      files: [
        { path: "src/components/example-button.tsx", type: "registry:ui" },
      ],
      catalog: {
        props: {
          type: "object",
          properties: {
            label: { type: "string", description: "Button label text" },
            variant: {
              type: "string",
              enum: ["default", "outline"],
              description: "Visual variant",
            },
          },
          required: ["label"],
        },
        events: ["press"],
        slots: [],
        example: { label: "Click me", variant: "default" },
      },
    },
  ],
};

const EXAMPLE_COMPONENT = `"use client";

import * as React from "react";

interface ExampleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: "default" | "outline";
}

export function ExampleButton({
  label,
  variant = "default",
  className,
  ...props
}: ExampleButtonProps) {
  return (
    <button
      data-slot="example-button"
      data-variant={variant}
      className={className}
      {...props}
    >
      {label}
    </button>
  );
}
`;

/**
 * Initialize a new registry.json template and example component.
 */
export async function registryInit(opts: RegistryInitOptions): Promise<void> {
  const cwd = process.cwd();
  const registryPath = path.join(cwd, "registry.json");
  const componentDir = path.join(cwd, "src", "components");
  const componentPath = path.join(componentDir, "example-button.tsx");

  // Check if registry.json already exists
  if (fs.existsSync(registryPath) && !opts.force) {
    throw new PrototyperError(
      "registry.json already exists",
      ErrorCode.COMPONENT_CONFLICT,
      { path: registryPath },
      "Use --force to overwrite.",
    );
  }

  // Write registry.json
  fs.writeFileSync(
    registryPath,
    JSON.stringify(TEMPLATE_REGISTRY, null, 2) + "\n",
    "utf-8",
  );

  // Write example component
  fs.mkdirSync(componentDir, { recursive: true });
  if (!fs.existsSync(componentPath) || opts.force) {
    fs.writeFileSync(componentPath, EXAMPLE_COMPONENT, "utf-8");
  }

  if (opts.json) {
    console.log(
      JSON.stringify({
        created: [registryPath, componentPath],
      }),
    );
  } else {
    logger.success("Created registry template:");
    logger.log(`  ${pc.cyan("registry.json")}`);
    logger.log(`  ${pc.cyan("src/components/example-button.tsx")}`);
    logger.break();
    logger.info(
      `Next: edit registry.json, then run ${pc.cyan("prototyper-ui build")} to generate your registry.`,
    );
  }
}
