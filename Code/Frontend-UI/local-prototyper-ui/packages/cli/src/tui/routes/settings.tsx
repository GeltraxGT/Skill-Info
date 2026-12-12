/**
 * React TUI Settings Screen — configuration viewer.
 *
 * Layout (single column, scrollable):
 * - Section: Project — config file, components dir, CSS file, package manager
 * - Section: Components — installed count, customized count, last update
 * - Section: AI Tooling — MCP, skills, compose status
 * - Footer: r Refresh  Esc Back
 */

import { useState, useEffect, useCallback } from "react";
import { useKeyboard } from "@opentui/react";

import { useTheme } from "../context/theme.js";
import { useRoute } from "../context/route.js";
import { useCommand } from "../context/command.js";
import { useDialog } from "../context/dialog.js";
import { useToast } from "../ui/toast.js";
import { loadConfig } from "../../config.js";
import { readManifest } from "../../manifest.js";
import { configureAITooling } from "../../ai-setup.js";
import { installAllSkills } from "../../skills.js";
import { buildSections, type SettingsSection } from "./settings-data.js";
import { openExternal } from "../../open-external.js";

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function SectionPanel({ section }: { section: SettingsSection }) {
  const { colors } = useTheme();

  return (
    <box
      flexDirection="column"
      border
      borderStyle="rounded"
      borderColor={colors.borderSubtle}
      paddingLeft={1}
      paddingRight={1}
    >
      <box flexShrink={0} paddingBottom={1}>
        <text content={section.title} fg={colors.text} attributes={1} />
      </box>
      <box flexDirection="column" gap={0}>
        {section.entries.map((entry) => (
          <box key={entry.label} flexDirection="row" gap={1}>
            <text content={`${entry.label}:`} fg={colors.textMuted} />
            <text content={entry.value} fg={colors.text} />
          </box>
        ))}
      </box>
    </box>
  );
}

// ---------------------------------------------------------------------------
// SettingsScreen
// ---------------------------------------------------------------------------

