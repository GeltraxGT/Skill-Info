import { createMachineIndexHandler } from "@prototyperco/machine-mode/server";
import { SITE_URL } from "@/lib/get-llm-text";
import { getKnownMachineRoutes } from "@/lib/machine-content";

export const GET = createMachineIndexHandler({
  siteUrl: SITE_URL,
  machineBasePath: "/machine",
  getKnownRoutes: getKnownMachineRoutes,
  includeLegacyIndexes: ["/llms.txt", "/llms-full.txt", "/llms-components.txt"],
});
