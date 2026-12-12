"use client";

import React, { memo, useEffect, useRef, type ReactNode } from "react";

import type {
  Spec,
  UIElement,
  ActionBinding,
  StateModel,
  ActionConfirm,
} from "../core/types";
import type { ActionHandler } from "../core/actions";
import type { ComputedFunction, PropResolutionContext } from "../core/props";
import {
  resolveElementProps,
  resolveBindings,
  resolveActionParam,
} from "../core/props";
import { evaluateVisibility } from "../core/visibility";
import { resolveAction, executeAction } from "../core/actions";
import { getByPath } from "../core/path";

import {
  useComposeState,
  useComposeActions,
  useRepeatScope,
  useComposeFunctions,
  useSpecContext,
  RepeatScopeProvider,
  ComposeProvider,
} from "./providers";
import { ElementErrorBoundary } from "./error-boundary";

// =============================================================================
// Types
// =============================================================================

/** Metadata about an event binding. */
export interface EventHandle {
  bound: boolean;
}

/** Props passed to each component renderer function. */
export interface ComponentRenderProps<P = Record<string, unknown>> {
  props: P;
  children?: ReactNode;
  emit: (
    event: string,
    nativeEvent?: Event,
    payload?: Record<string, unknown>,
  ) => void;
  on: (event: string) => EventHandle;
  bindings?: Record<string, string>;
  loading?: boolean;
}

/** A function that renders a component given its resolved props. */
export type ComponentRenderer<P = Record<string, unknown>> = (
  props: ComponentRenderProps<P>,
) => ReactNode;

/** Registry mapping element type names to renderer functions. */
export type ComponentRegistry = Record<string, ComponentRenderer<any>>;

/** Props for the top-level Renderer component. */
export interface RendererProps {
  spec: Spec | null;
  registry: ComponentRegistry;
  handlers?: Record<string, ActionHandler>;
  functions?: Record<string, ComputedFunction>;
  navigate?: (url: string) => void;
  onConfirm?: (confirm: ActionConfirm) => Promise<boolean>;
  onStateChange?: (state: StateModel) => void;
  loading?: boolean;
}

// =============================================================================
// RepeatChildren
// =============================================================================

function RepeatChildren({
  element,
  loading,
}: {
  element: UIElement;
  loading?: boolean;
}): ReactNode {
  const { store, snapshot } = useComposeState();
  const repeat = element.repeat!;

  const items = getByPath(snapshot, repeat.source);
  if (!Array.isArray(items)) return null;

  const rendered: ReactNode[] = [];

  for (let index = 0; index < items.length; index++) {
    const item = items[index];
    const itemKey = repeat.itemKey
      ? String((item as Record<string, unknown>)?.[repeat.itemKey] ?? index)
      : String(index);
    const basePath = `${repeat.source}/${index}`;

    const childElements = element.children?.map((childKey) =>
      React.createElement(ElementRenderer, {
        elementKey: childKey,
        loading,
        key: childKey,
      }),
    );

    rendered.push(
      React.createElement(
        RepeatScopeProvider,
        { item, index, basePath, key: itemKey },
        childElements,
      ),
    );
  }

  return React.createElement(React.Fragment, null, ...rendered);
}

// =============================================================================
// ElementRenderer
// =============================================================================

interface ElementRendererProps {
  elementKey: string;
  loading?: boolean;
}

