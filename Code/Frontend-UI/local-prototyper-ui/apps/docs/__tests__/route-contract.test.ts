import { beforeEach, describe, expect, it, vi } from "vitest";

const routeMocks = vi.hoisted(() => ({
  createOgImage: vi.fn(async (props: Record<string, unknown>) => ({
    kind: "image",
    props,
  })),
  ogImageExports: vi.fn((title: string) => ({
    alt: `${title} - Prototyper UI`,
    size: { width: 1200, height: 630 },
    contentType: "image/png" as const,
  })),
  getPage: vi.fn((slug?: string[]) => {
    const key = slug?.join("/") ?? "";
    if (key === "components/button") {
      return {
        data: {
          title: "Button",
          description: "Button docs",
        },
      };
    }
    if (key === "themes") {
      return {
        data: {
          title: "Themes",
          description: "Theme docs",
        },
      };
    }
    return undefined;
  }),
  generateParams: vi.fn(() => [
    { slug: ["components", "button"] },
    { slug: ["themes"] },
  ]),
  getPages: vi.fn(() => [
    {
      slugs: ["components", "button"],
      url: "/docs/components/button",
      data: {
        title: "Button",
        description: "Button docs",
        structuredData: {
          headings: [],
          contents: [{ heading: undefined, content: "Button docs" }],
        },
      },
    },
    {
      slugs: ["installation"],
      url: "/docs/installation",
      data: {
        title: "Installation",
        description: "Install docs",
        structuredData: {
          headings: [],
          contents: [{ heading: undefined, content: "Install docs" }],
        },
      },
    },
  ]),
  getAllPageSlugs: vi.fn(() => [
    "index",
    "components/button",
    "guides/install",
  ]),
  getPageFrontmatter: vi.fn((slug: string) => {
    if (slug === "components/button") {
      return { title: "Button", description: "Button docs" };
    }
    if (slug === "guides/install") {
      return { title: "Install", description: "Install docs" };
    }
    return { title: "Index", description: "Home docs" };
  }),
  getComponentNames: vi.fn(() => ["button"]),
  getLLMComponentText: vi.fn(
    (name: string) =>
      `# ${name === "button" ? "Button" : name}\n\nMachine docs`,
  ),
  getLLMText: vi.fn((slug: string) => `# ${slug}\n\nMachine docs`),
}));

vi.mock("@/lib/og-image", () => ({
  createOgImage: routeMocks.createOgImage,
  ogImageExports: routeMocks.ogImageExports,
  OG_SIZE: { width: 1200, height: 630 },
}));

vi.mock("@/lib/source", () => ({
  source: {
    getPage: routeMocks.getPage,
    generateParams: routeMocks.generateParams,
    getPages: routeMocks.getPages,
  },
}));

vi.mock("@/lib/get-llm-text", () => ({
  getAllPageSlugs: routeMocks.getAllPageSlugs,
  getComponentNames: routeMocks.getComponentNames,
  getLLMComponentText: routeMocks.getLLMComponentText,
  getLLMText: routeMocks.getLLMText,
  getPageFrontmatter: routeMocks.getPageFrontmatter,
  BASE_URL: "https://prototyper-ui.com/docs",
  SITE_URL: "https://prototyper-ui.com",
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe("og image routes", () => {
  it("exposes the standard exports for the root and workspace OG routes", async () => {
    const root = await import("../app/opengraph-image");
    const design = await import("../app/design/opengraph-image");
    const gallery = await import("../app/gallery/opengraph-image");
    const skills = await import("../app/skills/opengraph-image");

    expect(root.alt).toContain("Prototyper UI");
    expect(root.size).toEqual({ width: 1200, height: 630 });
    expect(root.contentType).toBe("image/png");

    expect(design.alt).toBe("Design - Prototyper UI");
    expect(gallery.alt).toBe("Component Gallery - Prototyper UI");
    expect(skills.alt).toBe("Skills - Prototyper UI");
  });

  it("renders the root and workspace OG payloads with the expected copy", async () => {
    const root = await import("../app/opengraph-image");
    const design = await import("../app/design/opengraph-image");

    await root.default();
    await design.default();

    expect(routeMocks.createOgImage).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Prototyper UI",
        cta: "Browse Components →",
      }),
    );
    expect(routeMocks.createOgImage).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Design Workspace",
        section: "Design",
        cta: "Open Workspace →",
      }),
    );
  });

  it("renders docs and skill OG routes from route params", async () => {
    const docs = await import("../app/docs-og/[[...slug]]/route");
    const skills = await import("../app/skills/[id]/opengraph-image");

    await docs.GET(
      new Request("https://prototyper-ui.com/docs-og/components/button"),
      {
        params: Promise.resolve({ slug: ["components", "button"] }),
      },
    );
    await docs.GET(new Request("https://prototyper-ui.com/docs-og/themes"), {
      params: Promise.resolve({ slug: ["themes"] }),
    });
    await skills.default({
      params: Promise.resolve({ id: "prototyper-ui" }),
    });

    expect(routeMocks.createOgImage).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Button",
        subtitle: "Button docs",
        section: "Components",
        cta: "Read the Docs ->",
      }),
    );
    expect(routeMocks.createOgImage).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Themes",
        subtitle: "Theme docs",
        section: "Themes",
        cta: "Read the Docs ->",
      }),
    );
    expect(routeMocks.createOgImage).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Prototyper UI",
        section: "Skills",
      }),
    );
  });
});

