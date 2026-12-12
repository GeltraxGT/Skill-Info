import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useKeyboard } from "@opentui/react";
import { useTheme } from "./theme.js";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface DialogEntry {
  element: ReactNode;
  onClose?: () => void;
}

interface DialogContextValue {
  show: (element: ReactNode, onClose?: () => void) => void;
  replace: (element: ReactNode, onClose?: () => void) => void;
  clear: () => void;
  hasDialog: boolean;
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const DialogContext = createContext<DialogContextValue | null>(null);

export function DialogProvider({ children }: { children: ReactNode }) {
  const [stack, setStack] = useState<DialogEntry[]>([]);
  const stackRef = useRef<DialogEntry[]>([]);
  const { colors } = useTheme();

  const show = useCallback((element: ReactNode, onClose?: () => void) => {
    const entry = { element, onClose };
    stackRef.current = [...stackRef.current, entry];
    setStack([...stackRef.current]);
  }, []);

  const replace = useCallback((element: ReactNode, onClose?: () => void) => {
    // Call onClose for all existing entries
    for (const entry of stackRef.current) {
      entry.onClose?.();
    }
    const newEntry = { element, onClose };
    stackRef.current = [newEntry];
    setStack([newEntry]);
  }, []);

  const clear = useCallback(() => {
    // Call onClose for all existing entries
    for (const entry of stackRef.current) {
      entry.onClose?.();
    }
    stackRef.current = [];
    setStack([]);
  }, []);

  // ESC dismisses top of stack
  useKeyboard((evt: any) => {
    if (stackRef.current.length === 0) return;
    if (evt.name === "escape" || (evt.ctrl && evt.name === "c")) {
      const top = stackRef.current[stackRef.current.length - 1];
      top?.onClose?.();
      stackRef.current = stackRef.current.slice(0, -1);
      setStack([...stackRef.current]);
    }
  });

  const topEntry = stack[stack.length - 1];

  return (
    <DialogContext.Provider
      value={{ show, replace, clear, hasDialog: stack.length > 0 }}
    >
      {children}
      {topEntry && (
        <box
          position="absolute"
          left={0}
          top={0}
          width="100%"
          height="100%"
          alignItems="center"
          justifyContent="center"
          backgroundColor="rgba(0,0,0,0.6)"
        >
          <box
            backgroundColor={colors.backgroundPanel}
            borderColor={colors.border}
            paddingLeft={2}
            paddingRight={2}
            paddingTop={1}
            paddingBottom={1}
            maxWidth={60}
          >
            {topEntry.element}
          </box>
        </box>
      )}
    </DialogContext.Provider>
  );
}

export function useDialog(): DialogContextValue {
  const ctx = useContext(DialogContext);
  if (!ctx) throw new Error("useDialog must be used within DialogProvider");
  return ctx;
}
