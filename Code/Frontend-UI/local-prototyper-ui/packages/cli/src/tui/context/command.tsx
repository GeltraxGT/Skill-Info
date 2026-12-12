/** @jsxImportSource react */
import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useKeyboard } from "@opentui/react";
import { useDialog } from "./dialog.js";
import { parseKeybind, matchKeybind } from "../util/keybind.js";
import { CommandPalette } from "../ui/command-palette.js";

// Re-export for convenience
export { parseKeybind, matchKeybind } from "../util/keybind.js";
export type { ParsedKeybind } from "../util/keybind.js";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface Command {
  title: string;
  value: string;
  keybind?: string; // e.g., "ctrl+k", "1", "escape"
  category?: string; // "Navigation", "Components", "Tools", "System"
  onSelect: () => void;
}

interface CommandContextValue {
  register: (cmds: Command[]) => () => void;
  trigger: (value: string) => void;
  show: () => void;
  setSuspended: (suspended: boolean) => void;
  commands: Command[];
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const CommandContext = createContext<CommandContextValue | null>(null);

export function CommandProvider({ children }: { children: ReactNode }) {
  const [registrations, setRegistrations] = useState<Command[][]>([]);
  const registrationsRef = useRef<Command[][]>([]);
  const [, setSuspendedState] = useState(false);
  const suspendedRef = useRef(false);
  const dialog = useDialog();

  const allCommands = registrations.flat();

  const register = useCallback((cmds: Command[]) => {
    registrationsRef.current = [...registrationsRef.current, cmds];
    setRegistrations([...registrationsRef.current]);
    return () => {
      registrationsRef.current = registrationsRef.current.filter(
        (c) => c !== cmds,
      );
      setRegistrations([...registrationsRef.current]);
    };
  }, []);

  const trigger = useCallback((value: string) => {
    const all = registrationsRef.current.flat();
    const cmd = all.find((c) => c.value === value);
    if (cmd) cmd.onSelect();
  }, []);

  const show = useCallback(() => {
    const cmds = registrationsRef.current.flat();
    dialog.replace(
      <CommandPalette
        commands={cmds}
        onSelect={(cmd) => cmd.onSelect()}
        onClose={() => dialog.clear()}
      />,
    );
  }, [dialog]);

  // Listen for keybinds on all registered commands
  useKeyboard((evt: any) => {
    if (suspendedRef.current) return;
    if (dialog.hasDialog) return;
    const all = registrationsRef.current.flat();
    for (const cmd of all) {
      if (!cmd.keybind) continue;
      const parsed = parseKeybind(cmd.keybind);
      if (matchKeybind(parsed, evt)) {
        cmd.onSelect();
        return;
      }
    }
  });

  return (
    <CommandContext.Provider
      value={{
        register,
        trigger,
        show,
        setSuspended: (nextSuspended: boolean) => {
          suspendedRef.current = nextSuspended;
          setSuspendedState(nextSuspended);
        },
        commands: allCommands,
      }}
    >
      {children}
    </CommandContext.Provider>
  );
}

export function useCommand(): CommandContextValue {
  const ctx = useContext(CommandContext);
  if (!ctx) throw new Error("useCommand must be used within CommandProvider");
  return ctx;
}
