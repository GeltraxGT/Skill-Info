/**
 * Unified React TUI app for Prototyper UI CLI.
 *
 * Launched when user runs `bunx @prototyperco/cli` (no subcommand) in a rich
 * terminal under Bun. Provides a tabbed interface to browse components,
 * run health checks, manage themes, and more.
 */

import { createCliRenderer, CliRenderEvents } from "@opentui/core";
import { createRoot, useKeyboard, useTerminalDimensions } from "@opentui/react";
import { useEffect } from "react";

import { ExitProvider, useExit, type ExitPayload } from "./context/exit.js";
import { RouteProvider, useRoute, type Route } from "./context/route.js";
import { ThemeProvider, useTheme } from "./context/theme.js";
import { ToastProvider } from "./ui/toast.js";
import { RegistryProvider } from "./context/registry.js";
import { CommandProvider, useCommand } from "./context/command.js";
import { DialogProvider, useDialog } from "./context/dialog.js";
import { ErrorBoundary } from "./ui/error-boundary.js";
import { Header } from "./ui/header.js";
import { Footer } from "./ui/footer.js";
import { HomeScreen } from "./routes/home.js";
import { CreateScreen } from "./routes/create.js";
import { BrowseScreen } from "./routes/browse.js";
import { HealthScreen } from "./routes/health.js";
import { ThemeBuilderScreen } from "./routes/theme-builder.js";
import { ComposeScreen } from "./routes/compose.js";
import { SettingsScreen } from "./routes/settings.js";
import { AddScreen } from "./routes/add.js";
import { UpdateScreen } from "./routes/update.js";
import { DiffScreen } from "./routes/diff.js";
import { InspectScreen } from "./routes/inspect.js";
import { PropsScreen } from "./routes/props.js";
import { SuggestScreen } from "./routes/suggest.js";

// ---------------------------------------------------------------------------
// Route display names (used for terminal title)
// ---------------------------------------------------------------------------

const ROUTE_TITLES: Record<Route["type"], string> = {
  home: "Home",
  create: "Create",
  browse: "Browse",
  health: "Health",
  theme: "Theme",
  compose: "Compose",
  settings: "Settings",
  add: "Add",
  update: "Update",
  diff: "Diff",
  inspect: "Inspect",
  props: "Props",
  suggest: "Suggest",
};

// ---------------------------------------------------------------------------
// App — main layout with route-based screen switching
// ---------------------------------------------------------------------------

