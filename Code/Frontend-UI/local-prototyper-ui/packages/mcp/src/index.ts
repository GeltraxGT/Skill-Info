import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { register as registerListComponents } from "./tools/list-components.js";
import { register as registerGetComponent } from "./tools/get-component.js";
import { register as registerGetTheme } from "./tools/get-theme.js";
import { register as registerSearchDocs } from "./tools/search-docs.js";
import { register as registerGetInstallCommand } from "./tools/get-install-command.js";
import { register as registerGetUiCatalog } from "./tools/get-ui-catalog.js";
import { register as registerGetUiPrompt } from "./tools/get-ui-prompt.js";
import { register as registerValidateUiSpec } from "./tools/validate-ui-spec.js";
import { register as registerGetUiSchema } from "./tools/get-ui-schema.js";
import { register as registerGetUiHelpers } from "./tools/get-ui-helpers.js";
import { register as registerGenerateUiCode } from "./tools/generate-ui-code.js";
import { register as registerSuggestComponents } from "./tools/suggest-components.js";
import { register as registerDebugComponent } from "./tools/debug-component.js";
import { register as registerGetLocalComponents } from "./tools/get-local-components.js";
import { register as registerResolveDependencies } from "./tools/resolve-dependencies.js";
import { register as registerDesignCreate } from "./tools/design-create.js";
import { register as registerDesignUpdate } from "./tools/design-update.js";
import { register as registerDesignTheme } from "./tools/design-theme.js";
import { register as registerDesignGet } from "./tools/design-get.js";
import { register as registerDesignExport } from "./tools/design-export.js";
import { register as registerDesignList } from "./tools/design-list.js";
import { register as registerDesignClose } from "./tools/design-close.js";
import { register as registerDesignTemplates } from "./tools/design-templates.js";
import { register as registerDesignExtract } from "./tools/design-extract.js";
import { registerResources } from "./resources.js";
import { registerPrompts } from "./prompts.js";
import { stopBridge } from "./bridge/auto-start.js";
import { VERSION } from "./version.js";

// ---------------------------------------------------------------------------
// CLI Flags
// ---------------------------------------------------------------------------

const args = process.argv.slice(2);

if (args.includes("--preview-only")) {
  // Launch just the preview sidecar for debugging — no MCP server
  const { PreviewServer } = await import("./preview/server.js");
  const { getSessionsDir } = await import("./session/ipc.js");
  const sessionsDir = getSessionsDir();
  const port = parseInt(process.env.PROTOTYPER_PREVIEW_PORT || "4321", 10);
  const server = new PreviewServer({ sessionsDir, port });
  await server.start(port);
  console.log(`Prototyper preview server running at http://localhost:${port}`);
  console.log(`Sessions dir: ${sessionsDir}`);
  console.log("Press Ctrl+C to stop");
  // Keep the process alive — don't start MCP server
} else if (args.includes("--list-sessions")) {
  // List all design sessions on disk — no MCP server
  const { getSessionsDir, readSession, readActivePointer } =
    await import("./session/ipc.js");
  const fs = await import("node:fs");
  const sessionsDir = getSessionsDir();
  const activeId = readActivePointer(sessionsDir);

  let files: string[];
  try {
    files = fs.readdirSync(sessionsDir).filter((f) => f.endsWith(".json"));
  } catch {
    files = [];
  }

  if (files.length === 0) {
    console.log("No active design sessions.");
  } else {
    console.log(`Design sessions (${files.length}):`);
    console.log("\u2500".repeat(60));
    for (const file of files) {
      const id = file.replace(/\.json$/, "");
      const session = readSession(sessionsDir, id);
      if (session) {
        const active = session.id === activeId ? " \u2605 active" : "";
        const elements = Object.keys(session.spec.elements).length;
        console.log(`  ${session.name}${active}`);
        console.log(`    ID: ${session.id}`);
        console.log(
          `    Rev: ${session.revision} | Elements: ${elements} | Updated: ${session.updatedAt}`,
        );
        console.log("");
      }
    }
  }
  process.exit(0);
} else {
  // ---------------------------------------------------------------------------
  // MCP Server (default mode)
  // ---------------------------------------------------------------------------

  const server = new McpServer({
    name: "Prototyper UI",
    version: VERSION,
  });

  // Tools
  registerListComponents(server);
  registerGetComponent(server);
  registerGetTheme(server);
  registerSearchDocs(server);
  registerGetInstallCommand(server);
  registerGetUiCatalog(server);
  registerGetUiPrompt(server);
  registerValidateUiSpec(server);
  registerGetUiSchema(server);
  registerGetUiHelpers(server);
  registerGenerateUiCode(server);
  registerSuggestComponents(server);
  registerDebugComponent(server);
  registerGetLocalComponents(server);
  registerResolveDependencies(server);

  // Live Canvas tools
  registerDesignCreate(server);
  registerDesignUpdate(server);
  registerDesignTheme(server);
  registerDesignGet(server);
  registerDesignExport(server);
  registerDesignList(server);
  registerDesignClose(server);
  registerDesignTemplates(server);
  registerDesignExtract(server);

  // Resources
  registerResources(server);

  // Prompts
  registerPrompts(server);

  // ---------------------------------------------------------------------------
  // Start
  // ---------------------------------------------------------------------------

  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(`Prototyper UI MCP server v${VERSION} running on stdio`);

  // Clean up auto-started bridge process on exit
  process.on("exit", stopBridge);
  process.on("SIGINT", () => {
    stopBridge();
    process.exit(0);
  });
  process.on("SIGTERM", () => {
    stopBridge();
    process.exit(0);
  });
}
