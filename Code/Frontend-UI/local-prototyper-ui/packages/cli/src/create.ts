import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { init } from "./init.js";
import { add } from "./add.js";
import { detectPackageManager, banner } from "./utils.js";
import {
  TEMPLATES,
  TEMPLATE_NAMES,
  DEFAULT_TEMPLATE,
  type FrameworkTemplate,
  type PostSetupStep,
} from "./templates/index.js";

/** Validate project name: lowercase, numbers, hyphens, no leading hyphen */
const PROJECT_NAME_RE = /^[a-z][a-z0-9-]*$/;

function isValidProjectName(name: string): boolean {
  return (
    PROJECT_NAME_RE.test(name) &&
    name.length <= 100 &&
    !name.startsWith("-") &&
    !name.includes("--")
  );
}

const STARTER_COMPONENTS = ["button", "input", "card", "dialog", "field"];
const PNPM_BUILD_APPROVALS = ["sharp", "unrs-resolver"] as const;

export interface CreateOptions {
  demo?: boolean;
  template?: string;
}

export type CreateStepId =
  | "validate"
  | "scaffold"
  | "post-setup"
  | "extra-deps"
  | "init"
  | "components"
  | "install"
  | "demo";

export type CreateStepStatus = "active" | "done" | "failed";

export interface CreateStepUpdate {
  step: CreateStepId;
  status: CreateStepStatus;
  message: string;
}

export interface CreateProjectResult {
  name: string;
  projectDir: string;
  template: FrameworkTemplate;
  packageManager: string;
  starterComponents: string[];
  hasDemoPage: boolean;
}

interface CreateProjectOptions extends CreateOptions {
  cwd?: string;
  onProgress?: (update: CreateStepUpdate) => void;
}

interface DependencyInstallResult {
  dependencies?: string[];
  devDependencies?: string[];
}

async function waitForProgressPaint(): Promise<void> {
  await new Promise<void>((resolve) => setTimeout(resolve, 0));
}

export const CREATE_STEP_ORDER: Array<{
  id: CreateStepId;
  label: string;
}> = [
  { id: "validate", label: "Validate input" },
  { id: "scaffold", label: "Scaffold project" },
  { id: "post-setup", label: "Apply template setup" },
  { id: "extra-deps", label: "Install template dependencies" },
  { id: "init", label: "Configure Prototyper UI" },
  { id: "components", label: "Add starter components" },
  { id: "install", label: "Install project dependencies" },
  { id: "demo", label: "Write demo page" },
];

const DEMO_PAGE = `import { Button } from "@/components/proto/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/proto/card"
import { Input } from "@/components/proto/input"

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_hsl(var(--primary)/0.16),_transparent_35%),linear-gradient(to_bottom,_hsl(var(--background)),_hsl(var(--muted)/0.2))]">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center gap-10 px-6 py-16 md:px-10">
        <section className="max-w-3xl space-y-6">
          <div className="inline-flex items-center rounded-full border border-border/70 bg-background/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground backdrop-blur">
            Prototype faster
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl font-semibold tracking-tight text-foreground md:text-7xl">
              Welcome to Prototyper UI
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
              Your project is ready with starter components, theme tokens, and a
              clean path into the rest of the Prototyper platform.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button size="lg">Start building</Button>
            <Button size="lg" variant="outline">Explore components</Button>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-[1.3fr_0.9fr]">
          <Card className="border-border/70 bg-background/85 shadow-2xl shadow-black/5 backdrop-blur">
            <CardHeader>
              <CardTitle>First interaction</CardTitle>
              <CardDescription>
                A small starter surface to verify the install and begin shaping
                your app.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="Name your first prototype" />
              <div className="flex flex-wrap gap-3">
                <Button>Generate idea</Button>
                <Button variant="outline">Save draft</Button>
                <Button variant="ghost">Preview</Button>
              </div>
            </CardContent>
            <CardFooter className="text-sm text-muted-foreground">
              Built with Prototyper UI + Base UI
            </CardFooter>
          </Card>

          <Card className="border-border/70 bg-muted/30">
            <CardHeader>
              <CardTitle>Platform entry points</CardTitle>
              <CardDescription>
                The broader Prototyper workflow is ready to layer in.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="rounded-lg border border-border/70 bg-background/70 px-4 py-3">
                MCP setup for assistants and IDE tooling
              </div>
              <div className="rounded-lg border border-border/70 bg-background/70 px-4 py-3">
                Skill sync for repeatable UI workflows
              </div>
              <div className="rounded-lg border border-border/70 bg-background/70 px-4 py-3">
                Design connection path into the web app
              </div>
              <div className="rounded-lg border border-border/70 bg-background/70 px-4 py-3">
                Starter components, tokens, and utilities already configured
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}
`;

