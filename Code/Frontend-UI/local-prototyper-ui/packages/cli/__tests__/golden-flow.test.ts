import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createFixtureTestDirectory, runCli } from "./helpers/helpers.js";
import {
  createRegistryServer,
  type MockRegistryItem,
  type MockServer,
} from "./helpers/registry-server.js";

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
        '"use client";\nimport { cva } from "class-variance-authority";\nconst buttonVariants = cva("inline-flex items-center rounded-md border px-4 py-2");\nexport function Button(props: React.ComponentProps<"button">) { return <button className={buttonVariants()} {...props} />; }\n',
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
      content:
        '"use client";\nexport function FieldLabel(props: React.ComponentProps<"label">) { return <label {...props} />; }\nexport function FieldDescription(props: React.ComponentProps<"p">) { return <p {...props} />; }\nexport function FieldError(props: React.ComponentProps<"p">) { return <p {...props} />; }\n',
    },
  ],
};

const MOCK_TEXT_FIELD: MockRegistryItem = {
  name: "text-field",
  type: "registry:ui",
  description: "A text field component",
  dependencies: ["@base-ui/react"],
  devDependencies: [],
  registryDependencies: ["field"],
  files: [
    {
      path: "ui/text-field.tsx",
      type: "registry:ui",
      target: "components/proto/text-field.tsx",
      content:
        '"use client";\nimport { FieldDescription, FieldError, FieldLabel } from "@/components/proto/field";\nexport function Input(props: React.ComponentProps<"input">) { return <input {...props} />; }\nexport function TextField(props: React.ComponentProps<"div">) { return <div {...props} />; }\nexport function TextArea(props: React.ComponentProps<"textarea">) { return <textarea {...props} />; }\nexport function ProtoTextField({ label, description, errorMessage, ...props }: { label?: string; description?: string; errorMessage?: string } & React.ComponentProps<"input">) { return <div><FieldLabel>{label}</FieldLabel><Input {...props} />{description ? <FieldDescription>{description}</FieldDescription> : null}{errorMessage ? <FieldError>{errorMessage}</FieldError> : null}</div>; }\n',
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
        '"use client";\nexport function Card(props: React.ComponentProps<"div">) { return <div {...props} />; }\nexport function CardHeader(props: React.ComponentProps<"div">) { return <div {...props} />; }\nexport function CardTitle(props: React.ComponentProps<"h2">) { return <h2 {...props} />; }\nexport function CardDescription(props: React.ComponentProps<"p">) { return <p {...props} />; }\nexport function CardContent(props: React.ComponentProps<"div">) { return <div {...props} />; }\n',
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
      content:
        'export function cn(...values: Array<string | false | null | undefined>) { return values.filter(Boolean).join(" "); }\n',
    },
  ],
};

let server: MockServer;

beforeAll(async () => {
  server = createRegistryServer([
    MOCK_BUTTON,
    MOCK_FIELD,
    MOCK_TEXT_FIELD,
    MOCK_CARD,
    MOCK_UTILS,
  ]);
  await server.start();
});

afterAll(async () => {
  await server.stop();
});

describe("CLI golden flow", () => {
  it("runs init -> setup -> add and builds a generated Next app", async () => {
    const projectDir = createFixtureTestDirectory("frameworks/next-app");
    const fakeHome = fs.mkdtempSync(path.join(os.tmpdir(), "cli-home-"));

    try {
      fs.mkdirSync(path.join(fakeHome, ".claude"), { recursive: true });
      linkRootNodeModules(projectDir);

      const initResult = await runCli(
        projectDir,
        ["init", "--force", "--json"],
        {
          env: {
            PROTOTYPER_UI_BASE_URL: server.url,
            HOME: fakeHome,
          },
          timeout: 60_000,
        },
      );
      expect(initResult.exitCode).toBe(0);
      expect(fs.existsSync(path.join(projectDir, "prototyper.json"))).toBe(
        true,
      );

      const setupResult = await runCli(
        projectDir,
        ["setup", "--skip-skills", "--json"],
        {
          env: { HOME: fakeHome },
          timeout: 30_000,
        },
      );
      expect(setupResult.exitCode).toBe(0);

      const claudeSettings = JSON.parse(
        fs.readFileSync(
          path.join(projectDir, ".claude", "settings.local.json"),
          "utf8",
        ),
      ) as {
        mcpServers?: Record<string, { command: string; args: string[] }>;
      };
      expect(claudeSettings.mcpServers?.["prototyper-ui"]).toEqual({
        command: "npx",
        args: ["-y", "@prototyperco/mcp@latest"],
      });

      const addResult = await runCli(
        projectDir,
        ["add", "card", "button", "text-field", "--no-install", "--json"],
        {
          env: {
            PROTOTYPER_UI_BASE_URL: server.url,
            HOME: fakeHome,
          },
          timeout: 60_000,
        },
      );
      expect(addResult.exitCode).toBe(0);

      fs.writeFileSync(
        path.join(projectDir, "app", "page.tsx"),
        `import { Button } from "@/components/proto/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/proto/card"
import { ProtoTextField } from "@/components/proto/text-field"

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <Card className="mx-auto max-w-md space-y-4 border p-6">
        <CardHeader>
          <CardTitle>Golden flow</CardTitle>
          <CardDescription>CLI-generated app validation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ProtoTextField
            label="Email"
            description="Generated via the CLI golden flow"
            placeholder="you@example.com"
          />
          <Button type="button">Continue</Button>
        </CardContent>
      </Card>
    </main>
  )
}
`,
        "utf8",
      );

      execFileSync(
        process.execPath,
        [
          path.join(projectDir, "node_modules", "next", "dist", "bin", "next"),
          "build",
          "--webpack",
        ],
        {
          cwd: projectDir,
          stdio: "pipe",
          env: {
            ...process.env,
            CI: "1",
            HOME: fakeHome,
          },
        },
      );
    } finally {
      fs.rmSync(projectDir, { recursive: true, force: true });
      fs.rmSync(fakeHome, { recursive: true, force: true });
    }
  }, 120_000);
});

const REPO_ROOT = path.resolve(import.meta.dirname, "..", "..", "..");

function linkRootNodeModules(projectDir: string): void {
  const destination = path.join(projectDir, "node_modules");
  fs.rmSync(destination, { recursive: true, force: true });
  fs.symlinkSync(findWorkspaceNodeModules(), destination, "dir");
}

function findWorkspaceNodeModules(): string {
  for (const candidate of [
    path.join(REPO_ROOT, "apps", "docs", "node_modules"),
    path.join(REPO_ROOT, "node_modules"),
  ]) {
    if (fs.existsSync(path.join(candidate, "next", "package.json"))) {
      return candidate;
    }
  }

  throw new Error("Unable to find a workspace node_modules tree with Next.js");
}
