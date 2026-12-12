import { describe, it, expect } from "vitest";
import type { Spec } from "../../src/core/types";
import { specToJSX, buildImportMap } from "../../src/codegen/index";

// =============================================================================
// Compound component codegen
// =============================================================================

describe("specToJSX compound components", () => {
  it("generates proper nested Select JSX from options prop", () => {
    const spec: Spec = {
      root: "sel",
      elements: {
        sel: {
          type: "Select",
          props: {
            options: [
              { value: "us", label: "United States" },
              { value: "ca", label: "Canada" },
              { value: "uk", label: "United Kingdom" },
            ],
            placeholder: "Select a country",
          },
        },
      },
      state: {},
    };
    const code = specToJSX(spec);

    expect(code).toContain("<Select>");
    expect(code).toContain("<SelectTrigger>");
    expect(code).toContain('<SelectValue placeholder="Select a country" />');
    expect(code).toContain("</SelectTrigger>");
    expect(code).toContain("<SelectContent>");
    expect(code).toContain('<SelectItem value="us">United States</SelectItem>');
    expect(code).toContain('<SelectItem value="ca">Canada</SelectItem>');
    expect(code).toContain(
      '<SelectItem value="uk">United Kingdom</SelectItem>',
    );
    expect(code).toContain("</SelectContent>");
    expect(code).toContain("</Select>");

    // All sub-components should import from the same file
    expect(code).toContain("SelectTrigger");
    expect(code).toContain("SelectValue");
    expect(code).toContain("SelectContent");
    expect(code).toContain("SelectItem");
  });

  it("generates Card with CardHeader/CardTitle/CardDescription", () => {
    const spec: Spec = {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: {
            title: "Settings",
            description: "Manage your account settings",
          },
          children: ["content"],
        },
        content: {
          type: "Text",
          props: { content: "Card body content" },
        },
      },
      state: {},
    };
    const code = specToJSX(spec);

    expect(code).toContain("<Card>");
    expect(code).toContain("<CardHeader>");
    expect(code).toContain("<CardTitle>Settings</CardTitle>");
    expect(code).toContain(
      "<CardDescription>Manage your account settings</CardDescription>",
    );
    expect(code).toContain("</CardHeader>");
    expect(code).toContain("</Card>");
  });

  it("generates Accordion with items", () => {
    const spec: Spec = {
      root: "acc",
      elements: {
        acc: {
          type: "Accordion",
          props: {
            items: [
              { title: "Section 1", value: "s1", content: "Content 1" },
              { title: "Section 2", value: "s2", content: "Content 2" },
            ],
            type: "single",
            collapsible: true,
          },
        },
      },
      state: {},
    };
    const code = specToJSX(spec);

    expect(code).toContain("<Accordion");
    expect(code).toContain('type="single"');
    expect(code).toContain("collapsible");
    expect(code).toContain('<AccordionItem value="s1">');
    expect(code).toContain("<AccordionTrigger>Section 1</AccordionTrigger>");
    expect(code).toContain("<AccordionContent>Content 1</AccordionContent>");
    expect(code).toContain('<AccordionItem value="s2">');
    expect(code).toContain("</Accordion>");
  });

  it("generates Tabs with items", () => {
    const spec: Spec = {
      root: "tabs",
      elements: {
        tabs: {
          type: "Tabs",
          props: {
            items: [
              {
                value: "account",
                label: "Account",
                content: "Account settings",
              },
              {
                value: "settings",
                label: "Settings",
                content: "General settings",
              },
            ],
            defaultValue: "account",
          },
        },
      },
      state: {},
    };
    const code = specToJSX(spec);

    expect(code).toContain("<Tabs");
    expect(code).toContain('defaultValue="account"');
    expect(code).toContain("<TabsList>");
    expect(code).toContain(
      '<TabsTrigger value="account">Account</TabsTrigger>',
    );
    expect(code).toContain(
      '<TabsTrigger value="settings">Settings</TabsTrigger>',
    );
    expect(code).toContain("</TabsList>");
    expect(code).toContain(
      '<TabsContent value="account">Account settings</TabsContent>',
    );
    expect(code).toContain(
      '<TabsContent value="settings">General settings</TabsContent>',
    );
    expect(code).toContain("</Tabs>");
  });

  it("generates Dialog with title and description", () => {
    const spec: Spec = {
      root: "dlg",
      elements: {
        dlg: {
          type: "Dialog",
          props: {
            title: "Edit Profile",
            description: "Update your information",
          },
        },
      },
      state: {},
    };
    const code = specToJSX(spec);

    expect(code).toContain("<Dialog>");
    expect(code).toContain("<DialogContent>");
    expect(code).toContain("<DialogHeader>");
    expect(code).toContain("<DialogTitle>Edit Profile</DialogTitle>");
    expect(code).toContain(
      "<DialogDescription>Update your information</DialogDescription>",
    );
    expect(code).toContain("</DialogHeader>");
    expect(code).toContain("</DialogContent>");
    expect(code).toContain("</Dialog>");
  });
});

