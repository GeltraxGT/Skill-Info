#!/usr/bin/env bash
set -e

SKILL_NAME="${1:-prototyper-ui}"
BASE_URL="${PROTOTYPER_UI_BASE_URL:-https://prototyper-ui.com}"

# Per-skill file lists and URL prefixes
# prototyper-ui: legacy flat path (/skill/SKILL.md) + scripts
# All others: per-skill path (/skill/{name}/SKILL.md), no scripts
case "$SKILL_NAME" in
  prototyper-ui)
    SKILL_PREFIX="skill"
    SKILL_FILES=("SKILL.md" "scripts/list.mjs" "scripts/docs.mjs" "scripts/source.mjs" "scripts/theme.mjs")
    HAS_SCRIPTS=true
    ;;
  animate-ui|create-component|build-primitive)
    SKILL_PREFIX="skill/$SKILL_NAME"
    SKILL_FILES=("SKILL.md")
    HAS_SCRIPTS=false
    ;;
  *)
    echo "Unknown skill: $SKILL_NAME" >&2
    echo "Available skills: prototyper-ui, animate-ui, create-component, build-primitive" >&2
    exit 1
    ;;
esac

install_to() {
  local dir="$1"
  if [ "$HAS_SCRIPTS" = true ]; then
    mkdir -p "$dir/scripts"
  else
    mkdir -p "$dir"
  fi
  for file in "${SKILL_FILES[@]}"; do
    if ! curl -fsSL "$BASE_URL/$SKILL_PREFIX/$file" -o "$dir/$file"; then
      echo "  Warning: failed to download $file" >&2
    elif [[ "$file" == *.mjs ]]; then
      chmod +x "$dir/$file"
    fi
  done
  echo "  ✓ Installed to $dir"
}

installed=0

# Claude Code
if command -v claude &>/dev/null || [ -d "$HOME/.claude" ]; then
  echo "Installing $SKILL_NAME for Claude Code..."
  install_to "$HOME/.claude/skills/$SKILL_NAME"
  installed=$((installed + 1))
fi

# Cursor
if command -v cursor &>/dev/null || [ -d "$HOME/.cursor" ]; then
  echo "Installing $SKILL_NAME for Cursor..."
  install_to "$HOME/.cursor/skills/$SKILL_NAME"
  installed=$((installed + 1))
fi

# OpenCode
if command -v opencode &>/dev/null || [ -d "$HOME/.config/opencode" ]; then
  echo "Installing $SKILL_NAME for OpenCode..."
  install_to "$HOME/.config/opencode/skill/$SKILL_NAME"
  installed=$((installed + 1))
fi

# Codex CLI
CODEX_HOME="${CODEX_HOME:-$HOME/.codex}"
if command -v codex &>/dev/null || [ -d "$CODEX_HOME" ]; then
  echo "Installing $SKILL_NAME for Codex CLI..."
  install_to "$CODEX_HOME/skills/$SKILL_NAME"
  installed=$((installed + 1))
fi

# Gemini CLI
if command -v gemini &>/dev/null || [ -d "$HOME/.gemini" ]; then
  echo "Installing $SKILL_NAME for Gemini CLI..."
  install_to "$HOME/.gemini/skills/$SKILL_NAME"
  installed=$((installed + 1))
fi

# Google Antigravity
if [ -d "$HOME/.gemini/antigravity" ]; then
  echo "Installing $SKILL_NAME for Google Antigravity..."
  install_to "$HOME/.gemini/antigravity/global_skills/$SKILL_NAME"
  install_to "$HOME/.gemini/antigravity/skills/$SKILL_NAME"
  installed=$((installed + 1))
fi

if [ $installed -eq 0 ]; then
  echo "No supported AI tools detected." >&2
  echo "Supported: Claude Code, Cursor, OpenCode, Codex CLI, Gemini CLI, Google Antigravity" >&2
  exit 1
fi

echo ""
echo "Done! $SKILL_NAME skill installed to $installed tool(s)."

echo ""
echo "Skills and MCP are configured separately."
echo "For Gemini CLI MCP, add npx -y @prototyperco/mcp@latest to .gemini/settings.json and run /mcp refresh."

if [ "$HAS_SCRIPTS" = true ]; then
  echo ""
  echo "Usage:"
  echo "  node scripts/docs.mjs button    # Get button component docs"
  echo "  node scripts/list.mjs           # List all components"
  echo "  node scripts/theme.mjs          # Get design tokens"
fi
