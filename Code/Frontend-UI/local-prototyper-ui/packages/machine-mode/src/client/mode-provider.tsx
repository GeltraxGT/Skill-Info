"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  isEditableElementTarget,
  parseMachineRenderMode,
  parseMachineViewMode,
  type MachineRenderMode,
  type MachineViewMode,
} from "./machine-view";

export interface MachineModeProviderProps {
  children: React.ReactNode;
  viewQueryParam?: string;
  formatQueryParam?: string;
  machineViewValue?: string;
  defaultRenderMode?: MachineRenderMode;
  machineEndpointBasePath?: string;
}

export interface MachineModeConfig {
  viewQueryParam: string;
  formatQueryParam: string;
  machineViewValue: string;
  defaultRenderMode: MachineRenderMode;
  machineEndpointBasePath: string;
}

interface MachineModeContextValue {
  mode: MachineViewMode;
  setMode: (mode: MachineViewMode) => void;
  ready: boolean;
  config: MachineModeConfig;
}

const DEFAULT_CONFIG: MachineModeConfig = {
  viewQueryParam: "view",
  formatQueryParam: "format",
  machineViewValue: "machine",
  defaultRenderMode: "rendered",
  machineEndpointBasePath: "/machine",
};

const MachineModeContext = React.createContext<MachineModeContextValue>({
  mode: "human",
  setMode: () => {},
  ready: false,
  config: DEFAULT_CONFIG,
});

export function MachineModeProvider({
  children,
  viewQueryParam = "view",
  formatQueryParam = "format",
  machineViewValue = "machine",
  defaultRenderMode = "rendered",
  machineEndpointBasePath = "/machine",
}: MachineModeProviderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const pendingModeRef = React.useRef<MachineViewMode | null>(null);

  const config = React.useMemo<MachineModeConfig>(
    () => ({
      viewQueryParam,
      formatQueryParam,
      machineViewValue,
      defaultRenderMode,
      machineEndpointBasePath,
    }),
    [
      defaultRenderMode,
      formatQueryParam,
      machineEndpointBasePath,
      machineViewValue,
      viewQueryParam,
    ],
  );

  const [ready, setReady] = React.useState(false);
  const rawQueryMode = searchParams.get(config.viewQueryParam);
  const queryMode = parseMachineViewMode(rawQueryMode, config.machineViewValue);
  const mode: MachineViewMode =
    ready && queryMode === "machine" ? "machine" : "human";

  React.useEffect(() => {
    setReady(true);
  }, []);

  const replaceViewQuery = React.useCallback(
    (nextMode: MachineViewMode) => {
      const nextSearchParams = new URLSearchParams(searchParams.toString());
      if (nextMode === "machine") {
        nextSearchParams.set(config.viewQueryParam, config.machineViewValue);
        if (
          parseMachineRenderMode(
            nextSearchParams.get(config.formatQueryParam),
          ) === null
        ) {
          nextSearchParams.set(
            config.formatQueryParam,
            config.defaultRenderMode,
          );
        }
      } else {
        nextSearchParams.delete(config.viewQueryParam);
        nextSearchParams.delete(config.formatQueryParam);
      }

      const nextQuery = nextSearchParams.toString();
      const nextUrl = nextQuery ? `${pathname}?${nextQuery}` : pathname;
      router.replace(nextUrl, { scroll: false });
    },
    [config, pathname, router, searchParams],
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

    if (rawQueryMode === "human") {
      replaceViewQuery("human");
    }
  }, [queryMode, rawQueryMode, ready, replaceViewQuery]);

  const setMode = React.useCallback(
    (next: MachineViewMode) => {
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
    <MachineModeContext.Provider value={{ mode, setMode, ready, config }}>
      {children}
    </MachineModeContext.Provider>
  );
}

export function useMachineMode() {
  return React.useContext(MachineModeContext);
}

export const useMode = useMachineMode;