function App({
  renderer,
}: {
  renderer: { setTerminalTitle?: (title: string) => void } | null;
}) {
  const { width, height } = useTerminalDimensions();
  const { route, navigate, standalone } = useRoute();
  const { exit } = useExit();
  const { register, show: showCommandPalette } = useCommand();
  const { hasDialog } = useDialog();
  const { colors, mode, setMode } = useTheme();

  // Set terminal title on route change
  useEffect(() => {
    const title = `Prototyper UI \u2014 ${ROUTE_TITLES[route.type] ?? route.type}`;
    if (renderer?.setTerminalTitle) {
      renderer.setTerminalTitle(title);
    } else {
      // Fallback: write OSC escape sequence directly
      process.stdout.write(`\x1b]0;${title}\x07`);
    }
  }, [route.type, renderer]);

  // Register global commands (navigation + system)
  useEffect(() => {
    return register([
      // Navigation
      {
        title: "Go to Home",
        value: "global.home",
        keybind: "1",
        category: "Navigation",
        onSelect: () => navigate({ type: "home" }),
      },
      {
        title: "Go to Create",
        value: "global.create",
        keybind: "6",
        category: "Navigation",
        onSelect: () => navigate({ type: "create" }),
      },
      {
        title: "Go to Settings",
        value: "global.settings",
        keybind: "7",
        category: "Navigation",
        onSelect: () => navigate({ type: "settings" }),
      },
      {
        title: "Go to Browse",
        value: "global.browse",
        keybind: "2",
        category: "Navigation",
        onSelect: () => navigate({ type: "browse" }),
      },
      {
        title: "Go to Health",
        value: "global.health",
        keybind: "3",
        category: "Navigation",
        onSelect: () => navigate({ type: "health" }),
      },
      {
        title: "Go to Theme Builder",
        value: "global.theme",
        keybind: "4",
        category: "Navigation",
        onSelect: () => navigate({ type: "theme" }),
      },
      {
        title: "Go to Compose",
        value: "global.compose",
        keybind: "5",
        category: "Navigation",
        onSelect: () => navigate({ type: "compose" }),
      },
      // System
      {
        title: "Quit",
        value: "global.quit",
        keybind: "q",
        category: "System",
        onSelect: () => exit(),
      },
      {
        title: "Toggle Theme (Dark/Light)",
        value: "global.toggle-theme",
        category: "System",
        onSelect: () => setMode(mode === "dark" ? "light" : "dark"),
      },
      {
        title: "Open Command Palette",
        value: "global.command-palette",
        keybind: "ctrl+k",
        category: "System",
        onSelect: () => showCommandPalette(),
      },
    ]);
  }, [register, navigate, exit, setMode, mode, showCommandPalette]);

  // Global keybinds (Ctrl+C always exits, Esc navigates back to home)
  useKeyboard((evt: any) => {
    if (evt.ctrl && evt.name === "c") {
      exit();
      return;
    }
    // Esc navigates back to home from any non-home screen (when no dialog is open)
    if (!hasDialog && evt.name === "escape" && route.type !== "home") {
      if (standalone) {
        exit();
      } else {
        navigate({ type: "home" });
      }
    }
  });

  return (
    <box
      flexDirection="column"
      width={width}
      height={height}
      backgroundColor={colors.background}
    >
      <Header />

      <box flexGrow={1}>
        {route.type === "home" && <HomeScreen />}
        {route.type === "create" && <CreateScreen />}
        {route.type === "browse" && <BrowseScreen />}
        {route.type === "health" && <HealthScreen />}
        {route.type === "theme" && <ThemeBuilderScreen />}
        {route.type === "compose" && <ComposeScreen />}
        {route.type === "settings" && <SettingsScreen />}
        {route.type === "add" && <AddScreen />}
        {route.type === "update" && <UpdateScreen />}
        {route.type === "diff" && <DiffScreen />}
        {route.type === "inspect" && <InspectScreen />}
        {route.type === "props" && <PropsScreen />}
        {route.type === "suggest" && <SuggestScreen />}
      </box>

      <Footer />
    </box>
  );
}

// ---------------------------------------------------------------------------
// Root — provider stack in dependency order
// ---------------------------------------------------------------------------

function Root({
  onExit,
  renderer,
  initialRoute,
  standalone,
}: {
  onExit: (payload?: ExitPayload) => void;
  renderer: { setTerminalTitle?: (title: string) => void } | null;
  initialRoute?: Route;
  standalone?: boolean;
}) {
  return (
    <ErrorBoundary>
      <ExitProvider onExit={onExit}>
        <RouteProvider initialRoute={initialRoute} standalone={standalone}>
          <ThemeProvider>
            <ToastProvider>
              <RegistryProvider>
                <DialogProvider>
                  <CommandProvider>
                    <App renderer={renderer} />
                  </CommandProvider>
                </DialogProvider>
              </RegistryProvider>
            </ToastProvider>
          </ThemeProvider>
        </RouteProvider>
      </ExitProvider>
    </ErrorBoundary>
  );
}

// ---------------------------------------------------------------------------
// Launch
// ---------------------------------------------------------------------------

export async function launchTUI<T = unknown>(
  options: {
    initialRoute?: Route;
    standalone?: boolean;
  } = {},
): Promise<T | undefined> {
  const renderer = await createCliRenderer({
    screenMode: "alternate-screen",
    useMouse: true,
    enableMouseMovement: true,
    exitOnCtrlC: false, // We handle Ctrl+C ourselves
  });

  return new Promise<T | undefined>((resolve) => {
    let settled = false;
    const finish = (result?: T) => {
      if (settled) return;
      settled = true;
      resolve(result);
    };
    const root = createRoot(renderer);
    root.render(
      <Root
        onExit={(payload) => {
          root.unmount();
          renderer.destroy();
          finish(payload?.result as T | undefined);
        }}
        renderer={renderer}
        initialRoute={options.initialRoute}
        standalone={options.standalone}
      />,
    );
    renderer.start();

    // Safety net: also resolve if renderer is destroyed externally
    renderer.once(CliRenderEvents.DESTROY, () => finish(undefined));
  });
}
