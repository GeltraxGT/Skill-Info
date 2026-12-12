/** @jsxImportSource react */
import {
  createContext,
  useContext,
  useState,
  useMemo,
  type ReactNode,
} from "react";

export interface ThemeColors {
  text: string;
  textMuted: string;
  textDim: string;
  background: string;
  backgroundPanel: string;
  backgroundElement: string;
  border: string;
  borderActive: string;
  borderSubtle: string;
  primary: string;
  primaryMuted: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  syntaxKeyword: string;
  syntaxString: string;
  syntaxNumber: string;
  syntaxFunction: string;
  syntaxComment: string;
  syntaxVariable: string;
  syntaxType: string;
  syntaxOperator: string;
  syntaxPunctuation: string;
}

const DARK_COLORS: ThemeColors = {
  text: "#e4e4e7",
  textMuted: "#a1a1aa",
  textDim: "#71717a",
  background: "#09090b",
  backgroundPanel: "#18181b",
  backgroundElement: "#27272a",
  border: "#3f3f46",
  borderActive: "#a1a1aa",
  borderSubtle: "#27272a",
  primary: "#fb923c",
  primaryMuted: "#ea580c",
  success: "#4ade80",
  warning: "#fbbf24",
  error: "#f87171",
  info: "#60a5fa",
  syntaxKeyword: "#fdba74",
  syntaxString: "#4ade80",
  syntaxNumber: "#fbbf24",
  syntaxFunction: "#60a5fa",
  syntaxComment: "#71717a",
  syntaxVariable: "#e4e4e7",
  syntaxType: "#22d3ee",
  syntaxOperator: "#a1a1aa",
  syntaxPunctuation: "#a1a1aa",
};

const LIGHT_COLORS: ThemeColors = {
  text: "#18181b",
  textMuted: "#52525b",
  textDim: "#a1a1aa",
  background: "#ffffff",
  backgroundPanel: "#f4f4f5",
  backgroundElement: "#e4e4e7",
  border: "#d4d4d8",
  borderActive: "#52525b",
  borderSubtle: "#e4e4e7",
  primary: "#ea580c",
  primaryMuted: "#fb923c",
  success: "#16a34a",
  warning: "#d97706",
  error: "#dc2626",
  info: "#2563eb",
  syntaxKeyword: "#ea580c",
  syntaxString: "#16a34a",
  syntaxNumber: "#d97706",
  syntaxFunction: "#2563eb",
  syntaxComment: "#a1a1aa",
  syntaxVariable: "#18181b",
  syntaxType: "#0891b2",
  syntaxOperator: "#52525b",
  syntaxPunctuation: "#52525b",
};

interface ThemeContextValue {
  colors: ThemeColors;
  mode: "dark" | "light";
  setMode: (mode: "dark" | "light") => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({
  children,
  initialMode = "dark",
}: {
  children: ReactNode;
  initialMode?: "dark" | "light";
}) {
  const [mode, setMode] = useState<"dark" | "light">(initialMode);
  const colors = useMemo(
    () => (mode === "dark" ? DARK_COLORS : LIGHT_COLORS),
    [mode],
  );

  return (
    <ThemeContext.Provider value={{ colors, mode, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