// =============================================================================
// $cond / $computed codegen
// =============================================================================

describe("specToJSX $cond expressions", () => {
  it("generates ternary for $cond with $state condition", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Text",
          props: {
            content: {
              $cond: { $state: "/loggedIn" },
              $then: "Welcome back!",
              $else: "Please log in",
            } as any,
          },
        },
      },
      state: { loggedIn: false },
    };
    const code = specToJSX(spec);
    expect(code).toContain("loggedIn ?");
    expect(code).toContain('"Welcome back!"');
    expect(code).toContain('"Please log in"');
  });

  it("generates ternary for $cond with comparison", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Text",
          props: {
            content: {
              $cond: { $state: "/count", gt: 0 },
              $then: "Has items",
              $else: "Empty",
            } as any,
          },
        },
      },
      state: { count: 0 },
    };
    const code = specToJSX(spec);
    expect(code).toContain("count > 0");
    expect(code).toContain('"Has items"');
    expect(code).toContain('"Empty"');
  });

  it("generates $cond without $else as empty string", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Badge",
          props: {
            label: {
              $cond: { $state: "/isNew" },
              $then: "NEW",
            } as any,
          },
        },
      },
      state: { isNew: true },
    };
    const code = specToJSX(spec);
    expect(code).toContain("isNew ?");
    expect(code).toContain('"NEW"');
    expect(code).toContain('""');
  });
});

describe("specToJSX $computed expressions", () => {
  it("generates inline expression for $computed", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Text",
          props: {
            content: {
              $computed: "items.length",
            } as any,
          },
        },
      },
      state: { items: [] },
    };
    const code = specToJSX(spec);
    expect(code).toContain("{items.length}");
  });
});

// =============================================================================
// Auto-import discovery
// =============================================================================

describe("buildImportMap", () => {
  it("resolves all registered components (no hardcoded misses)", () => {
    // Create a minimal catalog mock
    const mockCatalog = {
      components: {
        Button: { props: {}, description: "Button" },
        Card: {
          props: {},
          description: "Card",
          compoundStructure: {
            parent: "Card",
            optionalChildren: [
              "CardHeader",
              "CardTitle",
              "CardContent",
              "CardFooter",
            ],
          },
        },
        Select: {
          props: {},
          description: "Select",
          compoundStructure: {
            parent: "Select",
            requiredChildren: ["SelectTrigger", "SelectContent"],
            optionalChildren: ["SelectItem", "SelectValue", "SelectGroup"],
          },
        },
        NumberField: { props: {}, description: "Number field" },
      },
      actions: {},
      componentNames() {
        return Object.keys(this.components);
      },
    } as any;

    const map = buildImportMap(mockCatalog);

    // Base components
    expect(map["Button"]).toBe("button");
    expect(map["Card"]).toBe("card");
    expect(map["Select"]).toBe("select");
    expect(map["NumberField"]).toBe("number-field");

    // Compound sub-components
    expect(map["CardHeader"]).toBe("card");
    expect(map["CardTitle"]).toBe("card");
    expect(map["CardContent"]).toBe("card");
    expect(map["CardFooter"]).toBe("card");
    expect(map["SelectTrigger"]).toBe("select");
    expect(map["SelectContent"]).toBe("select");
    expect(map["SelectItem"]).toBe("select");
    expect(map["SelectValue"]).toBe("select");
    expect(map["SelectGroup"]).toBe("select");
  });

  it("does not include HTML components", () => {
    const mockCatalog = {
      components: {
        Heading: { props: {}, description: "Heading" },
        Text: { props: {}, description: "Text" },
        Button: { props: {}, description: "Button" },
      },
      actions: {},
      componentNames() {
        return Object.keys(this.components);
      },
    } as any;

    const map = buildImportMap(mockCatalog);
    expect(map["Heading"]).toBeUndefined();
    expect(map["Text"]).toBeUndefined();
    expect(map["Button"]).toBe("button");
  });
});