/** Resolve which template to use — prompt interactively if TTY and no explicit choice */
export async function resolveTemplate(
  templateName: string | undefined,
): Promise<FrameworkTemplate> {
  if (templateName) {
    const tmpl = TEMPLATES[templateName];
    if (!tmpl) {
      throw new Error(
        `Unknown template "${templateName}". Available: ${TEMPLATE_NAMES.join(", ")}`,
      );
    }
    return tmpl;
  }

  // Interactive selection if TTY
  if (process.stdin.isTTY) {
    const choice = await p.select({
      message: "Which framework?",
      options: TEMPLATE_NAMES.map((name) => ({
        value: name,
        label: TEMPLATES[name].displayName,
        hint: TEMPLATES[name].description,
      })),
    });
    if (p.isCancel(choice)) {
      p.cancel("Cancelled.");
      process.exit(0);
    }
    return TEMPLATES[choice as string];
  }

  // Non-interactive default
  return TEMPLATES[DEFAULT_TEMPLATE];
}

/** Build the scaffold command array, replacing {name} with the actual project name */
export function buildScaffoldCommand(
  template: FrameworkTemplate,
  projectName: string,
): string[] {
  return template.scaffoldCommand.map((arg) =>
    arg === "{name}" ? projectName : arg,
  );
}

/** Execute post-setup steps for a template */
export async function runPostSetup(
  steps: PostSetupStep[],
  projectDir: string,
): Promise<void> {
  for (const step of steps) {
    switch (step.type) {
      case "write-file": {
        if (!step.path || step.content === undefined) break;
        const filePath = path.join(projectDir, step.path);
        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        fs.writeFileSync(filePath, step.content, "utf-8");
        break;
      }
      case "run-command": {
        if (!step.command || step.command.length === 0) break;
        const [cmd, ...args] = step.command;
        execFileSync(cmd, args, { cwd: projectDir, stdio: "pipe" });
        break;
      }
      case "modify-file": {
        // Reserved for future use
        break;
      }
    }
  }
}

function emitProgress(
  callback: CreateProjectOptions["onProgress"],
  step: CreateStepId,
  status: CreateStepStatus,
  message: string,
) {
  callback?.({ step, status, message });
}

