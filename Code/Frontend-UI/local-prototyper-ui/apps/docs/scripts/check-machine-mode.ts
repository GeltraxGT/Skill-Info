import {
  buildMachineIndexText,
  getKnownMachineRoutes,
  resolveMachineDocByPathname,
} from "../lib/machine-content";
import { getLLMComponentText } from "../lib/get-llm-text";
import {
  parseMachineRenderMode,
  parseMachineViewMode,
} from "../lib/machine-view";

function assert(condition: unknown, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}

function run(): void {
  assert(
    parseMachineViewMode("machine") === "machine",
    "Expected machine view mode parser to accept machine",
  );
  assert(
    parseMachineViewMode("human") === "human",
    "Expected machine view mode parser to accept human",
  );
  assert(
    parseMachineViewMode("invalid") === null,
    "Expected machine view mode parser to reject invalid values",
  );
  assert(
    parseMachineRenderMode("raw") === "raw",
    "Expected render mode parser to accept raw",
  );
  assert(
    parseMachineRenderMode("rendered") === "rendered",
    "Expected render mode parser to accept rendered",
  );
  assert(
    parseMachineRenderMode("foo") === null,
    "Expected render mode parser to reject invalid values",
  );

  const docsButton = resolveMachineDocByPathname("/docs/components/button");
  const llmsButton = getLLMComponentText("button");
  assert(
    docsButton.content === llmsButton,
    "Docs parity failed for /docs/components/button",
  );

  const curatedPaths = ["/", "/gallery", "/design", "/skills"];
  for (const pathname of curatedPaths) {
    const doc = resolveMachineDocByPathname(pathname);
    assert(
      doc.contentType === "curated",
      `Expected curated content for ${pathname}`,
    );
    assert(
      doc.content.length > 0,
      `Expected non-empty content for ${pathname}`,
    );
  }

  const skillRoutes = getKnownMachineRoutes().filter((route) =>
    route.startsWith("/skills/"),
  );
  assert(
    skillRoutes.length > 0,
    "Expected at least one curated skill machine route",
  );

  for (const route of skillRoutes) {
    const doc = resolveMachineDocByPathname(route);
    assert(
      doc.contentType === "curated",
      `Expected curated content for ${route}`,
    );
    assert(doc.content.length > 0, `Expected non-empty content for ${route}`);
  }

  const fallbackDoc = resolveMachineDocByPathname("/this-route-does-not-exist");
  assert(
    fallbackDoc.contentType === "fallback",
    "Expected fallback content for unknown route",
  );
  assert(
    fallbackDoc.content.includes("Machine Content Not Available"),
    "Fallback content missing expected heading",
  );

  const machineIndex = buildMachineIndexText();
  for (const pathname of curatedPaths) {
    assert(
      machineIndex.includes(pathname),
      `machine.txt index missing curated route: ${pathname}`,
    );
  }
  assert(
    machineIndex.includes("format=rendered") &&
      machineIndex.includes("format=raw"),
    "machine.txt index missing format URL contract",
  );

  console.log("Machine mode checks passed");
}

run();
