import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useTheme } from "../context/theme.js";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastOptions {
  message: string;
  variant?: ToastVariant;
  duration?: number; // ms, default 3000
}

interface ToastState {
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  show: (opts: ToastOptions) => void;
  error: (err: unknown) => void;
  success: (message: string) => void;
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { colors } = useTheme();

  const dismiss = useCallback(() => {
    setToast(null);
  }, []);

  const show = useCallback(
    (opts: ToastOptions) => {
      const variant = opts.variant ?? "info";
      const duration = opts.duration ?? 3000;

      setToast({ message: opts.message, variant });

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(dismiss, duration);
    },
    [dismiss],
  );

  const error = useCallback(
    (err: unknown) => {
      const message =
        err instanceof Error ? err.message : "An unknown error occurred";
      show({ message, variant: "error" });
    },
    [show],
  );

  const success = useCallback(
    (message: string) => {
      show({ message, variant: "success" });
    },
    [show],
  );

  const variantColor: Record<ToastVariant, string> = {
    success: colors.success,
    error: colors.error,
    warning: colors.warning,
    info: colors.info,
  };

  return (
    <ToastContext.Provider value={{ show, error, success }}>
      {children}
      {toast && (
        <box
          position="absolute"
          top={1}
          left={0}
          width="100%"
          alignItems="center"
        >
          <box
            backgroundColor={colors.backgroundPanel}
            paddingLeft={2}
            paddingRight={2}
            paddingTop={0}
            paddingBottom={0}
            maxWidth={60}
          >
            <text content={toast.message} fg={variantColor[toast.variant]} />
          </box>
        </box>
      )}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
