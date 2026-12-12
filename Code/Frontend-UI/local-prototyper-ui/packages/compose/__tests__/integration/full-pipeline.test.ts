import { describe, it, expect } from "vitest";
import { z } from "zod";

import {
  defineCatalog,
  defineComponent,
  defineAction,
  buildSystemPrompt,
  buildUserPrompt,
  createSpecBuilder,
} from "../../src/catalog";

import {
  createStreamCompiler,
  actionBinding,
  check,
  visibility,
} from "../../src/core";

import type { Spec, ActionBinding } from "../../src/core";

// =============================================================================
// Shared catalog used across tests
// =============================================================================

function createTestCatalog() {
  return defineCatalog({
    components: {
      Button: defineComponent({
        description: "A clickable button",
        props: z.object({
          label: z.string(),
          variant: z.enum(["primary", "secondary", "ghost"]).optional(),
          disabled: z.boolean().optional(),
        }),
        events: ["click"],
      }),
      Card: defineComponent({
        description: "A container card with optional title",
        props: z.object({
          title: z.string().optional(),
          padding: z.enum(["sm", "md", "lg"]).optional(),
        }),
        slots: ["header", "footer"],
      }),
      Input: defineComponent({
        description: "A text input field",
        props: z.object({
          placeholder: z.string().optional(),
          type: z.enum(["text", "email", "password"]).optional(),
          value: z.string().optional(),
        }),
        events: ["change", "blur"],
      }),
    },
    actions: {
      submitForm: defineAction({
        description: "Submit the form data to the server",
        params: z.object({
          formId: z.string().optional(),
        }),
      }),
    },
  });
}

// =============================================================================
// 1. Catalog → Schema → Validate flow
// =============================================================================

describe("Catalog → Schema → Validate flow", () => {
  const catalog = createTestCatalog();

  it("zodSchema() returns a Zod schema", () => {
    const schema = catalog.zodSchema();
    expect(schema).toBeDefined();
    // Zod schemas have a safeParse method
    expect(typeof schema.safeParse).toBe("function");
  });

  it("jsonSchema() returns a proper JSON Schema structure", () => {
    const jsonSchema = catalog.jsonSchema();
    expect(jsonSchema).toBeDefined();
    expect(typeof jsonSchema).toBe("object");
    // JSON Schema should have a type property at top level or within definitions
    // The z.toJSONSchema output should have type: "object" or similar structure
    expect(jsonSchema).toHaveProperty("type");
    expect(jsonSchema).toHaveProperty("properties");
  });

  it("valid spec passes catalog.validate()", () => {
    const builder = createSpecBuilder(catalog);

    const cardEl = builder.element(
      "card",
      "Card",
      { title: "Login" },
      {
        children: ["email", "btn"],
      },
    );
    const emailEl = builder.element("email", "Input", { placeholder: "Email" });
    const btnEl = builder.element("btn", "Button", { label: "Submit" });

    const spec = builder.spec("card", {
      [cardEl.key]: cardEl.element,
      [emailEl.key]: emailEl.element,
      [btnEl.key]: btnEl.element,
    });

    const result = catalog.validate(spec);
    expect(result.valid).toBe(true);
    expect(result.data).toBeDefined();
  });

  it("invalid spec with unknown component fails validation", () => {
    const spec: Spec = {
      root: "main",
      elements: {
        main: {
          type: "UnknownWidget",
          props: { foo: "bar" },
        },
      },
    };

    const result = catalog.validate(spec);
    // The Zod enum validation should reject the unknown component type
    expect(result.valid).toBe(false);
    expect(result.issues.length).toBeGreaterThan(0);
  });

  it("spec with expression props passes validation", () => {
    const spec: Spec = {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { title: "Form" },
          children: ["nameInput"],
        },
        nameInput: {
          type: "Input",
          props: {
            placeholder: "Enter name",
            value: { $state: "/name" },
          },
        },
      },
      state: { name: "" },
    };

    const result = catalog.validate(spec);
    expect(result.valid).toBe(true);
  });
});

