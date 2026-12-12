import {
  machineSegmentsToWebsitePathname,
  normalizeMachineBasePath,
  normalizeWebsitePathname,
  toMachineEndpointPath,
} from "../shared/pathname";
import type {
  MachineDoc,
  MachineIndexHandlerOptions,
  MachineRouteHandlerOptions,
} from "./types";

const DEFAULT_CACHE_CONTROL =
  "public, s-maxage=3600, stale-while-revalidate=86400";

function toAbsoluteUrl(pathname: string, siteUrl?: string): string {
  const normalized = normalizeWebsitePathname(pathname);
  if (!siteUrl) return normalized;
  return `${siteUrl.replace(/\/$/, "")}${normalized}`;
}

export function createFallbackMachineDoc(
  pathname: string,
  options?: {
    siteUrl?: string;
    machineIndexPath?: string;
    llmsIndexPath?: string;
  },
): MachineDoc {
  const normalized = normalizeWebsitePathname(pathname);
  const machineIndexPath = options?.machineIndexPath ?? "/machine.txt";
  const llmsIndexPath = options?.llmsIndexPath ?? "/llms.txt";
  const content = [
    "# Machine Content Not Available",
    "",
    `No machine content is available for \`${normalized}\`.`,
    "",
    "## Next Steps",
    `- Human page: ${toAbsoluteUrl(normalized, options?.siteUrl)}`,
    `- Machine index: ${toAbsoluteUrl(machineIndexPath, options?.siteUrl)}`,
    `- Docs LLM index: ${toAbsoluteUrl(llmsIndexPath, options?.siteUrl)}`,
  ].join("\n");

  return {
    pathname: normalized,
    title: "Machine Content Not Available",
    sourceUrl: toAbsoluteUrl(normalized, options?.siteUrl),
    content,
    contentType: "fallback",
    generatedAt: new Date().toISOString(),
  };
}

export function createMachineRouteHandler(options: MachineRouteHandlerOptions) {
  return async function GET(
    _request: Request,
    context: { params: Promise<{ slug?: string[] }> | { slug?: string[] } },
  ): Promise<Response> {
    const params = await context.params;
    const slug = params.slug ?? [];
    const pathname = machineSegmentsToWebsitePathname(slug);

    const resolvedDoc = await options.resolveDoc(pathname);
    const doc =
      resolvedDoc ??
      (options.fallbackResolver
        ? options.fallbackResolver(pathname)
        : createFallbackMachineDoc(pathname, {
            siteUrl: options.siteUrl,
            machineIndexPath: options.machineIndexPath,
            llmsIndexPath: options.llmsIndexPath,
          }));

    return new Response(doc.content, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": options.cacheControl ?? DEFAULT_CACHE_CONTROL,
        "X-Machine-Pathname": doc.pathname,
        "X-Machine-Title": doc.title,
        "X-Machine-Source-Url": doc.sourceUrl,
        "X-Machine-Content-Type": doc.contentType,
        "X-Machine-Generated-At": doc.generatedAt,
      },
    });
  };
}

export async function buildMachineIndexText(
  options: Omit<
    MachineIndexHandlerOptions,
    "cacheControl" | "buildIndexText"
  > = {},
): Promise<string> {
  const machineBasePath = normalizeMachineBasePath(
    options.machineBasePath ?? "/machine",
  );
  const viewQueryParam = options.viewQueryParam ?? "view";
  const formatQueryParam = options.formatQueryParam ?? "format";
  const siteUrl = options.siteUrl?.replace(/\/$/, "");

  const toDisplayUrl = (pathname: string) => {
    if (!siteUrl) return pathname;
    return `${siteUrl}${pathname}`;
  };

  const knownRoutes = options.getKnownRoutes
    ? await options.getKnownRoutes()
    : [];
  const legacyIndexes = options.includeLegacyIndexes ?? ["/llms.txt"];

  const lines = [
    "# Machine Mode Index",
    "",
    "> Full-page machine endpoint index.",
    "",
    "## URL Contract",
    `- Human mode: ${toDisplayUrl("/<path>")}`,
    `- Machine mode: ${toDisplayUrl(`/<path>?${viewQueryParam}=machine`)}`,
    `- Rendered mode: ${toDisplayUrl(`/<path>?${viewQueryParam}=machine&${formatQueryParam}=rendered`)}`,
    `- Raw mode: ${toDisplayUrl(`/<path>?${viewQueryParam}=machine&${formatQueryParam}=raw`)}`,
    "",
    "## Raw Machine Endpoint",
    `- Format: ${toDisplayUrl(`${machineBasePath}/<pathname>`)}`,
    `- Root path: ${toDisplayUrl(`${machineBasePath}/index`)}`,
  ];

  if (knownRoutes.length > 0) {
    lines.push("", "## Route Coverage");
    for (const route of knownRoutes) {
      lines.push(
        `- ${route} -> ${toDisplayUrl(toMachineEndpointPath(route, machineBasePath))}`,
      );
    }
  }

  if (legacyIndexes.length > 0) {
    lines.push("", "## Existing LLM Endpoints");
    for (const legacyPath of legacyIndexes) {
      lines.push(`- ${toDisplayUrl(legacyPath)}`);
    }
  }

  return lines.join("\n");
}

export function createMachineIndexHandler(
  options: MachineIndexHandlerOptions = {},
) {
  return async function GET(): Promise<Response> {
    const text = options.buildIndexText
      ? await options.buildIndexText()
      : await buildMachineIndexText(options);

    return new Response(text, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": options.cacheControl ?? DEFAULT_CACHE_CONTROL,
      },
    });
  };
}