function collectDependencies(
  ...results: Array<DependencyInstallResult | null | undefined>
): { dependencies: string[]; devDependencies: string[] } {
  const dependencies = new Set<string>();
  const devDependencies = new Set<string>();

  for (const result of results) {
    for (const dep of result?.dependencies ?? []) dependencies.add(dep);
    for (const dep of result?.devDependencies ?? []) devDependencies.add(dep);
  }

  return {
    dependencies: [...dependencies].sort(),
    devDependencies: [...devDependencies].sort(),
  };
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function formatPnpmAllowBuildsBlock(): string {
  return [
    "allowBuilds:",
    ...PNPM_BUILD_APPROVALS.map((dependency) => `  ${dependency}: true`),
    "",
  ].join("\n");
}

function findAllowBuildsBlock(lines: string[]): {
  start: number;
  end: number;
  baseIndent: string;
} | null {
  const start = lines.findIndex((line) =>
    /^\s*allowBuilds:\s*(?:#.*)?$/.test(line),
  );

  if (start === -1) return null;

  const baseIndent = lines[start].match(/^\s*/)?.[0] ?? "";
  let end = start + 1;

  while (end < lines.length) {
    const line = lines[end];

    if (line.trim() === "") break;

    if (line.trim().startsWith("#")) {
      end++;
      continue;
    }

    const indent = line.match(/^\s*/)?.[0].length ?? 0;
    if (indent <= baseIndent.length) break;
    end++;
  }

  return { start, end, baseIndent };
}

function upsertPnpmAllowBuilds(content: string): string {
  if (!content.trim()) return formatPnpmAllowBuildsBlock();

  const lines = content.split("\n");
  const block = findAllowBuildsBlock(lines);

  if (!block) {
    const prefix = content.endsWith("\n") ? content : `${content}\n`;
    return `${prefix}\n${formatPnpmAllowBuildsBlock()}`;
  }

  const childIndent = `${block.baseIndent}  `;
  const seen = new Set<string>();

  for (let index = block.start + 1; index < block.end; index++) {
    for (const dependency of PNPM_BUILD_APPROVALS) {
      const pattern = new RegExp(
        `^(\\s*)${escapeRegExp(dependency)}:\\s*(?:true|false)?(\\s*(?:#.*)?)$`,
      );
      const match = lines[index].match(pattern);

      if (!match) continue;

      seen.add(dependency);
      lines[index] = `${match[1]}${dependency}: true${match[2] ?? ""}`;
    }
  }

  const missing = PNPM_BUILD_APPROVALS.filter(
    (dependency) => !seen.has(dependency),
  );

  lines.splice(
    block.end,
    0,
    ...missing.map((dependency) => `${childIndent}${dependency}: true`),
  );

  return lines.join("\n");
}

export function ensurePnpmBuildApprovals(
  projectDir: string,
  packageManager = detectPackageManager(projectDir),
): boolean {
  if (packageManager !== "pnpm") return false;

  const workspacePath = path.join(projectDir, "pnpm-workspace.yaml");
  const current = fs.existsSync(workspacePath)
    ? fs.readFileSync(workspacePath, "utf-8")
    : "";
  const next = upsertPnpmAllowBuilds(current);

  if (next === current) return false;

  fs.writeFileSync(workspacePath, next, "utf-8");
  return true;
}

export async function createProject(
  name: string,
  options: CreateProjectOptions = {},
): Promise<CreateProjectResult> {
  const cwd = options.cwd ?? process.cwd();
  const projectDir = path.resolve(cwd, name);

  emitProgress(options.onProgress, "validate", "active", "Validating project");
  await waitForProgressPaint();
  if (!name || !isValidProjectName(name)) {
    emitProgress(
      options.onProgress,
      "validate",
      "failed",
      "Invalid project name",
    );
    throw new Error(
      `Invalid project name "${name}". Use lowercase letters, numbers, and hyphens (e.g. "my-app").`,
    );
  }

  if (fs.existsSync(projectDir)) {
    emitProgress(
      options.onProgress,
      "validate",
      "failed",
      `Directory "${name}" already exists`,
    );
    throw new Error(
      `Directory "${name}" already exists. Choose a different name or remove it first.`,
    );
  }

  const template = await resolveTemplate(options.template);
  emitProgress(
    options.onProgress,
    "validate",
    "done",
    `Using ${template.displayName}`,
  );
  await waitForProgressPaint();

  emitProgress(
    options.onProgress,
    "scaffold",
    "active",
    `Creating ${template.displayName} app`,
  );
  await waitForProgressPaint();
  try {
    const scaffoldCmd = buildScaffoldCommand(template, name);
    const [cmd, ...args] = scaffoldCmd;
    execFileSync(cmd, [...args, "--yes"], {
      cwd,
      stdio: "pipe",
    });
  } catch (err) {
    emitProgress(
      options.onProgress,
      "scaffold",
      "failed",
      `Failed to create ${template.displayName} app`,
    );
    const msg = err instanceof Error ? err.message : String(err);
    throw new Error(
      `Scaffold failed: ${msg}. Make sure the scaffold command is available and you have internet connectivity.`,
    );
  }
  emitProgress(
    options.onProgress,
    "scaffold",
    "done",
    `${template.displayName} app created`,
  );
  ensurePnpmBuildApprovals(projectDir);
  await waitForProgressPaint();

  emitProgress(
    options.onProgress,
    "post-setup",
    "active",
    template.postSetup.length > 0
      ? "Running post-setup steps"
      : "No template post-setup needed",
  );
  await waitForProgressPaint();
  if (template.postSetup.length > 0) {
    try {
      await runPostSetup(template.postSetup, projectDir);
    } catch (err) {
      emitProgress(
        options.onProgress,
        "post-setup",
        "failed",
        "Post-setup failed",
      );
      const msg = err instanceof Error ? err.message : String(err);
      throw new Error(`Post-setup failed: ${msg}`);
    }
  }
  emitProgress(
    options.onProgress,
    "post-setup",
    "done",
    template.postSetup.length > 0 ? "Post-setup complete" : "Skipped",
  );
  await waitForProgressPaint();

  emitProgress(
    options.onProgress,
    "extra-deps",
    "active",
    template.extraDeps.length > 0
      ? `Installing ${template.displayName} dependencies`
      : "No template dependencies to install",
  );
  await waitForProgressPaint();
  if (template.extraDeps.length > 0) {
    const pm = detectPackageManager(projectDir);
    try {
      execFileSync(pm, ["add", ...template.extraDeps], {
        cwd: projectDir,
        stdio: "pipe",
      });
    } catch (err) {
      emitProgress(
        options.onProgress,
        "extra-deps",
        "failed",
        "Extra dependency install failed",
      );
      const msg = err instanceof Error ? err.message : String(err);
      throw new Error(`Could not install extra deps: ${msg}`);
    }
  }
  emitProgress(
    options.onProgress,
    "extra-deps",
    "done",
    template.extraDeps.length > 0 ? "Extra dependencies installed" : "Skipped",
  );
  await waitForProgressPaint();

  emitProgress(
    options.onProgress,
    "init",
    "active",
    "Configuring Prototyper UI",
  );
  await waitForProgressPaint();
  let initResult: DependencyInstallResult | undefined;
  try {
    const initOutcome = await init(projectDir, {
      force: true,
      json: true,
      silent: true,
      css: template.paths.globalsCss,
    });
    initResult =
      initOutcome && typeof initOutcome === "object"
        ? (initOutcome as DependencyInstallResult)
        : undefined;
  } catch (err) {
    emitProgress(options.onProgress, "init", "failed", "Init failed");
    const msg = err instanceof Error ? err.message : String(err);
    throw new Error(`Init failed: ${msg}`);
  }
  emitProgress(options.onProgress, "init", "done", "Prototyper UI configured");
  await waitForProgressPaint();

  emitProgress(
    options.onProgress,
    "components",
    "active",
    "Adding starter components",
  );
  await waitForProgressPaint();
  let addResult: DependencyInstallResult | undefined;
  try {
    const addOutcome = await add(projectDir, STARTER_COMPONENTS, {
      force: true,
      install: false,
      json: true,
      silent: true,
    });
    addResult =
      addOutcome && typeof addOutcome === "object"
        ? (addOutcome as DependencyInstallResult)
        : undefined;
  } catch (err) {
    emitProgress(
      options.onProgress,
      "components",
      "failed",
      "Failed to add components",
    );
    const msg = err instanceof Error ? err.message : String(err);
    throw new Error(`Component installation failed: ${msg}`);
  }
  emitProgress(
    options.onProgress,
    "components",
    "done",
    `Added ${STARTER_COMPONENTS.length} starter components`,
  );
  await waitForProgressPaint();

  const pm = detectPackageManager(projectDir);
  const dependencySet = collectDependencies(initResult, addResult);
  emitProgress(
    options.onProgress,
    "install",
    "active",
    `Installing ${dependencySet.dependencies.length + dependencySet.devDependencies.length} Prototyper UI packages with ${pm}`,
  );
  await waitForProgressPaint();
  try {
    if (dependencySet.dependencies.length > 0) {
      execFileSync(pm, ["add", ...dependencySet.dependencies], {
        cwd: projectDir,
        stdio: "pipe",
      });
    }
    if (dependencySet.devDependencies.length > 0) {
      execFileSync(pm, ["add", "-D", ...dependencySet.devDependencies], {
        cwd: projectDir,
        stdio: "pipe",
      });
    }
  } catch (err) {
    emitProgress(
      options.onProgress,
      "install",
      "failed",
      "Automatic dependency install failed",
    );
    const msg = err instanceof Error ? err.message : String(err);
    throw new Error(
      `${msg}. Run ${pm} add ${dependencySet.dependencies.join(" ")} inside ${name}.`,
    );
  }
  emitProgress(
    options.onProgress,
    "install",
    "done",
    dependencySet.dependencies.length + dependencySet.devDependencies.length > 0
      ? "Prototyper UI dependencies installed"
      : "No additional dependencies needed",
  );
  await waitForProgressPaint();

  emitProgress(
    options.onProgress,
    "demo",
    "active",
    options.demo && template.name === "nextjs"
      ? "Writing demo page"
      : "No demo page requested",
  );
  await waitForProgressPaint();
  const hasDemoPage = !!options.demo && template.name === "nextjs";
  if (hasDemoPage) {
    const pagePath = path.join(projectDir, "src", "app", "page.tsx");
    try {
      fs.writeFileSync(pagePath, DEMO_PAGE, "utf-8");
    } catch (err) {
      emitProgress(
        options.onProgress,
        "demo",
        "failed",
        "Could not write demo page",
      );
      const msg = err instanceof Error ? err.message : String(err);
      throw new Error(`Could not write demo page.tsx: ${msg}`);
    }
  }
  emitProgress(
    options.onProgress,
    "demo",
    "done",
    hasDemoPage ? "Demo page written" : "Skipped",
  );
  await waitForProgressPaint();

  return {
    name,
    projectDir,
    template,
    packageManager: pm,
    starterComponents: [...STARTER_COMPONENTS],
    hasDemoPage,
  };
}

export async function create(name: string, options: CreateOptions) {
  p.intro(banner("Create"));

  const s = p.spinner();
  let spinnerActive = false;

  try {
    const result = await createProject(name, {
      ...options,
      onProgress(update) {
        if (update.status === "active") {
          if (spinnerActive) {
            s.stop("Done");
          }
          s.start(update.message);
          spinnerActive = true;
          return;
        }

        if (spinnerActive) {
          s.stop(update.message);
          spinnerActive = false;
        }
      },
    });

    if (spinnerActive) {
      s.stop("Project created");
    }

    p.log.success(
      `Created ${pc.cyan(result.name)} with ${pc.cyan(result.template.displayName)}`,
    );
    p.note(
      [
        `${pc.cyan(`cd ${result.name}`)}`,
        `${pc.cyan(`${result.packageManager} dev`)}`,
        "",
        "Starter components:",
        ...result.starterComponents.map(
          (component) => `  ${pc.dim("•")} ${component}`,
        ),
        "",
        result.hasDemoPage
          ? `Demo page at ${pc.cyan("http://localhost:3000")}`
          : `Add more components: ${pc.cyan("bunx @prototyperco/cli add")}`,
      ].join("\n"),
      "Next steps",
    );

    p.outro("Happy building!");
  } catch (err) {
    if (spinnerActive) {
      s.stop(pc.red("Create failed"));
    }

    const msg = err instanceof Error ? err.message : String(err);
    p.log.error(msg);
  }
}
