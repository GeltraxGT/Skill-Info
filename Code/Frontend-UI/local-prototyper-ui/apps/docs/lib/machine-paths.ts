export function normalizeWebsitePathname(pathname: string): string {
  if (!pathname) return "/";

  let normalized = pathname.trim();
  if (!normalized.startsWith("/")) {
    normalized = `/${normalized}`;
  }

  normalized = normalized.replace(/\/+$/, "");
  return normalized === "" ? "/" : normalized;
}

export function toMachineEndpointPath(pathname: string): string {
  const normalized = normalizeWebsitePathname(pathname);
  if (normalized === "/") return "/machine/index";
  return `/machine${normalized}`;
}

export function machineSegmentsToWebsitePathname(segments: string[]): string {
  if (segments.length === 0) return "/";
  if (segments.length === 1 && segments[0] === "index") return "/";
  return normalizeWebsitePathname(`/${segments.join("/")}`);
}
