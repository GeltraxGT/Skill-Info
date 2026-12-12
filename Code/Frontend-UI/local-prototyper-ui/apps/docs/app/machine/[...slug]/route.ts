import { createMachineRouteHandler } from "@prototyperco/machine-mode/server";
import { SITE_URL } from "@/lib/get-llm-text";
import { resolveMachineDocByPathname } from "@/lib/machine-content";

export const GET = createMachineRouteHandler({
  resolveDoc: resolveMachineDocByPathname,
  siteUrl: SITE_URL,
  machineIndexPath: "/machine.txt",
  llmsIndexPath: "/llms.txt",
});
