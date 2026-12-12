/** @jsxImportSource react */
import { createContext, useContext, useRef, type ReactNode } from "react";

export interface ExitPayload<T = unknown> {
  reason?: string;
  result?: T;
}

interface ExitContextValue {
  exit: (payload?: string | ExitPayload) => void;
}

const ExitContext = createContext<ExitContextValue | null>(null);

export function ExitProvider({
  children,
  onExit,
}: {
  children: ReactNode;
  onExit: (payload?: ExitPayload) => void;
}) {
  const exitedRef = useRef(false);

  const exit = (payload?: string | ExitPayload) => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    const resolved =
      typeof payload === "string" ? { reason: payload } : (payload ?? {});
    if (resolved.reason) {
      process.stderr.write(resolved.reason + "\n");
    }
    onExit(resolved);
  };

  return (
    <ExitContext.Provider value={{ exit }}>{children}</ExitContext.Provider>
  );
}

export function useExit(): ExitContextValue {
  const ctx = useContext(ExitContext);
  if (!ctx) throw new Error("useExit must be used within ExitProvider");
  return ctx;
}
