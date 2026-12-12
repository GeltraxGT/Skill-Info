export function buildAgentPrompt(sessionUrl: string | null) {
  if (sessionUrl) {
    return `Install Prototyper UI and join my Live Canvas.

Prototyper UI is a component library with a Live Canvas — a shared browser preview powered by Yjs. No local servers needed.

Read https://prototyper-ui.com/agent-setup.txt and install Prototyper UI for this agent.
If you cannot fetch that URL, use the inline install below.

Claude Code:
claude mcp add prototyper-ui -- npx -y @prototyperco/mcp@latest

Claude Desktop / Cursor / VS Code / Codex:
Add to your MCP config: { "command": "npx", "args": ["-y", "@prototyperco/mcp@latest"] }

After install, call list_components to verify the MCP server is working.

I already have a Live Canvas session open. Join it by calling:
design_get with previewUrl: ${sessionUrl}

Then start building UI in that session using design_update.`;
  }

  return `Install Prototyper UI for me.

Prototyper UI is a component library with a Live Canvas — a shared browser preview powered by Yjs. No local servers needed.

Read https://prototyper-ui.com/agent-setup.txt and install Prototyper UI for this agent.
If you cannot fetch that URL, use the inline install below.

Claude Code:
claude mcp add prototyper-ui -- npx -y @prototyperco/mcp@latest

Claude Desktop / Cursor / VS Code / Codex:
Add to your MCP config: { "command": "npx", "args": ["-y", "@prototyperco/mcp@latest"] }

After install, call list_components to verify, then call design_create to open the Live Canvas.

If this workspace needs component setup, run: bunx @prototyperco/cli setup`;
}
