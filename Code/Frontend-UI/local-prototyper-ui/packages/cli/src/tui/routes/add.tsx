import { useEffect, useMemo, useState } from "react";
import { useKeyboard } from "@opentui/react";

import { useTheme } from "../context/theme.js";
import { useRoute } from "../context/route.js";
import { useCommand } from "../context/command.js";
import { useDialog } from "../context/dialog.js";
import { useExit } from "../context/exit.js";

export function AddScreen() {
  const { colors } = useTheme();
  const { route } = useRoute();
  const { register } = useCommand();
  const { hasDialog } = useDialog();
  const { exit } = useExit();

  const items = route.type === "add" ? route.items : [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  useEffect(() => {
    return register([
      {
        title: "Close add picker",
        value: "add.close",
        keybind: "escape",
        category: "Navigation",
        onSelect: () => exit(),
      },
    ]);
  }, [register, exit]);

  const current = items[selectedIndex];
  const selectedNames = useMemo(() => [...selected], [selected]);
  const installedCount = useMemo(
    () => items.filter((item) => item.installed).length,
    [items],
  );

  function toggleCurrent() {
    if (!current) return;
    setSelected((existing) => {
      const next = new Set(existing);
      if (next.has(current.name)) {
        next.delete(current.name);
      } else {
        next.add(current.name);
      }
      return next;
    });
  }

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
    if (evt.name === "space") {
      toggleCurrent();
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
          content="Select components to add"
          fg={colors.text}
          attributes={1}
        />
        <text
          content={`${items.length} available  •  ${installedCount} installed  •  ${selectedNames.length} selected`}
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
                {item.installed && (
                  <text content="installed" fg={colors.warning} />
                )}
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
                content={current.installed ? "installed" : "available"}
                fg={current.installed ? colors.warning : colors.success}
              />
            </box>
            <box height={1} />
            <text
              content={current.description || "No description available"}
              fg={colors.textMuted}
            />
            <box height={1} />
            <text
              content={
                current.installed
                  ? "This component already exists in the project."
                  : "This component will be added to the project."
              }
              fg={current.installed ? colors.warning : colors.textDim}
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
          <text content="No components available" fg={colors.textMuted} />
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
