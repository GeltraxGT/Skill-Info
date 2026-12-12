"use client";

import * as React from "react";
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import { ChevronRightIcon } from "lucide-react";

import { cn } from "../lib/utils";

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface TreeViewContextValue {
  expandedKeys: Set<string>;
  toggle: (key: string) => void;
  expand: (key: string) => void;
  collapse: (key: string) => void;
  registerItem: (
    id: string,
    element: HTMLElement,
    parentId: string | null,
  ) => void;
  unregisterItem: (id: string) => void;
  focusItem: (id: string) => void;
  getParentId: (id: string) => string | null;
  getFirstChildId: (id: string) => string | null;
  getVisibleItems: () => string[];
}

const TreeViewContext = React.createContext<TreeViewContextValue | null>(null);

function useTreeView() {
  const ctx = React.useContext(TreeViewContext);
  if (!ctx)
    throw new Error("TreeView components must be used within a <TreeView>");
  return ctx;
}

const DepthContext = React.createContext(0);

// ---------------------------------------------------------------------------
// useControllableState
// ---------------------------------------------------------------------------

function useControllableSet(
  controlledValue: Set<string> | undefined,
  onChange: ((keys: Set<string>) => void) | undefined,
  defaultValue: Set<string>,
): [Set<string>, (updater: (prev: Set<string>) => Set<string>) => void] {
  const [internal, setInternal] = React.useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internal;

  const setValue = React.useCallback(
    (updater: (prev: Set<string>) => Set<string>) => {
      if (isControlled) {
        onChange?.(updater(value));
      } else {
        setInternal((prev) => {
          const next = updater(prev);
          onChange?.(next);
          return next;
        });
      }
    },
    [isControlled, onChange, value],
  );

  return [value, setValue];
}

// ---------------------------------------------------------------------------
// TreeView
// ---------------------------------------------------------------------------

interface TreeViewProps extends React.ComponentProps<"div"> {
  /** Controlled expanded keys */
  expandedKeys?: Set<string>;
  /** Callback when expanded keys change */
  onExpandedKeysChange?: (keys: Set<string>) => void;
  /** Default expanded keys */
  defaultExpandedKeys?: Set<string>;
  /** Expand all by default */
  defaultExpandAll?: boolean;
}

