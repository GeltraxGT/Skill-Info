"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useCallback,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import type {
  Spec,
  StateStore,
  StateModel,
  ActionBinding,
  ActionConfirm,
} from "../core/types";
import type {
  ActionHandler,
  ActionExecutionContext,
  ResolvedAction,
} from "../core/actions";
import type { ComputedFunction, PropResolutionContext } from "../core/props";
import { createStateStore } from "../core/state";
import { resolveAction, executeAction, builtInActions } from "../core/actions";
import { getByPath } from "../core/path";
import type { ComponentRegistry } from "./renderer";

// =============================================================================
// State Context
// =============================================================================

interface StateContextValue {
  store: StateStore;
  getSnapshot: () => StateModel;
  subscribe: (listener: () => void) => () => void;
}

const StateContext = createContext<StateContextValue | null>(null);

export function StateProvider({
  store,
  children,
}: {
  store: StateStore;
  children: ReactNode;
}) {
  const value = useMemo<StateContextValue>(
    () => ({
      store,
      getSnapshot: store.getSnapshot,
      subscribe: store.subscribe,
    }),
    [store],
  );
  return (
    <StateContext.Provider value={value}>{children}</StateContext.Provider>
  );
}

export interface ComposeStateValue {
  store: StateStore;
  snapshot: StateModel;
}

export function useComposeState(): ComposeStateValue {
  const ctx = useContext(StateContext);
  if (!ctx)
    throw new Error("useComposeState must be used within ComposeProvider");
  const snapshot = useSyncExternalStore(
    ctx.subscribe,
    ctx.getSnapshot,
    ctx.getSnapshot,
  );
  return useMemo(() => ({ store: ctx.store, snapshot }), [ctx.store, snapshot]);
}

/**
 * Optional version — returns null when used outside a provider.
 * Safe to call unconditionally (no thrown errors).
 */
const EMPTY_STATE: StateModel = {};
const EMPTY_UNSUBSCRIBE = () => {};

export function useComposeStateOptional(): ComposeStateValue | null {
  const ctx = useContext(StateContext);
  const emptySubscribe = useCallback(
    (_cb: () => void) => EMPTY_UNSUBSCRIBE,
    [],
  );
  const emptySnapshot = useCallback(() => EMPTY_STATE, []);
  const snapshot = useSyncExternalStore(
    ctx?.subscribe ?? emptySubscribe,
    ctx?.getSnapshot ?? emptySnapshot,
    ctx?.getSnapshot ?? emptySnapshot,
  );
  if (!ctx) return null;
  return { store: ctx.store, snapshot };
}

/** @deprecated Use `ComposeStateValue` instead. */
export type StreamUIStateValue = ComposeStateValue;

/** @deprecated Use `useComposeState` instead. */
export const useStreamUIState = useComposeState;

/** @deprecated Use `useComposeStateOptional` instead. */
export const useStreamUIStateOptional = useComposeStateOptional;

// =============================================================================
// Action Context
// =============================================================================

interface ActionContextValue {
  handlers: Record<string, ActionHandler>;
  navigate?: (url: string) => void;
  onConfirm?: (confirm: ActionConfirm) => Promise<boolean>;
  executeAction: (
    binding: ActionBinding,
    stateModel: StateModel,
  ) => Promise<void>;
}

const ActionContext = createContext<ActionContextValue | null>(null);

export function ActionProvider({
  handlers,
  navigate,
  onConfirm,
  children,
}: {
  handlers?: Record<string, ActionHandler>;
  navigate?: (url: string) => void;
  onConfirm?: (confirm: ActionConfirm) => Promise<boolean>;
  children: ReactNode;
}) {
  const stateCtx = useContext(StateContext);

  const allHandlers = useMemo(
    () => ({ ...builtInActions, ...handlers }),
    [handlers],
  );

  const exec = useCallback(
    async (binding: ActionBinding, stateModel: StateModel) => {
      const resolved: ResolvedAction = resolveAction(binding, stateModel);

      if (resolved.confirm && onConfirm) {
        const confirmed = await onConfirm(resolved.confirm);
        if (!confirmed) return;
      }

      const ctx: ActionExecutionContext = {
        getState: (path) => {
          return getByPath(stateModel, path);
        },
        setState: (path, value) => {
          stateCtx?.store.set(path, value);
        },
        navigate,
      };

      await executeAction(resolved, allHandlers, ctx);
    },
    [allHandlers, navigate, onConfirm, stateCtx?.store],
  );

  const value = useMemo<ActionContextValue>(
    () => ({
      handlers: allHandlers,
      navigate,
      onConfirm,
      executeAction: exec,
    }),
    [allHandlers, navigate, onConfirm, exec],
  );

  return (
    <ActionContext.Provider value={value}>{children}</ActionContext.Provider>
  );
}

