export function normalizeWebsitePathname(pathname: string): string {
  if (!pathname) return "/";

  let normalized = pathname.trim();
  if (!normalized.startsWith("/")) {
    normalized = `/${normalized}`;
  }

  normalized = normalized.replace(/\/+$/, "");
  return normalized === "" ? "/" : normalized;
}

export function normalizeMachineBasePath(basePath: string): string {
  const normalized = normalizeWebsitePathname(basePath);
  return normalized === "/" ? "/machine" : normalized;
}

export function toMachineEndpointPath(
  pathname: string,
  machineBasePath = "/machine",
): string {
  const normalizedPathname = normalizeWebsitePathname(pathname);
  const normalizedBasePath = normalizeMachineBasePath(machineBasePath);

  if (normalizedPathname === "/") return `${normalizedBasePath}/index`;
  return `${normalizedBasePath}${normalizedPathname}`;
}

export function machineSegmentsToWebsitePathname(segments: string[]): string {
  if (segments.length === 0) return "/";
  if (segments.length === 1 && segments[0] === "index") return "/";
  return normalizeWebsitePathname(`/${segments.join("/")}`);
}
