import { useEffect, useState } from "react";
import { useKeyboard } from "@opentui/react";

import { pascalCase } from "../helpers.js";
import { useTheme } from "../context/theme.js";
import { useRoute } from "../context/route.js";
import { useCommand } from "../context/command.js";
import { useDialog } from "../context/dialog.js";
import { useExit } from "../context/exit.js";
import { useToast } from "../ui/toast.js";
import { copyTextToClipboard } from "../clipboard.js";

function buildInspectText(item: any): string {
  const lines = [
    item.description,
    "",
    `Category: ${item.category}`,
    `Installed: ${item.installed ? "yes" : "no"}`,
    `Customized: ${item.customized ? "yes" : "no"}`,
    "",
  ];

  if (Object.keys(item.variants).length > 0) {
    lines.push("Variants:");
    for (const [key, values] of Object.entries(item.variants)) {
      lines.push(`  ${key}: ${(values as string[]).join(" | ")}`);
    }
    lines.push("");
  }

  if (item.exports.length > 0) {
    lines.push(`Exports: ${item.exports.join(", ")}`);
    lines.push("");
  }

  if (item.tokenDependencies.length > 0) {
    lines.push("Token dependencies:");
    for (const token of item.tokenDependencies) {
      lines.push(`  ${token}`);
    }
    lines.push("");
  }

  if (item.baseUiPrimitive) {
    lines.push(`Base UI: ${item.baseUiPrimitive}`);
  }
  if (item.registryDependencies.length > 0) {
    lines.push(`Dependencies: ${item.registryDependencies.join(", ")}`);
  }
  if (item.usedBy.length > 0) {
    lines.push(`Used by: ${item.usedBy.join(", ")}`);
  }
  lines.push("");
  lines.push(`Import: ${item.importPath}`);

  return lines.filter(Boolean).join("\n");
}

export function InspectScreen() {
  const { colors } = useTheme();
  const { route } = useRoute();
  const { register } = useCommand();
  const { hasDialog } = useDialog();
  const { exit } = useExit();
  const toast = useToast();
  const items = route.type === "inspect" ? route.items : [];
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    return register([
      {
        title: "Close inspect",
        value: "inspect.close",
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
        toast.success(`Copied import for ${current.name}`);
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
                  ? `[${pascalCase(item.name)}]`
                  : ` ${pascalCase(item.name)} `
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
            <box flexDirection="row" gap={2}>
              <text
                content={pascalCase(current.name)}
                fg={colors.text}
                attributes={1}
              />
              <text
                content={current.installed ? "installed" : "registry"}
                fg={current.installed ? colors.success : colors.info}
              />
              {current.customized && (
                <text content="customized" fg={colors.warning} />
              )}
            </box>
            <box height={1} />
            <scrollbox flexGrow={1}>
              <text content={buildInspectText(current)} fg={colors.textMuted} />
            </scrollbox>
          </>
        ) : (
          <text content="No inspect data available" fg={colors.textMuted} />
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