describe("llms route", () => {
  it("lists top-level docs and component endpoints with stable headings", async () => {
    const route = await import("../app/llms.txt/route");
    const response = route.GET();
    const body = await response.text();

    expect(body).toContain("# Prototyper UI");
    expect(body).toContain("## Getting Started");
    expect(body).toContain("## Components");
    expect(body).toContain("## LLM Endpoints");
    expect(body).toContain(
      "- [Button](https://prototyper-ui.com/docs/components/button): Button docs",
    );
    expect(body).toContain(
      "- [Install](https://prototyper-ui.com/docs/guides/install): Install docs",
    );
    expect(body).toContain(
      "- [Full documentation](https://prototyper-ui.com/llms-full.txt): All pages in a single file",
    );
  });
});

describe("machine routes", () => {
  it("serves the machine index and docs machine content with stable headers", async () => {
    const machineIndex = await import("../app/machine.txt/route");
    const machineDoc = await import("../app/machine/[...slug]/route");

    const indexResponse = await machineIndex.GET();
    const indexBody = await indexResponse.text();

    expect(indexResponse.headers.get("content-type")).toContain("text/plain");
    expect(indexBody).toContain("# Machine Mode Index");
    expect(indexBody).toContain("https://prototyper-ui.com/machine/design");
    expect(indexBody).toContain("https://prototyper-ui.com/llms.txt");

    const docResponse = await machineDoc.GET(
      new Request("https://prototyper-ui.com/machine/docs/components/button"),
      {
        params: Promise.resolve({ slug: ["docs", "components", "button"] }),
      },
    );
    const docBody = await docResponse.text();

    expect(docResponse.headers.get("x-machine-pathname")).toBe(
      "/docs/components/button",
    );
    expect(docResponse.headers.get("x-machine-content-type")).toBe("docs");
    expect(docBody).toContain("# Button");
  });

  it("falls back cleanly for unknown machine routes", async () => {
    const machineDoc = await import("../app/machine/[...slug]/route");
    const response = await machineDoc.GET(
      new Request("https://prototyper-ui.com/machine/unknown"),
      {
        params: Promise.resolve({ slug: ["unknown"] }),
      },
    );
    const body = await response.text();

    expect(response.headers.get("x-machine-content-type")).toBe("fallback");
    expect(body).toContain("Machine Content Not Available");
    expect(body).toContain("https://prototyper-ui.com/machine.txt");
  });
});

describe("compose routes", () => {
  it("serves compose schema, prompt, catalog, tokens, and validation surfaces", async () => {
    const schemaRoute = await import("../app/compose/schema.json/route");
    const promptRoute = await import("../app/compose/prompt.txt/route");
    const catalogRoute = await import("../app/compose/catalog.json/route");
    const tokensRoute = await import("../app/compose/tokens.css/route");
    const validateRoute = await import("../app/compose/validate/route");

    const schemaResponse = await schemaRoute.GET();
    const schema = await schemaResponse.json();
    expect(schemaResponse.headers.get("content-type")).toContain(
      "application/json",
    );
    expect(schema).toEqual(expect.objectContaining({ type: "object" }));

    const promptResponse = await promptRoute.GET(
      new Request(
        "https://prototyper-ui.com/compose/prompt.txt?mode=chat&rules=be-brief",
      ),
    );
    const prompt = await promptResponse.text();
    expect(promptResponse.headers.get("content-type")).toContain("text/plain");
    expect(prompt.length).toBeGreaterThan(100);

    const catalogResponse = await catalogRoute.GET();
    const catalog = await catalogResponse.json();
    expect(catalog.version).toBe("0.5.0");
    expect(Array.isArray(catalog.expressionTypes)).toBe(true);

    const tokensResponse = await tokensRoute.GET();
    const tokens = await tokensResponse.text();
    expect(tokensResponse.headers.get("content-type")).toContain("text/css");
    expect(tokens).toContain(":root");

    const invalidResponse = await validateRoute.POST(
      new Request("https://prototyper-ui.com/compose/validate", {
        method: "POST",
        body: JSON.stringify({}),
        headers: { "Content-Type": "application/json" },
      }),
    );
    expect(invalidResponse.status).toBe(400);
    expect(await invalidResponse.json()).toEqual(
      expect.objectContaining({
        error: expect.stringContaining("spec"),
      }),
    );
  });
});

describe("skill and api routes", () => {
  it("serves skill files and blocks invalid skill paths", async () => {
    const skillRoute = await import("../app/skill/[...path]/route");

    const skillResponse = await skillRoute.GET(
      new Request("https://prototyper-ui.com/skill/SKILL.md"),
      { params: Promise.resolve({ path: ["SKILL.md"] }) },
    );
    expect(skillResponse.headers.get("content-type")).toContain("text/plain");
    expect(await skillResponse.text()).toContain("#");

    const forbiddenResponse = await skillRoute.GET(
      new Request("https://prototyper-ui.com/skill/../../secret"),
      { params: Promise.resolve({ path: ["..", "secret"] }) },
    );
    expect(forbiddenResponse.status).toBe(403);

    const missingResponse = await skillRoute.GET(
      new Request("https://prototyper-ui.com/skill/missing.md"),
      { params: Promise.resolve({ path: ["missing.md"] }) },
    );
    expect(missingResponse.status).toBe(404);
  });

  it("returns JSON search results across docs and skills", async () => {
    const searchRoute = await import("../app/api/search/route");
    const response = await searchRoute.GET(
      new Request("https://prototyper-ui.com/api/search?query=button"),
    );
    const body = await response.text();

    expect(response.headers.get("content-type")).toContain("application/json");
    expect(body).toContain("Button");
    expect(body).toContain("/docs/components/button");
  });
});
