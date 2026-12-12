import { useEffect, useState } from "react";
import { useKeyboard } from "@opentui/react";

import { useTheme } from "../context/theme.js";
import { useRoute } from "../context/route.js";
import { useCommand } from "../context/command.js";
import { useDialog } from "../context/dialog.js";
import { useExit } from "../context/exit.js";
import { useToast } from "../ui/toast.js";
import { copyTextToClipboard } from "../clipboard.js";

function buildPropsText(item: any): string {
  const lines: string[] = [];
  if (Object.keys(item.variants).length > 0) {
    lines.push("Variants:");
    for (const [key, values] of Object.entries(item.variants)) {
      lines.push(`  ${key}: ${(values as string[]).join(" | ")}`);
    }
    lines.push("");
  }
  if (item.props.length > 0) {
    lines.push("Props:");
    for (const prop of item.props) {
      const description = prop.description ? ` — ${prop.description}` : "";
      lines.push(`  ${prop.name}: ${prop.type}${description}`);
    }
    lines.push("");
  }
  if (item.events.length > 0) {
    lines.push(`Events: ${item.events.join(", ")}`);
    lines.push("");
  }
  if (item.exports.length > 0) {
    lines.push(`Exports: ${item.exports.join(", ")}`);
    lines.push("");
  }
  lines.push(`Import: ${item.importPath}`);
  return lines.join("\n");
}

export function PropsScreen() {
  const { colors } = useTheme();
  const { route } = useRoute();
  const { register } = useCommand();
  const { hasDialog } = useDialog();
  const { exit } = useExit();
  const toast = useToast();
  const items = route.type === "props" ? route.items : [];
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    return register([
      {
        title: "Close props",
        value: "props.close",
        keybind: "escape",
        category: "Navigation",
        onSelect: () => exit(),
      },
    ]);
  }, [register, exit]);

  const current = items[selectedIndex];

  useKeyboard((evt: any) => {
    if (hasDialog) return;
    if (evt.name === "left") {
      setSelectedIndex((index) =>
        items.length === 0 ? 0 : (index - 1 + items.length) % items.length,
      );
      return;
    }
    if (evt.name === "right" || evt.name === "tab") {
      setSelectedIndex((index) =>
        items.length === 0 ? 0 : (index + 1) % items.length,
      );
      return;
    }
    if (evt.name === "c" && current) {
      if (copyTextToClipboard(current.importPath)) {
        toast.success(`Copied import for ${current.displayName}`);
      } else {
        toast.show({
          message: `Import path: ${current.importPath}`,
          variant: "info",
          duration: 5000,
        });
      }
    }
  });

  return (
    <box flexDirection="column" flexGrow={1} paddingLeft={1} paddingRight={1}>
      {items.length > 1 && (
        <box flexShrink={0} flexDirection="row" gap={1} paddingBottom={1}>
          {items.map((item, index) => (
            <text
              key={item.name}
              content={
                index === selectedIndex
                  ? `[${item.displayName}]`
                  : ` ${item.displayName} `
              }
              fg={index === selectedIndex ? colors.primary : colors.textDim}
            />
          ))}
        </box>
      )}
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
            <text
              content={current.displayName}
              fg={colors.text}
              attributes={1}
            />
            <box height={1} />
            <scrollbox flexGrow={1}>
              <text content={buildPropsText(current)} fg={colors.textMuted} />
            </scrollbox>
          </>
        ) : (
          <text content="No props data available" fg={colors.textMuted} />
        )}
      </box>
      <box flexShrink={0} paddingTop={1}>
        <text
          content="Tab/→ next  ← previous  c copy import  Esc close"
          fg={colors.textDim}
        />
      </box>
    </box>
  );
}