function TreeView({
  className,
  expandedKeys: controlledExpandedKeys,
  onExpandedKeysChange,
  defaultExpandedKeys,
  defaultExpandAll = false,
  children,
  ...props
}: TreeViewProps) {
  // Item registry: id -> { element, parentId }
  const itemsRef = React.useRef<
    Map<string, { element: HTMLElement; parentId: string | null }>
  >(new Map());

  // Collect all keys on first render when defaultExpandAll is true
  const [allKeysCollected, setAllKeysCollected] = React.useState(false);
  const pendingKeysRef = React.useRef<Set<string>>(new Set());

  const resolvedDefault = React.useMemo(
    () => defaultExpandedKeys ?? new Set<string>(),
    [],
  );

  const [expandedKeys, setExpandedKeys] = useControllableSet(
    controlledExpandedKeys,
    onExpandedKeysChange,
    resolvedDefault,
  );

  // After first render with defaultExpandAll, expand everything that registered
  React.useEffect(() => {
    if (defaultExpandAll && !allKeysCollected) {
      setAllKeysCollected(true);
      if (pendingKeysRef.current.size > 0) {
        setExpandedKeys((prev) => {
          const next = new Set(prev);
          pendingKeysRef.current.forEach((k) => next.add(k));
          return next;
        });
      }
    }
  }, [defaultExpandAll, allKeysCollected, setExpandedKeys]);

  const toggle = React.useCallback(
    (key: string) => {
      setExpandedKeys((prev) => {
        const next = new Set(prev);
        if (next.has(key)) {
          next.delete(key);
        } else {
          next.add(key);
        }
        return next;
      });
    },
    [setExpandedKeys],
  );

  const expand = React.useCallback(
    (key: string) => {
      setExpandedKeys((prev) => {
        if (prev.has(key)) return prev;
        const next = new Set(prev);
        next.add(key);
        return next;
      });
    },
    [setExpandedKeys],
  );

  const collapse = React.useCallback(
    (key: string) => {
      setExpandedKeys((prev) => {
        if (!prev.has(key)) return prev;
        const next = new Set(prev);
        next.delete(key);
        return next;
      });
    },
    [setExpandedKeys],
  );

  const registerItem = React.useCallback(
    (id: string, element: HTMLElement, parentId: string | null) => {
      itemsRef.current.set(id, { element, parentId });
      if (defaultExpandAll && !allKeysCollected) {
        pendingKeysRef.current.add(id);
      }
    },
    [defaultExpandAll, allKeysCollected],
  );

  const unregisterItem = React.useCallback((id: string) => {
    itemsRef.current.delete(id);
  }, []);

  const focusItem = React.useCallback((id: string) => {
    const entry = itemsRef.current.get(id);
    if (entry) {
      entry.element.focus();
    }
  }, []);

  const getParentId = React.useCallback((id: string) => {
    const entry = itemsRef.current.get(id);
    return entry?.parentId ?? null;
  }, []);

  const getFirstChildId = React.useCallback(
    (id: string) => {
      // Find the first registered item whose parentId matches this id
      // and which is visible (its parent is expanded)
      if (!expandedKeys.has(id)) return null;
      for (const [childId, entry] of itemsRef.current) {
        if (entry.parentId === id) return childId;
      }
      return null;
    },
    [expandedKeys],
  );

  const getVisibleItems = React.useCallback(() => {
    // Walk the DOM tree to get items in visual order
    const rootEl = rootRef.current;
    if (!rootEl) return [];
    const allEls = rootEl.querySelectorAll<HTMLElement>(
      "[data-slot='tree-view-item'], [data-slot='tree-view-leaf']",
    );
    const visible: string[] = [];
    allEls.forEach((el) => {
      const id = el.dataset.treeId;
      if (id && el.offsetParent !== null) {
        visible.push(id);
      }
    });
    return visible;
  }, []);

  const rootRef = React.useRef<HTMLDivElement>(null);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement;
      const treeId = target.dataset.treeId;
      if (!treeId) return;

      const visible = getVisibleItems();
      const currentIndex = visible.indexOf(treeId);
      if (currentIndex === -1) return;

      switch (e.key) {
        case "ArrowDown": {
          e.preventDefault();
          const nextId = visible[currentIndex + 1];
          if (nextId) focusItem(nextId);
          break;
        }
        case "ArrowUp": {
          e.preventDefault();
          const prevId = visible[currentIndex - 1];
          if (prevId) focusItem(prevId);
          break;
        }
        case "ArrowRight": {
          e.preventDefault();
          const slot = target.dataset.slot;
          if (slot === "tree-view-item") {
            if (!expandedKeys.has(treeId)) {
              expand(treeId);
            } else {
              const firstChild = getFirstChildId(treeId);
              if (firstChild) focusItem(firstChild);
            }
          }
          break;
        }
        case "ArrowLeft": {
          e.preventDefault();
          const slot = target.dataset.slot;
          if (slot === "tree-view-item" && expandedKeys.has(treeId)) {
            collapse(treeId);
          } else {
            const parentId = getParentId(treeId);
            if (parentId) focusItem(parentId);
          }
          break;
        }
        case "Home": {
          e.preventDefault();
          const firstId = visible[0];
          if (firstId) focusItem(firstId);
          break;
        }
        case "End": {
          e.preventDefault();
          const lastId = visible[visible.length - 1];
          if (lastId) focusItem(lastId);
          break;
        }
        case "Enter":
        case " ": {
          e.preventDefault();
          const slot = target.dataset.slot;
          if (slot === "tree-view-item") {
            toggle(treeId);
          }
          break;
        }
      }
    },
    [
      expandedKeys,
      expand,
      collapse,
      toggle,
      focusItem,
      getFirstChildId,
      getParentId,
      getVisibleItems,
    ],
  );

  const ctxValue = React.useMemo<TreeViewContextValue>(
    () => ({
      expandedKeys,
      toggle,
      expand,
      collapse,
      registerItem,
      unregisterItem,
      focusItem,
      getParentId,
      getFirstChildId,
      getVisibleItems,
    }),
    [
      expandedKeys,
      toggle,
      expand,
      collapse,
      registerItem,
      unregisterItem,
      focusItem,
      getParentId,
      getFirstChildId,
      getVisibleItems,
    ],
  );

  return (
    <TreeViewContext.Provider value={ctxValue}>
      <div
        ref={rootRef}
        data-slot="tree-view"
        role="tree"
        onKeyDown={handleKeyDown}
        className={cn("flex flex-col", className)}
        {...props}
      >
        <DepthContext.Provider value={0}>{children}</DepthContext.Provider>
      </div>
    </TreeViewContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Item parent context (for registering children with correct parentId)
// ---------------------------------------------------------------------------

const ItemParentContext = React.createContext<string | null>(null);

// ---------------------------------------------------------------------------
// Depth-based padding
// ---------------------------------------------------------------------------

const depthPadding: Record<number, string> = {
  0: "pl-0",
  1: "pl-4",
  2: "pl-8",
  3: "pl-12",
  4: "pl-16",
  5: "pl-20",
  6: "pl-24",
};

function getDepthClass(depth: number) {
  return depthPadding[depth] ?? `pl-[${depth * 16}px]`;
}

// ---------------------------------------------------------------------------
// TreeViewItem
// ---------------------------------------------------------------------------

interface TreeViewItemProps extends React.ComponentProps<"div"> {
  /** Unique key for this item */
  itemKey: string;
  /** Label content for the item */
  label: React.ReactNode;
  /** Depth level (auto-managed but can override) */
  depth?: number;
}

function TreeViewItem({
  className,
  itemKey,
  label,
  depth: depthProp,
  children,
  ...props
}: TreeViewItemProps) {
  const { expandedKeys, toggle, registerItem, unregisterItem } = useTreeView();
  const autoDepth = React.useContext(DepthContext);
  const parentId = React.useContext(ItemParentContext);
  const depth = depthProp ?? autoDepth;
  const isExpanded = expandedKeys.has(itemKey);
  const rowRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = rowRef.current;
    if (el) {
      registerItem(itemKey, el, parentId);
    }
    return () => unregisterItem(itemKey);
  }, [itemKey, parentId, registerItem, unregisterItem]);

  return (
    <CollapsiblePrimitive.Root
      open={isExpanded}
      onOpenChange={() => toggle(itemKey)}
    >
      <div
        ref={rowRef}
        data-slot="tree-view-item"
        data-tree-id={itemKey}
        role="treeitem"
        aria-expanded={isExpanded}
        tabIndex={-1}
        onClick={() => toggle(itemKey)}
        className={cn(
          // Layout
          "flex cursor-pointer select-none items-center gap-1 rounded-md py-1 text-sm outline-none",
          getDepthClass(depth),
          // Transitions
          "transition-[color,background-color,box-shadow] duration-150 ease-smooth",
          "motion-reduce:transition-none",
          // Hover & focus
          "hover-only:hover:bg-surface-secondary",
          "focus-visible:focus-ring",
          className,
        )}
        {...props}
      >
        <ChevronRightIcon
          data-slot="tree-view-item-icon"
          className={cn(
            "pointer-events-none size-4 shrink-0 text-muted-foreground",
            "transition-transform duration-150 ease-smooth",
            "motion-reduce:transition-none",
            isExpanded && "rotate-90",
          )}
        />
        <span data-slot="tree-view-item-label" className="truncate">
          {label}
        </span>
      </div>
      <ItemParentContext.Provider value={itemKey}>
        <DepthContext.Provider value={depth + 1}>
          {children}
        </DepthContext.Provider>
      </ItemParentContext.Provider>
    </CollapsiblePrimitive.Root>
  );
}

