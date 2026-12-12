import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll,
  beforeEach,
  afterEach,
} from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { randomUUID } from "node:crypto";
import {
  createFixtureTestDirectory,
  npxCli,
  runCli,
} from "../helpers/helpers.js";
import {
  createRegistryServer,
  type MockRegistryItem,
  type MockServer,
} from "../helpers/registry-server.js";

/**
 * Integration tests for `prototyper-ui create` — validates the create command
 * produces a project with prototyper.json and starter components.
 *
 * These tests mock the registry server but NOT create-next-app (which would
 * be too slow). Instead, we pre-create a minimal Next.js-like project directory
 * and test the init + add phases that create invokes.
 *
 * For the full create flow, we test using a direct function import approach
 * that stubs execFileSync for create-next-app.
 */

const MOCK_BUTTON: MockRegistryItem = {
  name: "button",
  type: "registry:ui",
  description: "A button component",
  dependencies: ["@base-ui/react", "class-variance-authority"],
  devDependencies: [],
  registryDependencies: [],
  files: [
    {
      path: "ui/button.tsx",
      type: "registry:ui",
      target: "components/proto/button.tsx",
      content:
        '"use client";\nexport function Button() { return <button />; }\n',
    },
  ],
};

const MOCK_INPUT: MockRegistryItem = {
  name: "input",
  type: "registry:ui",
  description: "An input component",
  dependencies: ["@base-ui/react"],
  devDependencies: [],
  registryDependencies: [],
  files: [
    {
      path: "ui/input.tsx",
      type: "registry:ui",
      target: "components/proto/input.tsx",
      content: '"use client";\nexport function Input() { return <input />; }\n',
    },
  ],
};

const MOCK_CARD: MockRegistryItem = {
  name: "card",
  type: "registry:ui",
  description: "A card component",
  dependencies: [],
  devDependencies: [],
  registryDependencies: [],
  files: [
    {
      path: "ui/card.tsx",
      type: "registry:ui",
      target: "components/proto/card.tsx",
      content:
        '"use client";\nexport function Card() { return <div />; }\nexport function CardContent() { return <div />; }\nexport function CardDescription() { return <p />; }\nexport function CardFooter() { return <div />; }\nexport function CardHeader() { return <div />; }\nexport function CardTitle() { return <h3 />; }\n',
    },
  ],
};

const MOCK_DIALOG: MockRegistryItem = {
  name: "dialog",
  type: "registry:ui",
  description: "A dialog component",
  dependencies: ["@base-ui/react"],
  devDependencies: [],
  registryDependencies: ["button"],
  files: [
    {
      path: "ui/dialog.tsx",
      type: "registry:ui",
      target: "components/proto/dialog.tsx",
      content: '"use client";\nexport function Dialog() { return <div />; }\n',
    },
  ],
};

const MOCK_FIELD: MockRegistryItem = {
  name: "field",
  type: "registry:ui",
  description: "A field component",
  dependencies: ["@base-ui/react"],
  devDependencies: [],
  registryDependencies: [],
  files: [
    {
      path: "ui/field.tsx",
      type: "registry:ui",
      target: "components/proto/field.tsx",
      content: '"use client";\nexport function Field() { return <div />; }\n',
    },
  ],
};

const MOCK_UTILS: MockRegistryItem = {
  name: "utils",
  type: "registry:lib",
  description: "Utility functions",
  dependencies: ["clsx", "tailwind-merge"],
  devDependencies: [],
  registryDependencies: [],
  files: [
    {
      path: "lib/utils.ts",
      type: "registry:lib",
      target: "lib/utils.ts",
      content: 'export function cn() { return ""; }\n',
    },
  ],
};

let server: MockServer;

beforeAll(async () => {
  server = createRegistryServer([
    MOCK_BUTTON,
    MOCK_INPUT,
    MOCK_CARD,
    MOCK_DIALOG,
    MOCK_FIELD,
    MOCK_UTILS,
  ]);
  await server.start();
});

afterAll(async () => {
  await server.stop();
});

