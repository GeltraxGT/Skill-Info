"use client";

import * as React from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { SearchIcon } from "lucide-react";

import { cn } from "../lib/utils";

/* -------------------------------------------------------------------------------------------------
 * Context
 * -------------------------------------------------------------------------------------------------*/

interface CommandContextValue {
  search: string;
  setSearch: (value: string) => void;
  highlightedIndex: number;
  setHighlightedIndex: React.Dispatch<React.SetStateAction<number>>;
  registerItem: (
    id: string,
    value: string,
    onSelect?: () => void,
    disabled?: boolean,
  ) => void;
  unregisterItem: (id: string) => void;
  getVisibleItems: () => Array<{
    id: string;
    value: string;
    onSelect?: () => void;
    disabled?: boolean;
  }>;
  filter: (value: string, search: string) => boolean;
}

const CommandContext = React.createContext<CommandContextValue | null>(null);

function useCommand() {
  const ctx = React.useContext(CommandContext);
  if (!ctx)
    throw new Error("Command components must be used within <CommandPalette>");
  return ctx;
}

/* -------------------------------------------------------------------------------------------------
 * Default filter
 * -------------------------------------------------------------------------------------------------*/

function defaultFilter(value: string, search: string): boolean {
  return value.toLowerCase().includes(search.toLowerCase());
}

/* -------------------------------------------------------------------------------------------------
 * CommandPalette
 * -------------------------------------------------------------------------------------------------*/

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  /** Filter function — defaults to case-insensitive includes match */
  filter?: (value: string, search: string) => boolean;
}

function CommandPalette({
  open,
  onOpenChange,
  children,
  filter,
}: CommandPaletteProps) {
  const [search, setSearch] = React.useState("");
  const itemsRef = React.useRef<
    Map<string, { value: string; onSelect?: () => void; disabled?: boolean }>
  >(new Map());
  const [highlightedIndex, setHighlightedIndex] = React.useState(0);

  const filterFn = filter ?? defaultFilter;

  const registerItem = React.useCallback(
    (id: string, value: string, onSelect?: () => void, disabled?: boolean) => {
      itemsRef.current.set(id, { value, onSelect, disabled });
    },
    [],
  );

  const unregisterItem = React.useCallback((id: string) => {
    itemsRef.current.delete(id);
  }, []);

  const getVisibleItems = React.useCallback(() => {
    const items: Array<{
      id: string;
      value: string;
      onSelect?: () => void;
      disabled?: boolean;
    }> = [];
    itemsRef.current.forEach((item, id) => {
      if (!search || filterFn(item.value, search)) {
        items.push({ id, ...item });
      }
    });
    return items;
  }, [search, filterFn]);

  // Reset search and highlight when dialog opens/closes
  React.useEffect(() => {
    if (open) {
      setSearch("");
      setHighlightedIndex(0);
    }
  }, [open]);

  // Reset highlight when search changes
  React.useEffect(() => {
    setHighlightedIndex(0);
  }, [search]);

  const contextValue = React.useMemo<CommandContextValue>(
    () => ({
      search,
      setSearch,
      highlightedIndex,
      setHighlightedIndex,
      registerItem,
      unregisterItem,
      getVisibleItems,
      filter: filterFn,
    }),
    [
      search,
      highlightedIndex,
      registerItem,
      unregisterItem,
      getVisibleItems,
      filterFn,
    ],
  );

  return (
    <CommandContext.Provider value={contextValue}>
      <DialogPrimitive.Root
        data-slot="command-palette"
        open={open}
        onOpenChange={onOpenChange}
      >
        {children}
      </DialogPrimitive.Root>
    </CommandContext.Provider>
  );
}

/* -------------------------------------------------------------------------------------------------
 * CommandInput
 * -------------------------------------------------------------------------------------------------*/

interface CommandInputProps extends React.ComponentProps<"input"> {
  /** Placeholder text */
  placeholder?: string;
}