// ---------------------------------------------------------------------------
// TreeViewLeaf
// ---------------------------------------------------------------------------

interface TreeViewLeafProps extends React.ComponentProps<"div"> {
  /** Depth level */
  depth?: number;
}

function TreeViewLeaf({
  className,
  depth: depthProp,
  children,
  ...props
}: TreeViewLeafProps) {
  const { registerItem, unregisterItem } = useTreeView();
  const autoDepth = React.useContext(DepthContext);
  const parentId = React.useContext(ItemParentContext);
  const depth = depthProp ?? autoDepth;
  const leafRef = React.useRef<HTMLDivElement>(null);
  const idRef = React.useRef(React.useId());

  React.useEffect(() => {
    const el = leafRef.current;
    const id = idRef.current;
    if (el) {
      registerItem(id, el, parentId);
    }
    return () => unregisterItem(id);
  }, [parentId, registerItem, unregisterItem]);

  return (
    <div
      ref={leafRef}
      data-slot="tree-view-leaf"
      data-tree-id={idRef.current}
      role="treeitem"
      tabIndex={-1}
      className={cn(
        // Layout — extra pl-5 accounts for the missing chevron
        "flex select-none items-center gap-1 rounded-md py-1 pl-5 text-sm outline-none",
        getDepthClass(depth),
        // Transitions
        "transition-[color,background-color,box-shadow] duration-150 ease-smooth",
        "motion-reduce:transition-none",
        // Hover & focus
        "hover-only:hover:bg-surface-secondary",
        "focus-visible:focus-ring",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// TreeViewGroup
// ---------------------------------------------------------------------------

interface TreeViewGroupProps extends React.ComponentProps<"div"> {}

function TreeViewGroup({ className, children, ...props }: TreeViewGroupProps) {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="tree-view-group"
      role="group"
      className={cn(
        "overflow-hidden",
        "h-(--collapsible-panel-height) data-ending-style:h-0 data-starting-style:h-0",
        "transition-[height,opacity] duration-150 ease-smooth",
        "data-ending-style:opacity-0 data-starting-style:opacity-0",
        "motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      {children}
    </CollapsiblePrimitive.Panel>
  );
}

export { TreeView, TreeViewItem, TreeViewGroup, TreeViewLeaf };
export type {
  TreeViewProps,
  TreeViewItemProps,
  TreeViewGroupProps,
  TreeViewLeafProps,
};