// =============================================================================
// 2. Catalog → Prompt → Mock AI → Parse → Validate flow
// =============================================================================

describe("Catalog → Prompt → Mock AI → Parse → Validate flow", () => {
  const catalog = createTestCatalog();

  it("generates system and user prompts", () => {
    const systemPrompt = buildSystemPrompt(catalog, { mode: "generate" });
    expect(systemPrompt).toContain("Button");
    expect(systemPrompt).toContain("Card");
    expect(systemPrompt).toContain("Input");
    expect(systemPrompt).toContain("submitForm");
    expect(systemPrompt).toContain("JSONL");
    expect(systemPrompt).toContain("AVAILABLE COMPONENTS");

    const userPrompt = buildUserPrompt("Build a login form", {
      maxPromptLength: 100,
    });
    expect(userPrompt).toContain("Build a login form");
  });

  it("parses mock JSONL into a valid spec", () => {
    const mockLines = [
      JSON.stringify({ op: "add", path: "/root", value: "card" }),
      JSON.stringify({
        op: "add",
        path: "/elements/card",
        value: {
          type: "Card",
          props: { title: "Login" },
          children: ["email", "btn"],
        },
      }),
      JSON.stringify({
        op: "add",
        path: "/elements/email",
        value: {
          type: "Input",
          props: { placeholder: "Email" },
        },
      }),
      JSON.stringify({
        op: "add",
        path: "/elements/btn",
        value: {
          type: "Button",
          props: { label: "Submit" },
          on: { click: { action: "submitForm" } },
        },
      }),
    ];

    const compiler = createStreamCompiler();

    // Feed all lines at once as a single chunk (with trailing newline to flush)
    const chunk = mockLines.join("\n") + "\n";
    const result = compiler.push(chunk);

    expect(result).not.toBeNull();
    const spec = result!;

    // Verify structure
    expect(spec.root).toBe("card");
    expect(spec.elements).toHaveProperty("card");
    expect(spec.elements).toHaveProperty("email");
    expect(spec.elements).toHaveProperty("btn");
    expect(spec.elements.card.type).toBe("Card");
    expect(spec.elements.card.props.title).toBe("Login");
    expect(spec.elements.card.children).toEqual(["email", "btn"]);
    expect(spec.elements.email.type).toBe("Input");
    expect(spec.elements.btn.type).toBe("Button");
    expect(spec.elements.btn.on).toEqual({
      click: { action: "submitForm" },
    });

    // Validate against catalog
    const validation = catalog.validate(spec);
    expect(validation.valid).toBe(true);
  });

  it("handles incremental line-by-line streaming", () => {
    const compiler = createStreamCompiler();

    // Push one line at a time (each with trailing newline)
    const r1 = compiler.push(
      JSON.stringify({ op: "add", path: "/root", value: "card" }) + "\n",
    );
    expect(r1).not.toBeNull();
    expect(r1!.root).toBe("card");

    const r2 = compiler.push(
      JSON.stringify({
        op: "add",
        path: "/elements/card",
        value: { type: "Card", props: { title: "Hello" } },
      }) + "\n",
    );
    expect(r2).not.toBeNull();
    expect(r2!.elements.card.type).toBe("Card");

    // Current spec should reflect all patches
    const finalSpec = compiler.getSpec();
    expect(finalSpec).not.toBeNull();
    expect(finalSpec!.root).toBe("card");
    expect(finalSpec!.elements.card).toBeDefined();
  });
});

// =============================================================================
// 3. Refinement flow
// =============================================================================

