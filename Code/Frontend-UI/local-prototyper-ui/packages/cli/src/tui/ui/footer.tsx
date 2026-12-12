import { useState } from "react";

import { useTheme } from "../context/theme.js";
import { useRoute, type Route } from "../context/route.js";
import { useExit } from "../context/exit.js";

const NAV_ITEMS: { key: string; label: string; route: Route }[] = [
  { key: "1", label: "Home", route: { type: "home" } },
  { key: "2", label: "Browse", route: { type: "browse" } },
  { key: "3", label: "Health", route: { type: "health" } },
  { key: "4", label: "Theme", route: { type: "theme" } },
  { key: "5", label: "Compose", route: { type: "compose" } },
  { key: "6", label: "Create", route: { type: "create" } },
  { key: "7", label: "Settings", route: { type: "settings" } },
];

export function Footer() {
  const { colors } = useTheme();
  const { route, navigate } = useRoute();
  const { exit } = useExit();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [quitHovered, setQuitHovered] = useState(false);

  return (
    <box
      flexShrink={0}
      flexDirection="row"
      paddingLeft={2}
      paddingRight={2}
      gap={1}
    >
      {NAV_ITEMS.map((item, idx) => {
        const isActive = route.type === item.route.type;
        const isHovered = idx === hoveredIndex;
        return (
          <box
            key={item.key}
            onMouseOver={() => setHoveredIndex(idx)}
            onMouseOut={() => setHoveredIndex(null)}
            onMouseUp={() => navigate(item.route)}
            paddingLeft={1}
            paddingRight={1}
            backgroundColor={
              isHovered && !isActive ? colors.borderSubtle : undefined
            }
          >
            <text
              content={`${item.key} ${item.label}`}
              fg={
                isActive
                  ? colors.primary
                  : isHovered
                    ? colors.text
                    : colors.textDim
              }
            />
          </box>
        );
      })}
      <box flexGrow={1} />
      <box
        onMouseOver={() => setQuitHovered(true)}
        onMouseOut={() => setQuitHovered(false)}
        onMouseUp={() => exit()}
        paddingLeft={1}
        paddingRight={1}
        backgroundColor={quitHovered ? colors.borderSubtle : undefined}
      >
        <text
          content="q Quit"
          fg={quitHovered ? colors.text : colors.textDim}
        />
      </box>
    </box>
  );
}
