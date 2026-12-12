import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

export function register(server: McpServer): void {
  server.tool(
    "get_ui_helpers",
    "Get the DX helper reference for building Compose specs programmatically. Includes actionBinding.*, check.*, and visibility.* helpers.",
    {},
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async () => {
      const helpers = `Compose DX Helpers

Action Helpers (actionBinding.*)

- actionBinding.simple(action, params?) → ActionBinding
- actionBinding.withConfirm(action, confirm, params?) → ActionBinding
- actionBinding.withSuccess(action, onSuccess, params?) → ActionBinding
- actionBinding.setState(path, value) → ActionBinding
- actionBinding.pushState(path, value) → ActionBinding
- actionBinding.removeState(path, index) → ActionBinding
- actionBinding.toggleState(path) → ActionBinding
- actionBinding.navigate(url) → ActionBinding

Validation Helpers (check.*)

- check.required(message?) → ValidationCheck
- check.email(message?) → ValidationCheck
- check.minLength(min, message?) → ValidationCheck
- check.maxLength(max, message?) → ValidationCheck
- check.pattern(pattern, message?) → ValidationCheck
- check.min(min, message?) → ValidationCheck  (min can be number or { $state: "/path" })
- check.max(max, message?) → ValidationCheck
- check.numeric(message?) → ValidationCheck
- check.url(message?) → ValidationCheck
- check.matches(statePath, message?) → ValidationCheck
- check.equalTo(value, message?) → ValidationCheck
- check.lessThan(statePath, message?) → ValidationCheck
- check.greaterThan(statePath, message?) → ValidationCheck
- check.requiredIf(fieldPath, message?) → ValidationCheck

Visibility Helpers (visibility.*)

- visibility.always / visibility.never
- visibility.when(path) / visibility.unless(path)
- visibility.eq(path, value) / visibility.neq(path, value)
- visibility.gt(path, value) / visibility.gte/lt/lte(path, value)
(value can be number or { $state: "/path" })
- visibility.and(...conditions) / visibility.or(...conditions)
- visibility.item.when(field) / visibility.item.eq(field, value) / ...
- visibility.index.eq(n) / visibility.index.lt(n) / ...`;
      return { content: [{ type: "text" as const, text: helpers }] };
    },
  );
}
