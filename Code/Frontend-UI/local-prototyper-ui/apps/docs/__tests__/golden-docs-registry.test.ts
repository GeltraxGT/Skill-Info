import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { metadata as designMetadata } from "../app/design/layout";
import { metadata as galleryMetadata } from "../app/gallery/layout";
import { metadata as previewMetadata } from "../app/preview/layout";

const ROOT = path.resolve(__dirname, "..");
const PUBLIC_R = path.join(ROOT, "public", "r");
const COMPONENT_DOCS_DIR = path.join(ROOT, "content", "docs", "components");
const HOSTED_REGISTRY_PATTERN =
  /^https:\/\/prototyper-ui\.com\/r\/[a-z0-9-]+\.json$/;

const ogMocks = vi.hoisted(() => ({
  createOgImage: vi.fn(async (props: Record<string, unknown>) => ({
    kind: "image",
    props,
  })),
  ogImageExports: vi.fn((title: string) => ({
    alt: `${title} - Prototyper UI`,
    size: { width: 1200, height: 630 },
    contentType: "image/png" as const,
  })),
}));

vi.mock("@/lib/og-image", () => ({
  createOgImage: ogMocks.createOgImage,
  ogImageExports: ogMocks.ogImageExports,
  OG_SIZE: { width: 1200, height: 630 },
}));

beforeAll(() => {
  execSync("node --import tsx ./scripts/build-registry-unified.ts", {
    cwd: ROOT,
    stdio: "pipe",
    timeout: 60_000,
  });
}, 90_000);

beforeEach(() => {
  vi.clearAllMocks();
});

describe("registry generation golden checks", () => {
  it("builds index + UI artifacts and aligns every UI artifact with a component docs page", () => {
    const indexPath = path.join(PUBLIC_R, "index.json");
    expect(fs.existsSync(indexPath)).toBe(true);

    const index = JSON.parse(fs.readFileSync(indexPath, "utf8")) as Array<{
      name: string;
      type: string;
    }>;
    const uiNames = index
      .filter((item) => item.type === "registry:ui")
      .map((item) => item.name);
    expect(uiNames.length).toBeGreaterThan(0);

    for (const name of uiNames) {
      const artifactPath = path.join(PUBLIC_R, `${name}.json`);
      expect(fs.existsSync(artifactPath)).toBe(true);
      expect(fs.existsSync(path.join(COMPONENT_DOCS_DIR, `${name}.mdx`))).toBe(
        true,
      );
    }
  });

  it("rewrites UI targets/imports and emits hosted dependency URLs in individual artifacts", () => {
    const buttonPath = path.join(PUBLIC_R, "button.json");
    const button = JSON.parse(fs.readFileSync(buttonPath, "utf8")) as {
      docs?: string;
      files: Array<{ type: string; target?: string; content: string }>;
      registryDependencies: string[];
    };

    expect(button.docs).toContain("@prototyperco/cli init");
    for (const dep of button.registryDependencies) {
      expect(dep).toMatch(HOSTED_REGISTRY_PATTERN);
    }

    const uiFile = button.files.find((file) => file.type === "registry:ui");
    expect(uiFile?.target).toMatch(/^components\/proto\//);
    expect(uiFile?.content).not.toContain("@/registry/ui/");
    expect(uiFile?.content).not.toContain("@/registry/lib/");
  });
});

describe("docs integration golden checks", () => {
  it("compose catalog and tokens routes return production payloads", async () => {
    const catalogRoute = await import("../app/compose/catalog.json/route");
    const tokensRoute = await import("../app/compose/tokens.css/route");

    const catalogRes = await catalogRoute.GET();
    const catalogBody = (await catalogRes.json()) as {
      components?: Record<string, unknown>;
      expressionTypes?: unknown[];
      builtInActions?: unknown[];
    };
    expect(catalogRes.status).toBe(200);
    expect(
      catalogBody.components &&
        typeof catalogBody.components === "object" &&
        Object.keys(catalogBody.components).length > 0,
    ).toBe(true);
    expect(catalogBody.expressionTypes).toHaveLength(8);
    expect(catalogBody.builtInActions).toHaveLength(5);

    const tokensRes = await tokensRoute.GET();
    const tokensBody = await tokensRes.text();
    expect(tokensRes.status).toBe(200);
    expect(tokensBody).toContain(":root");
    expect(tokensBody).toContain(".dark");
  });

  it("install guidance in docs routes/content uses hosted registry artifacts", async () => {
    const llmsComponentsRoute =
      await import("../app/llms-components.txt/route");
    const llmsFullRoute = await import("../app/llms-full.txt/route");
    const installationDoc = fs.readFileSync(
      path.join(ROOT, "content", "docs", "installation.mdx"),
      "utf8",
    );

    const llmsComponents = await llmsComponentsRoute.GET().text();
    const llmsFull = await llmsFullRoute.GET().text();

    expect(llmsComponents).toContain(
      "https://prototyper-ui.com/r/{component}.json",
    );
    expect(llmsFull).toContain("https://prototyper-ui.com/r/{component}.json");
    expect(installationDoc).toContain(
      "https://prototyper-ui.com/r/button.json",
    );
  });
});

describe("OG/product route golden checks", () => {
  it("keeps product metadata canonical + OG paths stable", () => {
    const designImages = designMetadata.openGraph?.images as
      | Array<{ url: string }>
      | undefined;
    const galleryImages = galleryMetadata.openGraph?.images as
      | Array<{ url: string }>
      | undefined;
    const previewImages = previewMetadata.openGraph?.images as
      | Array<{ url: string }>
      | undefined;

    expect(designMetadata.alternates?.canonical).toBe("/design");
    expect(designImages?.[0]?.url).toBe("/design/opengraph-image");
    expect(galleryMetadata.alternates?.canonical).toBe("/gallery");
    expect(galleryImages?.[0]?.url).toBe("/gallery/opengraph-image");
    expect(previewMetadata.alternates?.canonical).toBe("/design");
    expect(previewImages?.[0]?.url).toBe("/design/opengraph-image");
  });

  it("renders product OG generators with expected payloads", async () => {
    const rootOg = await import("../app/opengraph-image");
    const designOg = await import("../app/design/opengraph-image");
    const galleryOg = await import("../app/gallery/opengraph-image");
    const themesOg = await import("../app/themes/opengraph-image");
    const composeCatalogOg =
      await import("../app/compose/catalog/opengraph-image");

    await rootOg.default();
    await designOg.default();
    await galleryOg.default();
    await themesOg.default();
    await composeCatalogOg.default();

    expect(ogMocks.createOgImage).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Prototyper UI",
        cta: "Browse Components →",
      }),
    );
    expect(ogMocks.createOgImage).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Design Workspace",
        section: "Design",
      }),
    );
    expect(ogMocks.createOgImage).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Component Gallery",
        section: "Gallery",
      }),
    );
    expect(ogMocks.createOgImage).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Theme Builder",
        section: "Themes",
      }),
    );
    expect(ogMocks.createOgImage).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Compose Catalog",
        section: "Compose",
        cta: "Browse Components →",
      }),
    );
  });
});
