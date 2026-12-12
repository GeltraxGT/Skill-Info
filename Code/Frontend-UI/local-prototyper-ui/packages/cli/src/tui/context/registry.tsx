/** @jsxImportSource react */
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { fetchIndex } from "../../registry/registry-fetcher.js";
import { loadConfig } from "../../config.js";
import { getInstalledComponents } from "../../installed.js";

export interface RegistryComponent {
  name: string;
  description?: string;
  category?: string;
  installed?: boolean;
  variants?: Record<string, string[]>;
  props?: Array<{ name: string; type: string; optional?: boolean }>;
  events?: string[];
  dependencies?: string[];
  importPath?: string;
}

interface RegistryContextValue {
  components: RegistryComponent[];
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

const RegistryContext = createContext<RegistryContextValue | null>(null);

export function resolveInstalledComponents(cwd: string): Set<string> {
  const config = loadConfig(cwd);
  if (!config) return new Set();
  return getInstalledComponents(config.protoDir);
}

export function RegistryProvider({ children }: { children: ReactNode }) {
  const [components, setComponents] = useState<RegistryComponent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const items = await fetchIndex({ cache: false });
      if (!items) {
        setError("Could not load component index from any source");
        return;
      }
      const installed = resolveInstalledComponents(process.cwd());
      const comps = items.map((c) => ({
        name: c.name,
        description: c.description,
        category: c.category,
        installed: installed.has(c.name),
        dependencies: c.dependencies,
        importPath: `@/components/proto/${c.name}`,
      }));
      setComponents(comps as RegistryComponent[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <RegistryContext.Provider
      value={{ components, loading, error, refresh: load }}
    >
      {children}
    </RegistryContext.Provider>
  );
}

export function useRegistry(): RegistryContextValue {
  const ctx = useContext(RegistryContext);
  if (!ctx) throw new Error("useRegistry must be used within RegistryProvider");
  return ctx;
}
