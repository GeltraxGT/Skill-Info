import { useEffect, useMemo, useState } from "react";
import { useKeyboard } from "@opentui/react";

import { useTheme } from "../context/theme.js";
import { useRoute } from "../context/route.js";
import { useCommand } from "../context/command.js";
import { useDialog } from "../context/dialog.js";
import { useExit } from "../context/exit.js";

export function SuggestScreen() {
  const { colors } = useTheme();
  const { route } = useRoute();
  const { register } = useCommand();
  const { hasDialog } = useDialog();
  const { exit } = useExit();
  const items = useMemo(
    () =>
      route.type === "suggest"
        ? [...route.items].sort((a, b) => b.files.length - a.files.length)
        : [],
    [route],
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  useEffect(() => {
    return register([
      {
        title: "Close suggestions",
        value: "suggest.close",
        keybind: "escape",
        category: "Navigation",
        onSelect: () => exit(),
      },
    ]);
  }, [register, exit]);

  const current = items[selectedIndex];
  const selectedNames = useMemo(() => [...selected], [selected]);
  const installPreview =
    selectedNames.length > 0
      ? `bunx @prototyperco/cli add ${selectedNames.join(" ")}`
      : current
        ? `bunx @prototyperco/cli add ${current.component}`
        : "";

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
        if (next.has(current.component)) next.delete(current.component);
        else next.add(current.component);
        return next;
      });
      return;
    }
    if (evt.name === "a") {
      setSelected(
        selected.size === items.length
          ? new Set()
          : new Set(items.map((item) => item.component)),
      );
      return;
    }
    if (evt.name === "return") {
      const result =
        selectedNames.length > 0
          ? selectedNames
          : current
            ? [current.component]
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
        <text content="Suggested components" fg={colors.text} attributes={1} />
        <text
          content={`${items.length} suggestions  •  ${selectedNames.length} selected`}
          fg={colors.textDim}
        />
        <box height={1} />
        <scrollbox flexGrow={1}>
          {items.map((item, index) => {
            const isActive = index === selectedIndex;
            const isSelected = selected.has(item.component);
            return (
              <box
                key={item.component}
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
                <text content={item.component} fg={colors.text} />
                <text
                  content={`${item.files.length} files`}
                  fg={colors.textDim}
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
            <text content={current.component} fg={colors.text} attributes={1} />
            <box height={1} />
            <text content={current.reason} fg={colors.textMuted} />
            <box height={1} />
            <text
              content={`Matched in ${current.files.length} file${current.files.length === 1 ? "" : "s"}`}
              fg={colors.textDim}
            />
            <text
              content={
                current.files.length >= 5
                  ? "Priority: high"
                  : current.files.length >= 2
                    ? "Priority: medium"
                    : "Priority: low"
              }
              fg={
                current.files.length >= 5
                  ? colors.warning
                  : current.files.length >= 2
                    ? colors.info
                    : colors.textDim
              }
            />
            <box height={1} />
            <scrollbox flexGrow={1}>
              {current.files.map((file: string) => (
                <text key={file} content={file} fg={colors.textMuted} />
              ))}
            </scrollbox>
          </>
        ) : (
          <text content="No suggestions available" fg={colors.textMuted} />
        )}
        <box flexShrink={0}>
          <text
            content={installPreview || "No install selection"}
            fg={colors.textMuted}
          />
          <text
            content="↑↓ move  Space toggle  Enter confirm  a toggle all  Esc close"
            fg={colors.textDim}
          />
        </box>
      </box>
    </box>
  );
}
