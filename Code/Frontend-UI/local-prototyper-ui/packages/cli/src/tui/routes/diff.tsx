import { useEffect, useState } from "react";
import { useKeyboard } from "@opentui/react";

import { useTheme } from "../context/theme.js";
import { useRoute } from "../context/route.js";
import { useCommand } from "../context/command.js";
import { useDialog } from "../context/dialog.js";
import { useExit } from "../context/exit.js";

function statusColor(
  status: "pristine" | "changed" | "customized" | "error",
  colors: ReturnType<typeof useTheme>["colors"],
): string {
  if (status === "pristine") return colors.success;
  if (status === "changed") return colors.info;
  if (status === "customized") return colors.warning;
  return colors.error;
}

function diffLineColor(
  line: string,
  colors: ReturnType<typeof useTheme>["colors"],
): string {
  if (line.startsWith("+")) return colors.success;
  if (line.startsWith("-")) return colors.error;
  if (
    line.startsWith("@") ||
    line.startsWith("+++ ") ||
    line.startsWith("--- ")
  ) {
    return colors.info;
  }
  return colors.textMuted;
}

export function DiffScreen() {
  const { colors } = useTheme();
  const { route } = useRoute();
  const { register } = useCommand();
  const { hasDialog } = useDialog();
  const { exit } = useExit();
  const items = route.type === "diff" ? route.items : [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const summary = {
    pristine: items.filter((item) => item.status === "pristine").length,
    changed: items.filter((item) => item.status === "changed").length,
    customized: items.filter((item) => item.status === "customized").length,
    error: items.filter((item) => item.status === "error").length,
  };

  useEffect(() => {
    return register([
      {
        title: "Close diff",
        value: "diff.close",
        keybind: "escape",
        category: "Navigation",
        onSelect: () => exit(),
      },
    ]);
  }, [register, exit]);

  const current = items[selectedIndex];

  useKeyboard((evt: any) => {
    if (hasDialog) return;
    if (evt.name === "up" || evt.name === "k") {
      setSelectedIndex((index) => Math.max(0, index - 1));
      return;
    }
    if (evt.name === "down" || evt.name === "j") {
      setSelectedIndex((index) => Math.min(items.length - 1, index + 1));
      return;
    }
  });

  return (
    <box
      flexDirection="row"
      flexGrow={1}
      paddingLeft={1}
      paddingRight={1}
      gap={1}
    >
      <box
        width="30%"
        flexDirection="column"
        border
        borderStyle="rounded"
        borderColor={colors.borderSubtle}
        padding={1}
      >
        <text content="Diffs" fg={colors.text} attributes={1} />
        <text
          content={`${summary.changed} changed  •  ${summary.customized} customized  •  ${summary.pristine} pristine  •  ${summary.error} errors`}
          fg={colors.textDim}
        />
        <box height={1} />
        <scrollbox flexGrow={1}>
          {items.map((item, index) => (
            <box
              key={item.name}
              flexDirection="row"
              gap={1}
              paddingLeft={1}
              backgroundColor={
                index === selectedIndex ? colors.backgroundElement : undefined
              }
              onMouseUp={() => setSelectedIndex(index)}
            >
              <text content={item.name} fg={colors.text} />
              <text
                content={item.status}
                fg={statusColor(item.status, colors)}
              />
            </box>
          ))}
        </scrollbox>
      </box>

      <box
        flexGrow={1}
        flexDirection="column"
        border
        borderStyle="rounded"
        borderColor={colors.borderSubtle}
        padding={1}
      >
        {current ? (
          <>
            <box flexDirection="row" gap={2}>
              <text content={current.name} fg={colors.text} attributes={1} />
              <text
                content={current.status}
                fg={statusColor(current.status, colors)}
              />
            </box>
            <box height={1} />
            <scrollbox flexGrow={1}>
              <box flexDirection="column">
                {(current.diff || "No diff available")
                  .split("\n")
                  .map((line, index) => (
                    <text
                      key={`${current.name}-${index}`}
                      content={line}
                      fg={diffLineColor(line, colors)}
                    />
                  ))}
              </box>
            </scrollbox>
          </>
        ) : (
          <text content="No diff data available" fg={colors.textMuted} />
        )}
        <box flexShrink={0}>
          <text
            content="↑↓ move  Added lines are green  Removed lines are red  Esc close"
            fg={colors.textDim}
          />
        </box>
      </box>
    </box>
  );
}
