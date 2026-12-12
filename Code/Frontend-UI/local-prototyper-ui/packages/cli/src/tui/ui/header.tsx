import { useState } from "react";

import { useRoute, type Route } from "../context/route.js";
import { useTheme } from "../context/theme.js";
import { useCommand } from "../context/command.js";

const ROUTE_NAMES: Record<Route["type"], string> = {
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

export function Header() {
  const { route } = useRoute();
  const { colors } = useTheme();
  const { show: showCommandPalette } = useCommand();
  const [ctrlKHovered, setCtrlKHovered] = useState(false);

  return (
    <box
      flexShrink={0}
      flexDirection="row"
      paddingLeft={2}
      paddingRight={2}
      gap={2}
    >
      <text content={"\u25C6 Prototyper UI"} fg={colors.primary} />
      <text
        content={`\u2014 ${ROUTE_NAMES[route.type] ?? route.type}`}
        fg={colors.textMuted}
      />
      <box flexGrow={1} />
      <box
        onMouseOver={() => setCtrlKHovered(true)}
        onMouseOut={() => setCtrlKHovered(false)}
        onMouseUp={() => showCommandPalette()}
        backgroundColor={ctrlKHovered ? colors.borderSubtle : undefined}
      >
        <text
          content="Ctrl+K"
          fg={ctrlKHovered ? colors.text : colors.textDim}
        />
      </box>
    </box>
  );
}