describe("Refinement flow", () => {
  const catalog = createTestCatalog();

  it("generates refinement prompt with existing spec context", () => {
    const existingSpec: Spec = {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { title: "Login" },
          children: ["email", "btn"],
        },
        email: {
          type: "Input",
          props: { placeholder: "Email" },
        },
        btn: {
          type: "Button",
          props: { label: "Submit" },
          on: { click: { action: "submitForm" } },
        },
      },
    };

    const prompt = buildUserPrompt("Add a password field", {
      currentSpec: existingSpec,
    });

    // Should contain refinement instructions
    expect(prompt).toContain("already loaded");
    expect(prompt).toContain("ONLY");
    expect(prompt).toContain("patch");
    // Should include the existing spec JSON
    expect(prompt).toContain("Login");
    expect(prompt).toContain("Add a password field");
  });

  it("applies refinement patches to an existing spec", () => {
    // Start from an existing spec
    const compiler = createStreamCompiler();

    // First, build the initial spec
    const initialLines = [
      JSON.stringify({ op: "add", path: "/root", value: "card" }),
      JSON.stringify({
        op: "add",
        path: "/elements/card",
        value: {
          type: "Card",
          props: { title: "Login" },
          children: ["email", "btn"],
        },
      }),
      JSON.stringify({
        op: "add",
        path: "/elements/email",
        value: { type: "Input", props: { placeholder: "Email" } },
      }),
      JSON.stringify({
        op: "add",
        path: "/elements/btn",
        value: {
          type: "Button",
          props: { label: "Submit" },
          on: { click: { action: "submitForm" } },
        },
      }),
    ];
    compiler.push(initialLines.join("\n") + "\n");

    // Now apply refinement patches (add password field)
    const refinementLines = [
      JSON.stringify({
        op: "add",
        path: "/elements/password",
        value: {
          type: "Input",
          props: { placeholder: "Password", type: "password" },
        },
      }),
      JSON.stringify({
        op: "replace",
        path: "/elements/card/children",
        value: ["email", "password", "btn"],
      }),
    ];
    const result = compiler.push(refinementLines.join("\n") + "\n");

    expect(result).not.toBeNull();
    const spec = result!;

    // Verify the password field was added
    expect(spec.elements).toHaveProperty("password");
    expect(spec.elements.password.type).toBe("Input");
    expect(spec.elements.password.props.type).toBe("password");

    // Verify the card children were updated
    expect(spec.elements.card.children).toEqual(["email", "password", "btn"]);

    // Validate the updated spec
    const validation = catalog.validate(spec);
    expect(validation.valid).toBe(true);
  });
});

// =============================================================================
// 4. DX helpers integration
// =============================================================================