export function SettingsScreen() {
  const { colors } = useTheme();
  const { navigate } = useRoute();
  const { register } = useCommand();
  const { hasDialog } = useDialog();
  const toast = useToast();

  const [sections, setSections] = useState<SettingsSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshHovered, setRefreshHovered] = useState(false);
  const [mcpHovered, setMcpHovered] = useState(false);
  const [skillsHovered, setSkillsHovered] = useState(false);
  const [designHovered, setDesignHovered] = useState(false);

  const loadSettings = useCallback(() => {
    setLoading(true);
    try {
      const cwd = process.cwd();
      const config = loadConfig(cwd);
      const manifest = readManifest(cwd);
      setSections(buildSections(config, manifest, cwd));
    } catch {
      setSections([]);
    }
    setLoading(false);
  }, []);

  const runSetup = useCallback(async () => {
    const result = await configureAITooling(process.cwd());
    const configuredMcp = result.mcp.filter((tool) => tool.configured);
    const syncedSkills = result.skills.filter((skill) => skill.downloaded > 0);

    if (configuredMcp.length === 0 && syncedSkills.length === 0) {
      toast.show({
        message: "No supported AI tools or skill targets detected",
        variant: "warning",
      });
      return;
    }

    const parts: string[] = [];
    if (configuredMcp.length > 0) {
      parts.push(`MCP: ${configuredMcp.map((tool) => tool.name).join(", ")}`);
    }
    if (syncedSkills.length > 0) {
      parts.push(
        `Skills: ${syncedSkills.map((skill) => skill.name).join(", ")}`,
      );
    }

    toast.success(parts.join(" | "));
    loadSettings();
  }, [toast, loadSettings]);

  const syncSkills = useCallback(async () => {
    const results = await installAllSkills();
    if (results.length === 0) {
      toast.show({
        message: "No skill targets detected",
        variant: "warning",
      });
      return;
    }

    const installed = results.filter((result) => result.downloaded > 0);
    if (installed.length === 0) {
      toast.show({ message: "Skill sync failed", variant: "error" });
      return;
    }

    toast.success(
      `Synced skills for ${installed.map((result) => result.name).join(", ")}`,
    );
    loadSettings();
  }, [toast, loadSettings]);

  const openDesignApp = useCallback(() => {
    const url = `${process.env.PROTOTYPER_PREVIEW_BASE_URL || "https://prototyper-ui.com"}/design`;
    if (openExternal(url)) {
      toast.success("Opened design app");
    } else {
      toast.show({
        message: `Design app: ${url}`,
        variant: "info",
        duration: 5000,
      });
    }
  }, [toast]);

  // Load on mount
  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  // Register commands
  useEffect(() => {
    return register([
      {
        title: "Back to home",
        value: "settings.back",
        keybind: "escape",
        category: "Navigation",
        onSelect: () => navigate({ type: "home" }),
      },
    ]);
  }, [register, navigate]);

  // Keyboard
  useKeyboard((evt: any) => {
    if (hasDialog) return;

    if (evt.name === "r") {
      loadSettings();
    }
    if (evt.name === "m") {
      void runSetup();
    }
    if (evt.name === "k") {
      void syncSkills();
    }
    if (evt.name === "d") {
      openDesignApp();
    }
  });

  if (loading) {
    return (
      <box flexGrow={1} alignItems="center" justifyContent="center">
        <text content="Loading settings..." fg={colors.textMuted} />
      </box>
    );
  }

  return (
    <box flexDirection="column" flexGrow={1} paddingLeft={1} paddingRight={1}>
      {/* Title bar */}
      <box flexShrink={0} flexDirection="row" gap={2} paddingBottom={1}>
        <text content="Settings" fg={colors.text} attributes={1} />
        <text content={`${sections.length} sections`} fg={colors.textMuted} />
      </box>

      {/* Section panels */}
      <scrollbox flexGrow={1}>
        <box flexDirection="column" gap={1}>
          {sections.map((section) => (
            <SectionPanel key={section.title} section={section} />
          ))}
        </box>
      </scrollbox>

      {/* Actions footer */}
      <box flexShrink={0} flexDirection="row" gap={3} paddingTop={1}>
        <box
          onMouseOver={() => setRefreshHovered(true)}
          onMouseOut={() => setRefreshHovered(false)}
          onMouseUp={() => loadSettings()}
          backgroundColor={refreshHovered ? colors.borderSubtle : undefined}
        >
          <text
            content="r Refresh"
            fg={refreshHovered ? colors.text : colors.textDim}
          />
        </box>
        <box
          onMouseOver={() => setMcpHovered(true)}
          onMouseOut={() => setMcpHovered(false)}
          onMouseUp={() => void runSetup()}
          backgroundColor={mcpHovered ? colors.borderSubtle : undefined}
        >
          <text
            content="m AI setup"
            fg={mcpHovered ? colors.text : colors.textDim}
          />
        </box>
        <box
          onMouseOver={() => setSkillsHovered(true)}
          onMouseOut={() => setSkillsHovered(false)}
          onMouseUp={() => void syncSkills()}
          backgroundColor={skillsHovered ? colors.borderSubtle : undefined}
        >
          <text
            content="k Sync skills"
            fg={skillsHovered ? colors.text : colors.textDim}
          />
        </box>
        <box
          onMouseOver={() => setDesignHovered(true)}
          onMouseOut={() => setDesignHovered(false)}
          onMouseUp={() => openDesignApp()}
          backgroundColor={designHovered ? colors.borderSubtle : undefined}
        >
          <text
            content="d Design app"
            fg={designHovered ? colors.text : colors.textDim}
          />
        </box>
        <text content="Esc Back" fg={colors.textDim} />
      </box>
    </box>
  );
}