export const ElementRenderer = memo(function ElementRendererInner({
  elementKey,
  loading,
}: ElementRendererProps): ReactNode {
  const { spec, registry } = useSpecContext();
  const { store, snapshot } = useComposeState();
  const actions = useComposeActions();
  const repeatScope = useRepeatScope();
  const functions = useComposeFunctions();

  // Get element from spec
  const element = spec.elements[elementKey];
  if (!element) return null;

  // Look up component renderer
  const ComponentFn = registry[element.type];
  if (!ComponentFn) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `[stream-ui] No component registered for type "${element.type}"`,
      );
    }
    return null;
  }

  // Build prop resolution context
  const ctx: PropResolutionContext = {
    stateModel: snapshot,
    repeatItem: repeatScope?.repeatItem,
    repeatIndex: repeatScope?.repeatIndex,
    repeatBasePath: repeatScope?.repeatBasePath,
    functions,
  };

  // Check visibility
  if (element.visible !== undefined) {
    const visible = evaluateVisibility(element.visible, {
      stateModel: snapshot,
      repeatItem: repeatScope?.repeatItem,
      repeatIndex: repeatScope?.repeatIndex,
    });
    if (!visible) return null;
  }

  // Resolve bindings and props
  const bindings = resolveBindings(element.props, ctx);
  const resolvedProps = resolveElementProps(element.props, ctx);

  // emit() — fire an event's action binding(s)
  const emit = (
    eventName: string,
    nativeEvent?: Event,
    payload?: Record<string, unknown>,
  ): void => {
    const rawBinding = element.on?.[eventName];
    if (!rawBinding) return;

    // Normalize to array to support both single and multiple bindings
    const bindings = Array.isArray(rawBinding) ? rawBinding : [rawBinding];

    // Check if ANY binding has preventDefault
    const shouldPrevent = bindings.some((b) => b.preventDefault);
    if (shouldPrevent && nativeEvent) {
      nativeEvent.preventDefault();
    }

    // Build action execution context with store access
    const execCtx = {
      getState: (path: string) => store.get(path),
      setState: (path: string, value: unknown) => store.set(path, value),
      navigate: actions.navigate,
    };

    const allHandlers = actions.handlers;

    for (const binding of bindings) {
      // Resolve action params with repeat-scope awareness.
      // resolveAction (core) only handles $state and string interpolation,
      // so we pre-resolve $item/$index expressions in params before passing
      // to resolveAction for final $state / template resolution.
      const preResolvedBinding = { ...binding };
      if (preResolvedBinding.params) {
        const resolvedParams: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(preResolvedBinding.params)) {
          resolvedParams[key] = resolveActionParam(value, ctx);
        }
        preResolvedBinding.params = resolvedParams;
      }

      const resolved = resolveAction(preResolvedBinding, snapshot);

      // Merge runtime payload from wrapper (e.g. { value: item.value } from Menu)
      if (payload) {
        resolved.params = { ...resolved.params, ...payload };
      }

      // Handle confirmation
      if (resolved.confirm && actions.onConfirm) {
        actions.onConfirm(resolved.confirm).then((confirmed) => {
          if (confirmed) {
            executeAction(resolved, allHandlers, execCtx).catch((err) => {
              if (process.env.NODE_ENV !== "production") {
                console.error(
                  `[stream-ui] Action error for "${eventName}":`,
                  err,
                );
              }
            });
          }
        });
      } else {
        executeAction(resolved, allHandlers, execCtx).catch((err) => {
          if (process.env.NODE_ENV !== "production") {
            console.error(`[stream-ui] Action error for "${eventName}":`, err);
          }
        });
      }
    }
  };

  // on() — check if an event has a binding
  const on = (eventName: string): EventHandle => ({
    bound: element.on?.[eventName] !== undefined,
  });

  // Render children
  let childrenNode: ReactNode = null;

  if (element.repeat) {
    childrenNode = React.createElement(RepeatChildren, {
      element,
      loading,
    });
  } else if (element.children && element.children.length > 0) {
    childrenNode = React.createElement(
      React.Fragment,
      null,
      ...element.children.map((childKey) =>
        React.createElement(ElementRenderer, {
          key: childKey,
          elementKey: childKey,
          loading,
        }),
      ),
    );
  }

  return React.createElement(
    ElementErrorBoundary,
    { elementType: element.type, elementKey },
    element.watch
      ? React.createElement(WatchEffects, { watch: element.watch })
      : null,
    React.createElement(ComponentFn, {
      props: resolvedProps,
      children: childrenNode,
      emit,
      on,
      bindings,
      loading,
    }),
  );
});

// =============================================================================
// WatchEffects — separated to avoid hooks in conditional code
// =============================================================================

function WatchEffects({
  watch,
}: {
  watch: Record<string, ActionBinding | ActionBinding[]>;
}): ReactNode {
  const { store } = useComposeState();
  const actions = useComposeActions();
  const prevValuesRef = useRef<Record<string, unknown>>({});

  useEffect(() => {
    if (!watch || Object.keys(watch).length === 0) return;

    const watchPaths = Object.keys(watch);

    // Initialize previous values (skip firing on mount)
    const prev: Record<string, unknown> = {};
    for (const path of watchPaths) {
      prev[path] = store.get(path);
    }
    prevValuesRef.current = prev;

    let isExecuting = false;
    const unsubscribe = store.subscribe(() => {
      if (isExecuting) return; // prevent re-entrancy from watch actions that set watched paths
      isExecuting = true;
      try {
        for (const path of watchPaths) {
          const current = store.get(path);
          if (current !== prevValuesRef.current[path]) {
            prevValuesRef.current[path] = current;

            // Normalize bindings to array
            const raw = watch[path];
            if (!raw) continue;
            const bindings: ActionBinding[] = Array.isArray(raw) ? raw : [raw];

            const execCtx = {
              getState: (p: string) => store.get(p),
              setState: (p: string, v: unknown) => store.set(p, v),
              navigate: actions.navigate,
            };

            for (const binding of bindings) {
              const resolved = resolveAction(binding, store.getSnapshot());
              executeAction(resolved, actions.handlers, execCtx).catch(
                (err) => {
                  if (process.env.NODE_ENV !== "production") {
                    console.error(
                      `[stream-ui] Watch action error for "${path}":`,
                      err,
                    );
                  }
                },
              );
            }
          }
        }
      } finally {
        isExecuting = false;
      }
    });

    return unsubscribe;
  }, [watch, store, actions]);
  // store and actions are stable refs — effect only re-runs when watch config changes

  return null;
}

// =============================================================================
// Top-level Renderer
// =============================================================================

export function Renderer({
  spec,
  registry,
  handlers,
  functions,
  navigate,
  onConfirm,
  onStateChange,
  loading,
}: RendererProps) {
  if (!spec?.root) return null;

  return React.createElement(
    ComposeProvider,
    { spec, registry, handlers, functions, navigate, onConfirm, onStateChange },
    React.createElement(ElementRenderer, { elementKey: spec.root, loading }),
  );
}