describe("DX helpers integration", () => {
  const catalog = createTestCatalog();

  it("actionBinding.setState produces a valid action binding", () => {
    const binding = actionBinding.setState("/name", "John");
    expect(binding).toEqual({
      action: "setState",
      params: { path: "/name", value: "John" },
    });
    expect(binding.action).toBe("setState");
    expect(binding.params).toEqual({ path: "/name", value: "John" });
  });

  it("actionBinding.withConfirm produces a valid ActionBinding with confirm", () => {
    const binding = actionBinding.withConfirm("delete", {
      title: "Sure?",
      message: "This cannot be undone",
    });

    expect(binding.action).toBe("delete");
    expect(binding.confirm).toBeDefined();
    expect(binding.confirm!.title).toBe("Sure?");
    expect(binding.confirm!.message).toBe("This cannot be undone");
  });

  it("check helpers produce valid ValidationCheck objects", () => {
    const requiredCheck = check.required();
    expect(requiredCheck.validator).toBe("required");
    expect(requiredCheck.message).toBe("This field is required");

    const emailCheck = check.email();
    expect(emailCheck.validator).toBe("email");

    const minLenCheck = check.minLength(8);
    expect(minLenCheck.validator).toBe("minLength");
    expect(minLenCheck.args).toEqual({ min: 8 });
  });

  it("visibility helpers produce valid conditions", () => {
    const whenCond = visibility.when("/user/isLoggedIn");
    expect(whenCond).toEqual({ $state: "/user/isLoggedIn" });

    const eqCond = visibility.eq("/user/role", "admin");
    expect(eqCond).toEqual({ $state: "/user/role", eq: "admin" });

    const unlessCond = visibility.unless("/ui/loading");
    expect(unlessCond).toEqual({ $state: "/ui/loading", not: true });

    const andCond = visibility.and(
      visibility.when("/user/isLoggedIn"),
      visibility.eq("/user/role", "admin"),
    );
    expect(andCond).toEqual({
      $and: [
        { $state: "/user/isLoggedIn" },
        { $state: "/user/role", eq: "admin" },
      ],
    });
  });

  it("spec with DX helpers validates correctly", () => {
    const builder = createSpecBuilder(catalog);

    const cardEl = builder.element(
      "card",
      "Card",
      { title: "Dashboard" },
      {
        children: ["greeting", "deleteBtn"],
        visible: visibility.when("/user/isLoggedIn"),
      },
    );

    const greetingEl = builder.element(
      "greeting",
      "Input",
      {
        placeholder: "Name",
        value: { $state: "/name" },
      },
      {
        on: {
          change: actionBinding.setState("/name", ""),
        },
      },
    );

    const deleteBtnEl = builder.element(
      "deleteBtn",
      "Button",
      {
        label: "Delete",
      },
      {
        visible: visibility.eq("/user/role", "admin"),
        on: {
          click: actionBinding.withConfirm("delete", { title: "Sure?" }),
        },
      },
    );

    const spec = builder.spec(
      "card",
      {
        [cardEl.key]: cardEl.element,
        [greetingEl.key]: greetingEl.element,
        [deleteBtnEl.key]: deleteBtnEl.element,
      },
      {
        name: "",
        user: { isLoggedIn: true, role: "admin" },
      },
    );

    const result = catalog.validate(spec);
    expect(result.valid).toBe(true);

    // Verify the spec structure includes the helper-generated values
    expect(spec.elements.card.visible).toEqual({ $state: "/user/isLoggedIn" });
    expect(spec.elements.deleteBtn.visible).toEqual({
      $state: "/user/role",
      eq: "admin",
    });
    expect(spec.elements.deleteBtn.on!.click).toHaveProperty("confirm");
    expect(
      (spec.elements.deleteBtn.on!.click as ActionBinding).confirm!.title,
    ).toBe("Sure?");
  });

  it("check.required() object has the expected shape", () => {
    const requiredCheck = check.required("Name is required");
    expect(requiredCheck).toEqual({
      validator: "required",
      message: "Name is required",
    });
  });

  it("actionBinding.simple produces a minimal binding", () => {
    const binding = actionBinding.simple("doSomething", { key: "val" });
    expect(binding).toEqual({
      action: "doSomething",
      params: { key: "val" },
    });

    const noParams = actionBinding.simple("doSomething");
    expect(noParams).toEqual({ action: "doSomething" });
    expect(noParams.params).toBeUndefined();
  });

  it("actionBinding.withSuccess chains an onSuccess handler", () => {
    const binding = actionBinding.withSuccess(
      "saveForm",
      { navigate: "/success" },
      { formId: "login" },
    );
    expect(binding.action).toBe("saveForm");
    expect(binding.onSuccess).toEqual({ navigate: "/success" });
    expect(binding.params).toEqual({ formId: "login" });
  });

  it("actionBinding.pushState and removeState produce correct bindings", () => {
    const push = actionBinding.pushState("/items", { id: "1", name: "New" });
    expect(push).toEqual({
      action: "pushState",
      params: { path: "/items", value: { id: "1", name: "New" } },
    });

    const remove = actionBinding.removeState("/items", 0);
    expect(remove).toEqual({
      action: "removeState",
      params: { path: "/items", index: 0 },
    });
  });
});
