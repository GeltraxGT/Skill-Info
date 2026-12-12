export type MachineContentType =
  | "docs"
  | "curated"
  | "fallback"
  | (string & {});

export interface MachineDoc {
  pathname: string;
  title: string;
  sourceUrl: string;
  content: string;
  contentType: MachineContentType;
  generatedAt: string;
}

export type MachineDocResolver = (
  pathname: string,
) => MachineDoc | null | undefined | Promise<MachineDoc | null | undefined>;

export interface MachineRouteHandlerOptions {
  resolveDoc: MachineDocResolver;
  cacheControl?: string;
  machineIndexPath?: string;
  llmsIndexPath?: string;
  siteUrl?: string;
  fallbackResolver?: (pathname: string) => MachineDoc;
}

export interface MachineIndexHandlerOptions {
  cacheControl?: string;
  siteUrl?: string;
  machineBasePath?: string;
  viewQueryParam?: string;
  formatQueryParam?: string;
  getKnownRoutes?: () => string[] | Promise<string[]>;
  includeLegacyIndexes?: string[];
  buildIndexText?: () => string | Promise<string>;
}