function CommandInput({
  className,
  placeholder = "Type a command or search...",
  ...props
}: CommandInputProps) {
  const {
    search,
    setSearch,
    highlightedIndex,
    setHighlightedIndex,
    getVisibleItems,
  } = useCommand();

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      const items = getVisibleItems();
      const enabledItems = items.filter((item) => !item.disabled);

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedIndex((prev) => {
          const next = prev + 1;
          return next >= enabledItems.length ? 0 : next;
        });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedIndex((prev) => {
          const next = prev - 1;
          return next < 0 ? enabledItems.length - 1 : next;
        });
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (enabledItems[highlightedIndex]?.onSelect) {
          enabledItems[highlightedIndex].onSelect();
        }
      }
    },
    [getVisibleItems, highlightedIndex, setHighlightedIndex],
  );

  return (
    <div
      data-slot="command-input-wrapper"
      className={cn("flex items-center border-b border-border px-3", className)}
    >
      <SearchIcon className="mr-2 size-4 shrink-0 text-muted-foreground" />
      <input
        data-slot="command-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="flex h-11 w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:status-disabled"
        autoFocus
        {...props}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------------------------------
 * CommandGroup
 * -------------------------------------------------------------------------------------------------*/

interface CommandGroupProps extends React.ComponentProps<"div"> {
  /** Group heading */
  heading?: string;
}

function CommandGroup({
  className,
  heading,
  children,
  ...props
}: CommandGroupProps) {
  return (
    <div
      data-slot="command-group"
      className={cn("overflow-hidden p-1", className)}
      {...props}
    >
      {heading && (
        <div
          data-slot="command-group-heading"
          className="px-3 py-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wider"
        >
          {heading}
        </div>
      )}
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------------------------------
 * CommandItem
 * -------------------------------------------------------------------------------------------------*/

interface CommandItemProps extends React.ComponentProps<"div"> {
  /** Value used for filtering */
  value: string;
  /** Callback when item is selected */
  onSelect?: () => void;
  /** Whether item is disabled */
  disabled?: boolean;
  /** Keyboard shortcut to display */
  shortcut?: string;
}

function CommandItem({
  className,
  value,
  onSelect,
  disabled = false,
  shortcut,
  children,
  ...props
}: CommandItemProps) {
  const {
    search,
    filter,
    registerItem,
    unregisterItem,
    highlightedIndex,
    getVisibleItems,
  } = useCommand();
  const idRef = React.useRef(React.useId());

  React.useEffect(() => {
    registerItem(idRef.current, value, onSelect, disabled);
    return () => unregisterItem(idRef.current);
  }, [value, onSelect, disabled, registerItem, unregisterItem]);

  // Determine visibility
  const isVisible = !search || filter(value, search);
  if (!isVisible) return null;

  // Determine if this item is highlighted
  const visibleItems = getVisibleItems();
  const enabledItems = visibleItems.filter((item) => !item.disabled);
  const isHighlighted =
    !disabled && enabledItems[highlightedIndex]?.id === idRef.current;

  return (
    <div
      data-slot="command-item"
      data-highlighted={isHighlighted ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      role="option"
      aria-selected={isHighlighted}
      aria-disabled={disabled}
      className={cn(
        "relative flex cursor-default select-none items-center gap-2 rounded-md px-3 py-2.5 text-sm outline-none",
        "transition-colors duration-100 ease-smooth",
        isHighlighted && "bg-surface-secondary",
        "hover-only:hover:bg-surface-secondary",
        disabled && "status-disabled pointer-events-none",
        className,
      )}
      onClick={() => {
        if (!disabled && onSelect) onSelect();
      }}
      {...props}
    >
      {children}
      {shortcut && (
        <span
          data-slot="command-shortcut"
          className="ml-auto text-xs text-muted-foreground bg-surface-secondary rounded px-1.5 py-0.5 font-mono"
        >
          {shortcut}
        </span>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------------------------------
 * CommandEmpty
 * -------------------------------------------------------------------------------------------------*/

interface CommandEmptyProps extends React.ComponentProps<"div"> {}

function CommandEmpty({ className, children, ...props }: CommandEmptyProps) {
  const { search, getVisibleItems } = useCommand();

  // Only show when there's a search query and no results
  if (!search || getVisibleItems().length > 0) return null;

  return (
    <div
      data-slot="command-empty"
      className={cn(
        "py-6 text-center text-sm text-muted-foreground",
        className,
      )}
      {...props}
    >
      {children ?? "No results found."}
    </div>
  );
}

/* -------------------------------------------------------------------------------------------------
 * CommandSeparator
 * -------------------------------------------------------------------------------------------------*/

interface CommandSeparatorProps extends React.ComponentProps<"div"> {}

function CommandSeparator({ className, ...props }: CommandSeparatorProps) {
  return (
    <div
      data-slot="command-separator"
      className={cn("h-px bg-border mx-2", className)}
      {...props}
    />
  );
}

/* -------------------------------------------------------------------------------------------------
 * CommandPalette Content (internal — composes Dialog primitives)
 * -------------------------------------------------------------------------------------------------*/

function CommandPaletteContent({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <DialogPrimitive.Portal data-slot="command-palette-portal">
      <DialogPrimitive.Backdrop
        data-slot="command-palette-overlay"
        className="data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 bg-overlay-backdrop duration-200 supports-backdrop-filter:backdrop-blur-xs fixed inset-0 isolate z-50 transition motion-reduce:animate-none motion-reduce:transition-none"
      />
      <DialogPrimitive.Popup
        data-slot="command-palette-content"
        className={cn(
          "bg-overlay text-overlay-foreground shadow-overlay",
          "data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-[0.98] data-open:zoom-in-[1.02]",
          "fixed top-[20%] left-1/2 z-50 w-full max-w-lg -translate-x-1/2 rounded-xl overflow-hidden outline-none",
          "duration-200 ease-out-fluid transition",
          "data-entering:will-change-[opacity,transform] data-exiting:will-change-[opacity,transform]",
          "motion-reduce:animate-none motion-reduce:transition-none",
          className,
        )}
        {...(props as DialogPrimitive.Popup.Props)}
      >
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

/* -------------------------------------------------------------------------------------------------
 * CommandList (scrollable area for items)
 * -------------------------------------------------------------------------------------------------*/

function CommandList({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="command-list"
      className={cn(
        "max-h-[300px] overflow-y-auto overscroll-contain",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------------------------------
 * Exports
 * -------------------------------------------------------------------------------------------------*/

export {
  CommandPalette,
  CommandPaletteContent,
  CommandInput,
  CommandGroup,
  CommandItem,
  CommandEmpty,
  CommandSeparator,
  CommandList,
};

export type {
  CommandPaletteProps,
  CommandInputProps,
  CommandGroupProps,
  CommandItemProps,
  CommandEmptyProps,
  CommandSeparatorProps,
};
