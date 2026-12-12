"use client";

// Providers & contexts
export {
  StateProvider,
  ActionProvider,
  RepeatScopeProvider,
  FunctionsProvider,
  ComposeProvider,
  useComposeState,
  useComposeStateOptional,
  useComposeActions,
  useRepeatScope,
  useComposeFunctions,
  useSpecContext,
  // Deprecated aliases
  StreamUIProvider,
  useStreamUIState,
  useStreamUIStateOptional,
  useStreamUIActions,
  useStreamUIFunctions,
} from "./providers";
export type {
  ComposeProviderProps,
  ComposeStateValue,
  StreamUIProviderProps,
  StreamUIStateValue,
} from "./providers";

// Error boundary
export { ElementErrorBoundary } from "./error-boundary";

// Renderer
export { ElementRenderer, Renderer } from "./renderer";
export type {
  EventHandle,
  ComponentRenderProps,
  ComponentRenderer,
  ComponentRegistry,
  RendererProps,
} from "./renderer";

// DevTools
export {
  ComposeDevTools,
  useDevToolsActionLog,
  StreamUIDevTools,
} from "./devtools";
export type {
  ComposeDevToolsProps,
  ActionLogEntry,
  StreamUIDevToolsProps,
} from "./devtools";

// Hooks
export {
  useUIStream,
  useBoundProp,
  useStateBinding,
  useFieldValidation,
  useChatStream,
  useAICompose,
  // Deprecated alias
  useAIStreamUI,
} from "./hooks";
export type {
  UseUIStreamOptions,
  UseUIStreamReturn,
  UseFieldValidationOptions,
  UseFieldValidationReturn,
  ChatMessage,
  UseChatStreamOptions,
  UseChatStreamReturn,
  UseAIComposeOptions,
  UseAIComposeReturn,
  // Deprecated aliases
  UseAIStreamUIOptions,
  UseAIStreamUIReturn,
} from "./hooks";

// Compose — All-in-one component
export { Compose, ComposeChat, StreamUI, StreamUIChat } from "./compose";
export type {
  ComposeProps,
  ComposeChatProps,
  StreamUIProps,
  StreamUIChatProps,
} from "./compose";
