import { describe, it, expectTypeOf } from "vitest";
import type { ReactNode } from "react";
import type {
  // Core types
  UIElement,
  ActionBinding,
  ActionConfirm,
  Spec,
  StateModel,
  StateStore,
  JsonPatch,
  // Expression types
  Expression,
  DynamicValue,
  DynamicString,
  StateExpression,
  BindStateExpression,
  // Visibility
  VisibilityCondition,
  // Validation
  ValidationConfig,
  ValidationCheck,
} from "../../src/core/types";
import type {
  // React types
  StreamUIProps,
  StreamUIChatProps,
  ComponentRenderProps,
  ComponentRenderer,
  ComponentRegistry,
  RendererProps,
  EventHandle,
  UseUIStreamOptions,
  UseUIStreamReturn,
  UseChatStreamOptions,
  UseChatStreamReturn,
  StreamUIProviderProps,
} from "../../src/react";
import type {
  // Server types
  StreamUIHandlerConfig,
  AIProvider,
} from "../../src/server";
import { createStreamUIHandler } from "../../src/server";

// =============================================================================
// 1. UIElement.on accepts a single ActionBinding
// =============================================================================

describe("API surface type regression tests", () => {
  it("UIElement.on accepts a single ActionBinding per event", () => {
    const element: UIElement = {
      type: "Button",
      props: { label: "Click me" },
      on: {
        click: { action: "submit", params: { id: 1 } },
      },
    };
    expectTypeOf(element.on).toEqualTypeOf<
      Record<string, ActionBinding | ActionBinding[]> | undefined
    >();
  });

  // ===========================================================================
  // 2. UIElement.on accepts an array of ActionBindings
  // ===========================================================================

  it("UIElement.on accepts an array of ActionBindings per event", () => {
    const element: UIElement = {
      type: "Button",
      props: {},
      on: {
        click: [
          { action: "validate" },
          { action: "submit", params: { id: 1 } },
        ],
      },
    };
    expectTypeOf(element.on!["click"]).toEqualTypeOf<
      ActionBinding | ActionBinding[]
    >();
  });

  // ===========================================================================
  // 3. ActionConfirm accepts variant
  // ===========================================================================

  it("ActionConfirm accepts variant field", () => {
    const confirm: ActionConfirm = {
      title: "Delete?",
      message: "This cannot be undone.",
      confirmLabel: "Delete",
      cancelLabel: "Cancel",
      variant: "destructive",
    };
    expectTypeOf(confirm.variant).toEqualTypeOf<
      "default" | "destructive" | undefined
    >();
  });

  // ===========================================================================
  // 4. ActionConfirm works without variant (backward compat)
  // ===========================================================================

  it("ActionConfirm works without variant", () => {
    const confirm: ActionConfirm = {
      title: "Confirm action",
    };
    expectTypeOf(confirm).toMatchTypeOf<ActionConfirm>();
    expectTypeOf(confirm.message).toEqualTypeOf<string | undefined>();
  });

  // ===========================================================================
  // 5. StreamUIProps accepts spec
  // ===========================================================================

  it("StreamUIProps accepts spec prop", () => {
    expectTypeOf<StreamUIProps>().toHaveProperty("spec");
    expectTypeOf<StreamUIProps["spec"]>().toEqualTypeOf<
      Spec | null | undefined
    >();
  });

  // ===========================================================================
  // 6. StreamUIProps accepts endpoint
  // ===========================================================================

  it("StreamUIProps accepts endpoint prop", () => {
    expectTypeOf<StreamUIProps>().toHaveProperty("endpoint");
    expectTypeOf<StreamUIProps["endpoint"]>().toEqualTypeOf<
      string | undefined
    >();
  });

  // ===========================================================================
  // 7. StreamUIProps accepts all optional callbacks
  // ===========================================================================

  it("StreamUIProps accepts all optional callback props", () => {
    expectTypeOf<StreamUIProps>().toHaveProperty("onNavigate");
    expectTypeOf<StreamUIProps>().toHaveProperty("onStateChange");
    expectTypeOf<StreamUIProps>().toHaveProperty("onComplete");
    expectTypeOf<StreamUIProps>().toHaveProperty("onError");
    expectTypeOf<StreamUIProps>().toHaveProperty("renderConfirm");

    // Verify callback signatures
    expectTypeOf<StreamUIProps["onNavigate"]>().toEqualTypeOf<
      ((url: string) => void) | undefined
    >();
    expectTypeOf<StreamUIProps["onStateChange"]>().toEqualTypeOf<
      ((state: StateModel) => void) | undefined
    >();
    expectTypeOf<StreamUIProps["onComplete"]>().toEqualTypeOf<
      ((spec: Spec) => void) | undefined
    >();
    expectTypeOf<StreamUIProps["onError"]>().toEqualTypeOf<
      ((error: Error) => void) | undefined
    >();
  });

  // ===========================================================================
  // 8. StreamUIChatProps requires endpoint
  // ===========================================================================

  it("StreamUIChatProps requires endpoint", () => {
    expectTypeOf<StreamUIChatProps>().toHaveProperty("endpoint");
    // endpoint is required (not optional), so it should be string, not string | undefined
    expectTypeOf<StreamUIChatProps["endpoint"]>().toEqualTypeOf<string>();
  });

  // ===========================================================================
  // 9. createStreamUIHandler returns (Request) => Promise<Response>
  // ===========================================================================

  it("createStreamUIHandler returns (Request) => Promise<Response>", () => {
    expectTypeOf(createStreamUIHandler).returns.toEqualTypeOf<
      (req: Request) => Promise<Response>
    >();
  });

  // ===========================================================================
  // 10. createStreamUIHandler accepts anthropic provider
  // ===========================================================================

  it("createStreamUIHandler accepts anthropic provider config", () => {
    const config: StreamUIHandlerConfig = {
      provider: "anthropic",
      model: "claude-sonnet-4-20250514",
      apiKey: "sk-test",
    };
    expectTypeOf(config.provider).toEqualTypeOf<"anthropic" | "openai">();
    expectTypeOf(config).toMatchTypeOf<StreamUIHandlerConfig>();
  });

  // ===========================================================================
  // 11. StreamUIHandlerConfig accepts all optional fields
  // ===========================================================================

  it("StreamUIHandlerConfig accepts all optional fields", () => {
    expectTypeOf<StreamUIHandlerConfig>().toHaveProperty("provider");
    expectTypeOf<StreamUIHandlerConfig>().toHaveProperty("apiKey");
    expectTypeOf<StreamUIHandlerConfig>().toHaveProperty("model");
    expectTypeOf<StreamUIHandlerConfig>().toHaveProperty("maxTokens");
    expectTypeOf<StreamUIHandlerConfig>().toHaveProperty("rules");
    expectTypeOf<StreamUIHandlerConfig>().toHaveProperty("systemPrompt");
    expectTypeOf<StreamUIHandlerConfig>().toHaveProperty("mode");
    expectTypeOf<StreamUIHandlerConfig>().toHaveProperty("onRequest");
    expectTypeOf<StreamUIHandlerConfig>().toHaveProperty("onResponse");
    expectTypeOf<StreamUIHandlerConfig>().toHaveProperty("maxPromptLength");

    // Verify optional field types
    expectTypeOf<StreamUIHandlerConfig["apiKey"]>().toEqualTypeOf<
      string | undefined
    >();
    expectTypeOf<StreamUIHandlerConfig["rules"]>().toEqualTypeOf<
      string[] | undefined
    >();
    expectTypeOf<StreamUIHandlerConfig["mode"]>().toEqualTypeOf<
      "generate" | "chat" | undefined
    >();
  });

  // ===========================================================================
  // 12. ComponentRenderProps has expected shape
  // ===========================================================================

  it("ComponentRenderProps has expected shape (props, emit, on, bindings, loading, children)", () => {
    expectTypeOf<ComponentRenderProps>().toHaveProperty("props");
    expectTypeOf<ComponentRenderProps>().toHaveProperty("emit");
    expectTypeOf<ComponentRenderProps>().toHaveProperty("on");
    expectTypeOf<ComponentRenderProps>().toHaveProperty("bindings");
    expectTypeOf<ComponentRenderProps>().toHaveProperty("loading");
    expectTypeOf<ComponentRenderProps>().toHaveProperty("children");

    // Verify prop types
    expectTypeOf<ComponentRenderProps["props"]>().toEqualTypeOf<
      Record<string, unknown>
    >();
    expectTypeOf<ComponentRenderProps["emit"]>().toEqualTypeOf<
      (event: string, nativeEvent?: Event) => void
    >();
    expectTypeOf<ComponentRenderProps["on"]>().toEqualTypeOf<
      (event: string) => EventHandle
    >();
    expectTypeOf<ComponentRenderProps["bindings"]>().toEqualTypeOf<
      Record<string, string> | undefined
    >();
    expectTypeOf<ComponentRenderProps["loading"]>().toEqualTypeOf<
      boolean | undefined
    >();
    expectTypeOf<ComponentRenderProps["children"]>().toEqualTypeOf<
      ReactNode | undefined
    >();
  });

  // ===========================================================================
  // 13. RendererProps has expected shape
  // ===========================================================================

  it("RendererProps has expected shape (spec, registry, handlers, loading)", () => {
    expectTypeOf<RendererProps>().toHaveProperty("spec");
    expectTypeOf<RendererProps>().toHaveProperty("registry");
    expectTypeOf<RendererProps>().toHaveProperty("handlers");
    expectTypeOf<RendererProps>().toHaveProperty("loading");

    // Verify types
    expectTypeOf<RendererProps["spec"]>().toEqualTypeOf<Spec | null>();
    expectTypeOf<
      RendererProps["registry"]
    >().toEqualTypeOf<ComponentRegistry>();
    expectTypeOf<RendererProps["loading"]>().toEqualTypeOf<
      boolean | undefined
    >();
  });

  // ===========================================================================
  // 14. AIProvider.stream has correct signature
  // ===========================================================================

  it("AIProvider.stream returns Promise<ReadableStream<string>>", () => {
    expectTypeOf<AIProvider["stream"]>().returns.toEqualTypeOf<
      Promise<ReadableStream<string>>
    >();
  });

  // ===========================================================================
  // 15. Spec structure is correct
  // ===========================================================================

  it("Spec has root, elements, and optional state", () => {
    expectTypeOf<Spec["root"]>().toEqualTypeOf<string>();
    expectTypeOf<Spec["elements"]>().toEqualTypeOf<Record<string, UIElement>>();
    expectTypeOf<Spec["state"]>().toEqualTypeOf<
      Record<string, unknown> | undefined
    >();
  });

  // ===========================================================================
  // 16. StateStore interface shape
  // ===========================================================================

  it("StateStore has get, set, update, getSnapshot, subscribe", () => {
    expectTypeOf<StateStore["get"]>().toBeFunction();
    expectTypeOf<StateStore["set"]>().toBeFunction();
    expectTypeOf<StateStore["update"]>().toBeFunction();
    expectTypeOf<
      StateStore["getSnapshot"]
    >().returns.toEqualTypeOf<StateModel>();
    // subscribe returns an unsubscribe function
    expectTypeOf<StateStore["subscribe"]>().returns.toEqualTypeOf<() => void>();
  });

  // ===========================================================================
  // 17. JsonPatch op union is complete
  // ===========================================================================

  it("JsonPatch.op covers all RFC 6902 operations", () => {
    expectTypeOf<JsonPatch["op"]>().toEqualTypeOf<
      "add" | "replace" | "remove" | "move" | "copy" | "test"
    >();
  });

  // ===========================================================================
  // 18. Expression union includes all expression types
  // ===========================================================================

  it("Expression is a union of all expression types", () => {
    // StateExpression is assignable to Expression
    expectTypeOf<StateExpression>().toMatchTypeOf<Expression>();
    // BindStateExpression is assignable to Expression
    expectTypeOf<BindStateExpression>().toMatchTypeOf<Expression>();
  });

  // ===========================================================================
  // 19. DynamicValue generic accepts literal or Expression
  // ===========================================================================

  it("DynamicValue<string> accepts string or Expression", () => {
    expectTypeOf<string>().toMatchTypeOf<DynamicString>();
    expectTypeOf<StateExpression>().toMatchTypeOf<DynamicString>();
  });

  // ===========================================================================
  // 20. ValidationConfig shape
  // ===========================================================================

  it("ValidationConfig has checks array and optional validateOn", () => {
    expectTypeOf<ValidationConfig["checks"]>().toEqualTypeOf<
      ValidationCheck[]
    >();
    expectTypeOf<ValidationConfig["validateOn"]>().toEqualTypeOf<
      "change" | "blur" | "submit" | undefined
    >();
  });
});
