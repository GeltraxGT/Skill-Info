"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  isEditableElementTarget,
  parseMachineViewMode,
  type MachineViewMode as Mode,
} from "@/lib/machine-view";

interface ModeContextValue {
  mode: Mode;
  setMode: (mode: Mode) => void;
  ready: boolean;
}

const ModeContext = React.createContext<ModeContextValue>({
  mode: "human",
  setMode: () => {},
  ready: false,
});

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const pendingModeRef = React.useRef<Mode | null>(null);

  const [ready, setReady] = React.useState(false);
  const queryMode = parseMachineViewMode(searchParams.get("view"));
  const mode: Mode = ready && queryMode === "machine" ? "machine" : "human";

  React.useEffect(() => {
    setReady(true);
  }, []);

  const replaceViewQuery = React.useCallback(
    (nextMode: Mode) => {
      const nextSearchParams = new URLSearchParams(searchParams.toString());
      if (nextMode === "machine") {
        nextSearchParams.set("view", "machine");
      } else {
        nextSearchParams.delete("view");
      }

      const nextQuery = nextSearchParams.toString();
      const nextUrl = nextQuery ? `${pathname}?${nextQuery}` : pathname;
      router.replace(nextUrl, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  React.useEffect(() => {
    if (!ready) return;

    const pendingMode = pendingModeRef.current;
    if (pendingMode) {
      const pendingResolved =
        (pendingMode === "machine" && queryMode === "machine") ||
        (pendingMode === "human" && queryMode === null);

      if (pendingResolved) {
        pendingModeRef.current = null;
      }
      return;
    }

    // Canonical human URL has no "view" query parameter.
    if (queryMode === "human") {
      replaceViewQuery("human");
    }
  }, [queryMode, ready, replaceViewQuery]);

  const setMode = React.useCallback(
    (next: Mode) => {
      pendingModeRef.current = next;
      replaceViewQuery(next);
    },
    [replaceViewQuery],
  );

  React.useEffect(() => {
    if (!ready) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (!event.shiftKey || event.key.toLowerCase() !== "m") return;
      if (isEditableElementTarget(event.target)) return;

      event.preventDefault();
      setMode(mode === "machine" ? "human" : "machine");
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mode, ready, setMode]);

  return (
    <ModeContext.Provider value={{ mode, setMode, ready }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  return React.useContext(ModeContext);
}
