import { useEffect, useMemo, useState } from "react";
import { useTheme } from "../context/theme.js";
import { useRoute } from "../context/route.js";
import { useRegistry } from "../context/registry.js";
import { useCommand } from "../context/command.js";
import { Logo } from "../ui/logo.js";
import {
  QUICK_ACTIONS,
  buildQuickActions,
  buildStatsText,
  buildNavCommands,
} from "./home-data.js";

// Re-export data for convenience
export {
  QUICK_ACTIONS,
  buildQuickActions,
  buildStatsText,
  buildNavCommands,
} from "./home-data.js";
export type { QuickActionDef } from "./home-data.js";

// ---------------------------------------------------------------------------
// QuickAction row
// ---------------------------------------------------------------------------

function QuickAction({
  actionKey,
  label,
  description,
  onActivate,
}: {
  actionKey: string;
  label: string;
  description: string;
  onActivate: () => void;
}) {
  const { colors } = useTheme();
  const [hovered, setHovered] = useState(false);
  return (
    <box
      flexDirection="row"
      gap={2}
      onMouseOver={() => setHovered(true)}
      onMouseOut={() => setHovered(false)}
      onMouseUp={() => onActivate()}
      backgroundColor={hovered ? colors.borderSubtle : undefined}
    >
      <text content={`[${actionKey}]`} fg={colors.primary} />
      <text
        content={label}
        fg={hovered ? colors.text : colors.text}
        attributes={hovered ? 1 : 0}
      />
      <text content={description} fg={colors.textDim} />
    </box>
  );
}

// ---------------------------------------------------------------------------
// HomeScreen
// ---------------------------------------------------------------------------

export function HomeScreen() {
  const { colors } = useTheme();
  const { navigate } = useRoute();
  const { components, loading } = useRegistry();
  const { register } = useCommand();

  // Build quick actions with dynamic component count
  const quickActions = useMemo(
    () => buildQuickActions(components.length),
    [components.length],
  );

  // Register navigation commands with keybinds
  useEffect(() => {
    return register(buildNavCommands(navigate));
  }, [register, navigate]);

  const statsText = buildStatsText(loading, components.length);

  return (
    <box flexDirection="column" flexGrow={1} alignItems="center">
      {/* Top spacer */}
      <box flexGrow={1} minHeight={0} />

      {/* Logo */}
      <box flexShrink={0}>
        <Logo />
      </box>

      <box height={1} />

      {/* Tagline */}
      <text
        content="Design-first React components. Terminal-first workflow."
        fg={colors.textMuted}
      />

      <box height={2} />

      {/* Quick actions */}
      <box flexDirection="column" maxWidth={50} gap={1} flexShrink={0}>
        <text content="Quick start:" fg={colors.text} />
        {quickActions.map((action) => (
          <QuickAction
            key={action.key}
            actionKey={action.key}
            label={action.label}
            description={action.description}
            onActivate={() => navigate({ type: action.routeType })}
          />
        ))}
      </box>

      <box height={2} />

      {/* Stats */}
      <text content={statsText} fg={colors.textDim} />

      {/* Bottom spacer */}
      <box flexGrow={1} minHeight={0} />
    </box>
  );
}