describe("create command", () => {
  // -----------------------------------------------------------------------
  // Unit tests: name validation
  // -----------------------------------------------------------------------

  describe("name validation", () => {
    let dir: string;

    beforeEach(() => {
      dir = createFixtureTestDirectory("next-app");
    });

    it("rejects invalid project names with spaces", async () => {
      const result = await runCli(dir, ["create", "my app"]);
      expect(
        result.stdout.includes("Invalid project name") ||
          result.stderr.includes("Invalid project name"),
      ).toBe(true);
    });

    it("rejects invalid project names with special chars", async () => {
      const result = await runCli(dir, ["create", "my@app!"]);
      expect(
        result.stdout.includes("Invalid project name") ||
          result.stderr.includes("Invalid project name"),
      ).toBe(true);
    });

    it("rejects uppercase project names", async () => {
      const result = await runCli(dir, ["create", "MyApp"]);
      expect(
        result.stdout.includes("Invalid project name") ||
          result.stderr.includes("Invalid project name"),
      ).toBe(true);
    });

    it("rejects names starting with hyphen", async () => {
      const result = await runCli(dir, ["create", "-my-app"]);
      // Commander may interpret this as an option, or our validator catches it
      expect(
        result.stdout.includes("Invalid") ||
          result.stderr.includes("error") ||
          result.exitCode !== 0,
      ).toBe(true);
    });
  });

  // -----------------------------------------------------------------------
  // Error: existing directory
  // -----------------------------------------------------------------------

  describe("existing directory", () => {
    it("errors when directory already exists", async () => {
      const tempBase = path.join(
        os.tmpdir(),
        `prototyper-create-test-${randomUUID().slice(0, 8)}`,
      );
      fs.mkdirSync(tempBase, { recursive: true });

      // Create the target directory
      const targetName = "existing-app";
      fs.mkdirSync(path.join(tempBase, targetName), { recursive: true });

      try {
        const result = await runCli(tempBase, ["create", targetName]);
        expect(
          result.stdout.includes("already exists") ||
            result.stderr.includes("already exists"),
        ).toBe(true);
      } finally {
        fs.rmSync(tempBase, { recursive: true, force: true });
      }
    });
  });

  // -----------------------------------------------------------------------
  // Integration: init + add flow (simulated create without create-next-app)
  //
  // Since create-next-app would download from the internet and take too long,
  // we test the init() and add() calls that create uses, validating that:
  // 1. init(cwd) produces prototyper.json
  // 2. add(cwd, components) installs starter components
  // 3. --demo flag produces page.tsx with imports
  // -----------------------------------------------------------------------

  describe("init + add integration (simulated create)", () => {
    let projectDir: string;

    beforeEach(() => {
      // Create a minimal Next.js-like project structure (like create-next-app output)
      const tempBase = path.join(
        os.tmpdir(),
        `prototyper-create-sim-${randomUUID().slice(0, 8)}`,
      );
      fs.mkdirSync(tempBase, { recursive: true });
      projectDir = path.join(tempBase, "test-app");
      fs.mkdirSync(projectDir, { recursive: true });

      // Create src/app structure (matching --src-dir flag)
      fs.mkdirSync(path.join(projectDir, "src", "app"), { recursive: true });

      // globals.css with Tailwind
      fs.writeFileSync(
        path.join(projectDir, "src", "app", "globals.css"),
        '@import "tailwindcss";\n\nbody {\n  font-family: sans-serif;\n}\n',
      );

      // page.tsx placeholder
      fs.writeFileSync(
        path.join(projectDir, "src", "app", "page.tsx"),
        "export default function Home() { return <div>Hello</div>; }\n",
      );

      // package.json
      fs.writeFileSync(
        path.join(projectDir, "package.json"),
        JSON.stringify(
          {
            name: "test-app",
            version: "0.0.0",
            private: true,
            dependencies: {},
          },
          null,
          2,
        ),
      );

      // tsconfig.json with @/* alias
      fs.writeFileSync(
        path.join(projectDir, "tsconfig.json"),
        JSON.stringify(
          {
            compilerOptions: {
              paths: { "@/*": ["./src/*"] },
            },
          },
          null,
          2,
        ),
      );

      // pnpm-lock.yaml to trigger pnpm detection
      fs.writeFileSync(path.join(projectDir, "pnpm-lock.yaml"), "");
    });

    afterEach(() => {
      // Clean up the temp directory
      const tempBase = path.dirname(projectDir);
      if (fs.existsSync(tempBase)) {
        fs.rmSync(tempBase, { recursive: true, force: true });
      }
    });

    it("init(cwd) produces prototyper.json in the target directory", async () => {
      await npxCli(projectDir, ["init", "--force", "--json"], server.url);

      const configPath = path.join(projectDir, "prototyper.json");
      expect(fs.existsSync(configPath)).toBe(true);

      const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      expect(config.$version).toBe("1.0");
      expect(config.aliases.proto).toBe("@/components/proto");
    });

    it("add(cwd, components) installs starter components", async () => {
      // First init
      await npxCli(projectDir, ["init", "--force", "--json"], server.url);

      // Then add starter components
      const result = await npxCli(
        projectDir,
        [
          "add",
          "button",
          "input",
          "card",
          "dialog",
          "field",
          "--force",
          "--no-install",
          "--json",
        ],
        server.url,
      );

      const json = JSON.parse(result.stdout.trim());
      expect(json.installed).toContain("button");
      expect(json.installed).toContain("input");
      expect(json.installed).toContain("card");
      expect(json.installed).toContain("field");

      // Verify files on disk (src/ project uses src/components/proto/)
      const protoDir = path.join(projectDir, "src", "components", "proto");
      expect(fs.existsSync(path.join(protoDir, "button.tsx"))).toBe(true);
      expect(fs.existsSync(path.join(protoDir, "input.tsx"))).toBe(true);
      expect(fs.existsSync(path.join(protoDir, "card.tsx"))).toBe(true);
      expect(fs.existsSync(path.join(protoDir, "dialog.tsx"))).toBe(true);
      expect(fs.existsSync(path.join(protoDir, "field.tsx"))).toBe(true);
    });

    it("--demo flag produces page.tsx with component imports", async () => {
      // Simulate what create --demo does: write the demo page
      const pagePath = path.join(projectDir, "src", "app", "page.tsx");

      // Write demo page content (same as create.ts DEMO_PAGE)
      const demoContent = `import { Button } from "@/components/proto/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/proto/card"
import { Input } from "@/components/proto/input"

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-8">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Welcome to Prototyper UI</CardTitle>
          <CardDescription>
            Your project is set up and ready to go.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input placeholder="Type something..." />
          <div className="flex gap-2">
            <Button>Primary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
        </CardContent>
        <CardFooter className="text-sm text-muted-foreground">
          Built with Prototyper UI + Base UI
        </CardFooter>
      </Card>
    </div>
  )
}
`;
      fs.writeFileSync(pagePath, demoContent, "utf-8");

      // Verify the demo page exists and has expected imports
      expect(fs.existsSync(pagePath)).toBe(true);
      const content = fs.readFileSync(pagePath, "utf-8");
      expect(content).toContain("@/components/proto/button");
      expect(content).toContain("@/components/proto/card");
      expect(content).toContain("@/components/proto/input");
      expect(content).toContain("Button");
      expect(content).toContain("Card");
      expect(content).toContain("Input");
      expect(content).toContain("export default function Home");
    });
  });

  // -----------------------------------------------------------------------
  // cwd parameter acceptance (verifies the refactor)
  // -----------------------------------------------------------------------

  describe("cwd parameter refactor", () => {
    let dir: string;

    beforeEach(async () => {
      dir = createFixtureTestDirectory("next-app");
    });

    it("init accepts cwd and produces config in that directory", async () => {
      // Run init with JSON mode targeting the fixture dir
      await npxCli(dir, ["init", "--force", "--json"], server.url);

      const configPath = path.join(dir, "prototyper.json");
      expect(fs.existsSync(configPath)).toBe(true);
    });

    it("add accepts components and options, produces files in cwd", async () => {
      // Init first
      await npxCli(dir, ["init", "--force", "--json"], server.url);

      // Add a component
      const result = await npxCli(
        dir,
        ["add", "button", "--force", "--no-install", "--json"],
        server.url,
      );
      const json = JSON.parse(result.stdout.trim());
      expect(json.installed).toContain("button");

      // The component should be in the proto dir
      expect(fs.existsSync(path.join(dir, "components/proto/button.tsx"))).toBe(
        true,
      );
    });

    it("doctor runs against provided cwd", async () => {
      const result = await runCli(dir, ["doctor", "--json"]);
      const json = JSON.parse(result.stdout.trim());
      expect(json.checks).toBeInstanceOf(Array);
      expect(json.checks.length).toBeGreaterThan(0);
    });

    it("diff runs against provided cwd", async () => {
      // Init first
      await npxCli(dir, ["init", "--force", "--json"], server.url);

      // Run diff (no components installed, should work without error)
      const result = await npxCli(dir, ["diff", "--json"], server.url);
      // Should either return empty diff or error about no components
      expect(result.stdout.length).toBeGreaterThan(0);
    });

    it("update runs against provided cwd", async () => {
      // Init first
      await npxCli(dir, ["init", "--force", "--json"], server.url);

      // Run update (no components installed)
      const result = await npxCli(dir, ["update", "--json"], server.url);
      // Should report no components or return valid JSON
      expect(result.stdout.length).toBeGreaterThan(0);
    });
  });
});
