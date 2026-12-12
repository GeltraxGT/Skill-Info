/** @jsxImportSource react */
import { createContext, useContext, useState, type ReactNode } from "react";

export interface AddRouteItem {
  name: string;
  description: string;
  installed: boolean;
}

export interface UpdateRouteItem {
  name: string;
  status: "pristine" | "customized" | "unknown";
}

export interface DiffRouteItem {
  name: string;
  status: "pristine" | "changed" | "customized" | "error";
  diff: string;
}

export interface InspectRouteItem {
  name: string;
  description: string;
  category: string;
  installed: boolean;
  customized: boolean;
  variants: Record<string, string[]>;
  tokenDependencies: string[];
  baseUiPrimitive: string | null;
  exports: string[];
  usedBy: string[];
  importPath: string;
  registryDependencies: string[];
}

export interface PropsRouteItem {
  name: string;
  displayName: string;
  variants: Record<string, string[]>;
  props: Array<{ name: string; type: string; description: string }>;
  events: string[];
  exports: string[];
  importPath: string;
}

export interface SuggestRouteItem {
  component: string;
  reason: string;
  files: string[];
}

export type Route =
  | { type: "home" }
  | { type: "create" }
  | { type: "browse"; selected?: string }
  | { type: "health" }
  | { type: "theme" }
  | { type: "compose"; spec?: string }
  | { type: "settings" }
  | { type: "add"; items: AddRouteItem[] }
  | { type: "update"; items: UpdateRouteItem[] }
  | { type: "diff"; items: DiffRouteItem[] }
  | { type: "inspect"; items: InspectRouteItem[] }
  | { type: "props"; items: PropsRouteItem[] }
  | { type: "suggest"; items: SuggestRouteItem[] };

interface RouteContextValue {
  route: Route;
  navigate: (route: Route) => void;
  standalone: boolean;
}

const RouteContext = createContext<RouteContextValue | null>(null);

export function RouteProvider({
  children,
  initialRoute = { type: "home" },
  standalone = false,
}: {
  children: ReactNode;
  initialRoute?: Route;
  standalone?: boolean;
}) {
  const [route, setRoute] = useState<Route>(initialRoute);

  return (
    <RouteContext.Provider value={{ route, navigate: setRoute, standalone }}>
      {children}
    </RouteContext.Provider>
  );
}

export function useRoute(): RouteContextValue {
  const ctx = useContext(RouteContext);
  if (!ctx) throw new Error("useRoute must be used within RouteProvider");
  return ctx;
}
