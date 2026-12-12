import fs from "node:fs";
import path from "node:path";

export async function GET() {
  try {
    // Read from the generated catalog JSON (component schemas)
    const catalogPath = path.join(
      process.cwd(),
      "..",
      "..",
      "packages",
      "compose",
      "src",
      "components",
      "catalog.generated.json",
    );
    const catalogRaw = JSON.parse(fs.readFileSync(catalogPath, "utf-8"));

    // Build V2 response with full metadata
    const response = {
      version: "0.5.0",
      $schema: catalogRaw.$schema,
      description: catalogRaw.description,
      components: catalogRaw.components,

      // All 8 expression types with descriptions
      expressionTypes: [
        {
          key: "$state",
          signature: '{ "$state": "/path" }',
          description: "Read a value from global state by JSON Pointer path.",
        },
        {
          key: "$bindState",
          signature: '{ "$bindState": "/path" }',
          description: "Two-way binding to a global state path (for inputs).",
        },
        {
          key: "$item",
          signature: '{ "$item": "field" }',
          description:
            'Read a field from the current repeat item. Use "" for the whole item.',
        },
        {
          key: "$bindItem",
          signature: '{ "$bindItem": "field" }',
          description: "Two-way binding to a field on the current repeat item.",
        },
        {
          key: "$index",
          signature: '{ "$index": true }',
          description: "Resolve to the current repeat index (zero-based).",
        },
        {
          key: "$cond",
          signature: '{ "$cond": <condition>, "$then": value, "$else": value }',
          description:
            "Conditional value — evaluates $cond and returns $then or $else.",
        },
        {
          key: "$template",
          signature: '{ "$template": "Hello ${/name}!" }',
          description:
            "String interpolation — ${/path} references are resolved from state.",
        },
        {
          key: "$computed",
          signature: '{ "$computed": "fnName", "args": { ... } }',
          description:
            "Call a registered computed function by name with optional args.",
        },
      ],

      // All 5 built-in actions with param schemas
      builtInActions: [
        {
          name: "setState",
          description: "Set a value at a state path.",
          params: {
            type: "object",
            properties: {
              path: {
                type: "string",
                description: "JSON Pointer path to the state value.",
              },
              value: {
                description: "The new value to set.",
              },
            },
            required: ["path", "value"],
          },
        },
        {
          name: "pushState",
          description: "Append a value to a state array.",
          params: {
            type: "object",
            properties: {
              path: {
                type: "string",
                description: "JSON Pointer path to the state array.",
              },
              value: {
                description: "The value to append.",
              },
            },
            required: ["path", "value"],
          },
        },
        {
          name: "removeState",
          description: "Remove an element from a state array by index.",
          params: {
            type: "object",
            properties: {
              path: {
                type: "string",
                description: "JSON Pointer path to the state array.",
              },
              index: {
                type: "number",
                description: "The index of the element to remove.",
              },
            },
            required: ["path", "index"],
          },
        },
        {
          name: "toggleState",
          description: "Toggle a boolean value at a state path.",
          params: {
            type: "object",
            properties: {
              path: {
                type: "string",
                description: "JSON Pointer path to the boolean state value.",
              },
            },
            required: ["path"],
          },
        },
        {
          name: "navigate",
          description: "Navigate to a URL via the host application.",
          params: {
            type: "object",
            properties: {
              url: {
                type: "string",
                description: "The URL to navigate to.",
              },
            },
            required: ["url"],
          },
        },
      ],

      // All 14 built-in validators with descriptions
      validators: [
        {
          name: "required",
          description:
            "Value is not null, undefined, empty string, or empty array.",
        },
        {
          name: "email",
          description: "Basic email format check.",
        },
        {
          name: "minLength",
          description: "String or array length >= args.min.",
          args: { min: { type: "number", description: "Minimum length." } },
        },
        {
          name: "maxLength",
          description: "String or array length <= args.max.",
          args: { max: { type: "number", description: "Maximum length." } },
        },
        {
          name: "pattern",
          description:
            "Value matches a regex pattern provided as args.pattern.",
          args: {
            pattern: { type: "string", description: "Regex pattern string." },
          },
        },
        {
          name: "min",
          description: "Numeric value >= args.min.",
          args: { min: { type: "number", description: "Minimum value." } },
        },
        {
          name: "max",
          description: "Numeric value <= args.max.",
          args: { max: { type: "number", description: "Maximum value." } },
        },
        {
          name: "numeric",
          description:
            "Value is numeric (number type, or non-empty string parseable as a number).",
        },
        {
          name: "url",
          description: "Value is a valid URL (protocol://host pattern).",
        },
        {
          name: "matches",
          description: "Value equals the value of another field at args.path.",
          args: {
            path: {
              type: "string",
              description: "JSON Pointer path to the field to compare against.",
            },
          },
        },
        {
          name: "equalTo",
          description: "Value strictly equals args.value.",
          args: { value: { description: "The value to compare against." } },
        },
        {
          name: "lessThan",
          description: "Numeric value is less than the value at args.path.",
          args: {
            path: {
              type: "string",
              description: "JSON Pointer path to the field to compare against.",
            },
          },
        },
        {
          name: "greaterThan",
          description: "Numeric value is greater than the value at args.path.",
          args: {
            path: {
              type: "string",
              description: "JSON Pointer path to the field to compare against.",
            },
          },
        },
        {
          name: "requiredIf",
          description:
            "Required only if the field at args.path is truthy. If the condition field is falsy, this check always passes.",
          args: {
            path: {
              type: "string",
              description: "JSON Pointer path to the condition field.",
            },
          },
        },
      ],
    };

    return new Response(JSON.stringify(response, null, 2), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    });
  } catch (error) {
    return Response.json(
      { error: "Failed to load compose catalog" },
      { status: 500 },
    );
  }
}
