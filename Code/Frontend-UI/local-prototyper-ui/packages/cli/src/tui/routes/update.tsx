import { useEffect, useMemo, useState } from "react";
import { useKeyboard } from "@opentui/react";

import { useTheme } from "../context/theme.js";
import { useRoute } from "../context/route.js";
import { useCommand } from "../context/command.js";
import { useDialog } from "../context/dialog.js";
import { useExit } from "../context/exit.js";

function statusColor(
  status: "pristine" | "customized" | "unknown",
  colors: any,
): string {
  if (status === "pristine") return colors.success;
  if (status === "customized") return colors.warning;
  return colors.textDim;
}

export function UpdateScreen() {
  const { colors } = useTheme();
  const { route } = useRoute();
  const { register } = useCommand();
  const { hasDialog } = useDialog();
  const { exit } = useExit();

  const items = route.type === "update" ? route.items : [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  useEffect(() => {
    return register([
      {
        title: "Close update picker",
        value: "update.close",
        keybind: "escape",
        category: "Navigation",
        onSelect: () => exit(),
      },
    ]);
  }, [register, exit]);

  const current = items[selectedIndex];
  const selectedNames = useMemo(() => [...selected], [selected]);
  const summary = useMemo(
    () => ({
      pristine: items.filter((item) => item.status === "pristine").length,
      customized: items.filter((item) => item.status === "customized").length,
      unknown: items.filter((item) => item.status === "unknown").length,
    }),
    [items],
  );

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
    if (evt.name === "space" && current) {
      setSelected((existing) => {
        const next = new Set(existing);
        if (next.has(current.name)) next.delete(current.name);
        else next.add(current.name);
        return next;
      });
      return;
    }
    if (evt.name === "a") {
      setSelected(
        selected.size === items.length
          ? new Set()
          : new Set(items.map((item) => item.name)),
      );
      return;
    }
    if (evt.name === "return") {
      const result =
        selectedNames.length > 0
          ? selectedNames
          : current
            ? [current.name]
            : [];
      exit({ result: { selected: result } });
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
        width="45%"
        flexDirection="column"
        border
        borderStyle="rounded"
        borderColor={colors.borderSubtle}
        padding={1}
      >
        <text
          content="Select components to update"
          fg={colors.text}
          attributes={1}
        />
        <text
          content={`${summary.pristine} safe  •  ${summary.customized} customized  •  ${summary.unknown} unknown  •  ${selectedNames.length} selected`}
          fg={colors.textDim}
        />
        <box height={1} />
        <scrollbox flexGrow={1}>
          {items.map((item, index) => {
            const isActive = index === selectedIndex;
            const isSelected = selected.has(item.name);
            return (
              <box
                key={item.name}
                flexDirection="row"
                gap={1}
                paddingLeft={1}
                backgroundColor={
                  isActive ? colors.backgroundElement : undefined
                }
                onMouseUp={() => setSelectedIndex(index)}
              >
                <text
                  content={isSelected ? "[x]" : "[ ]"}
                  fg={isSelected ? colors.success : colors.textDim}
                />
                <text content={item.name} fg={colors.text} />
                <text
                  content={item.status}
                  fg={statusColor(item.status, colors)}
                />
              </box>
            );
          })}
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
            <text
              content={
                current.status === "customized"
                  ? "Local changes detected. Review before updating."
                  : current.status === "pristine"
                    ? "Matches the registry baseline. Safe to update."
                    : "Update safety is unknown."
              }
              fg={colors.textMuted}
            />
            {selectedNames.length > 0 && (
              <>
                <box height={1} />
                <text content="Selection" fg={colors.text} attributes={1} />
                <text
                  content={selectedNames.join(", ")}
                  fg={colors.textMuted}
                />
              </>
            )}
          </>
        ) : (
          <text content="No updates available" fg={colors.textMuted} />
        )}
        <box flexGrow={1} />
        <text
          content="↑↓ move  Space toggle  Enter confirm  a toggle all  Esc close"
          fg={colors.textDim}
        />
      </box>
    </box>
  );
}