export function useComposeActions(): ActionContextValue {
  const ctx = useContext(ActionContext);
  if (!ctx)
    throw new Error("useComposeActions must be used within ComposeProvider");
  return ctx;
}

/** @deprecated Use `useComposeActions` instead. */
export const useStreamUIActions = useComposeActions;

// =============================================================================
// Repeat Scope Context
// =============================================================================

interface RepeatScopeContextValue {
  repeatItem: unknown;
  repeatIndex: number;
  repeatBasePath: string;
}

const RepeatScopeContext = createContext<RepeatScopeContextValue | null>(null);

export function RepeatScopeProvider({
  item,
  index,
  basePath,
  children,
}: {
  item: unknown;
  index: number;
  basePath: string;
  children?: ReactNode;
}) {
  const value = useMemo<RepeatScopeContextValue>(
    () => ({ repeatItem: item, repeatIndex: index, repeatBasePath: basePath }),
    [item, index, basePath],
  );
  return (
    <RepeatScopeContext.Provider value={value}>
      {children}
    </RepeatScopeContext.Provider>
  );
}

export function useRepeatScope(): RepeatScopeContextValue | null {
  return useContext(RepeatScopeContext);
}

// =============================================================================
// Functions Context
// =============================================================================

const FunctionsContext = createContext<Record<string, ComputedFunction>>({});

export function FunctionsProvider({
  functions,
  children,
}: {
  functions?: Record<string, ComputedFunction>;
  children: ReactNode;
}) {
  const value = useMemo(() => functions ?? {}, [functions]);
  return (
    <FunctionsContext.Provider value={value}>
      {children}
    </FunctionsContext.Provider>
  );
}

export function useComposeFunctions(): Record<string, ComputedFunction> {
  return useContext(FunctionsContext);
}

/** @deprecated Use `useComposeFunctions` instead. */
export const useStreamUIFunctions = useComposeFunctions;

// =============================================================================
// Spec Context (internal)
// =============================================================================

interface SpecContextValue {
  spec: Spec;
  registry: ComponentRegistry;
}

const SpecContext = createContext<SpecContextValue | null>(null);

export function useSpecContext(): SpecContextValue {
  const ctx = useContext(SpecContext);
  if (!ctx)
    throw new Error("useSpecContext must be used within ComposeProvider");
  return ctx;
}

// =============================================================================
// ComposeProvider — Composes all providers
// =============================================================================

export interface ComposeProviderProps {
  spec: Spec;
  registry: ComponentRegistry;
  handlers?: Record<string, ActionHandler>;
  functions?: Record<string, ComputedFunction>;
  navigate?: (url: string) => void;
  onConfirm?: (confirm: ActionConfirm) => Promise<boolean>;
  onStateChange?: (state: StateModel) => void;
  children?: ReactNode;
}

export function ComposeProvider({
  spec,
  registry,
  handlers,
  functions,
  navigate,
  onConfirm,
  onStateChange,
  children,
}: ComposeProviderProps) {
  const storeRef = useRef<StateStore | null>(null);
  if (storeRef.current === null) {
    storeRef.current = createStateStore(spec.state ?? {});
  }
  const store = storeRef.current;

  // Sync spec.state into the existing store when spec changes,
  // without recreating the store (which would lose subscribers mid-stream).
  // Use updateSilent during render to avoid setState-in-render errors,
  // then notify subscribers in a useEffect after the render commits.
  const prevSpecStateRef = useRef(spec.state);
  const needsNotifyRef = useRef(false);
  if (spec.state !== prevSpecStateRef.current) {
    prevSpecStateRef.current = spec.state;
    if (spec.state) {
      needsNotifyRef.current = store.updateSilent(spec.state);
    }
  }

  useEffect(() => {
    if (needsNotifyRef.current) {
      needsNotifyRef.current = false;
      store.notify();
    }
  });

  // Subscribe to state changes in an effect so cleanup happens on unmount
  // and the callback can update when onStateChange changes.
  useEffect(() => {
    if (!onStateChange) return;
    return store.subscribe(() => onStateChange(store.getSnapshot()));
  }, [store, onStateChange]);

  const specCtx = useMemo<SpecContextValue>(
    () => ({ spec, registry }),
    [spec, registry],
  );

  return (
    <SpecContext.Provider value={specCtx}>
      <StateProvider store={store}>
        <ActionProvider
          handlers={handlers}
          navigate={navigate}
          onConfirm={onConfirm}
        >
          <FunctionsProvider functions={functions}>
            {children}
          </FunctionsProvider>
        </ActionProvider>
      </StateProvider>
    </SpecContext.Provider>
  );
}

/** @deprecated Use `ComposeProviderProps` instead. */
export type StreamUIProviderProps = ComposeProviderProps;

/** @deprecated Use `ComposeProvider` instead. */
export const StreamUIProvider = ComposeProvider;
