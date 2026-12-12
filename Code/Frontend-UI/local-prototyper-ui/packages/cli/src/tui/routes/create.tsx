import { useEffect, useState, startTransition } from "react";
import { useKeyboard } from "@opentui/react";
import { useTheme } from "../context/theme.js";
import { useRoute } from "../context/route.js";
import { useCommand } from "../context/command.js";
import { useToast } from "../ui/toast.js";
import {
  CREATE_STEP_ORDER,
  createProject,
  type CreateStepId,
  type CreateStepStatus,
} from "../../create.js";
import { TEMPLATES, TEMPLATE_NAMES } from "../../templates/index.js";

interface StepState {
  id: CreateStepId;
  label: string;
  status: "pending" | CreateStepStatus;
  message: string;
}

const INITIAL_STEPS: StepState[] = CREATE_STEP_ORDER.map((step) => ({
  id: step.id,
  label: step.label,
  status: "pending",
  message: "",
}));

const FIELD_ORDER = ["name", "template", "demo", "submit"] as const;

function nextTemplateIndex(current: number, delta: number): number {
  const length = TEMPLATE_NAMES.length;
  return (current + delta + length) % length;
}

function stepIcon(status: StepState["status"]): string {
  switch (status) {
    case "active":
      return "●";
    case "done":
      return "✓";
    case "failed":
      return "✗";
    default:
      return "○";
  }
}

async function waitForCreatePaint(): Promise<void> {
  await new Promise<void>((resolve) => setTimeout(resolve, 0));
}

export function CreateScreen() {
  const { colors } = useTheme();
  const { navigate } = useRoute();
  const { register, setSuspended } = useCommand();
  const toast = useToast();

  const [projectName, setProjectName] = useState("my-app");
  const [templateIndex, setTemplateIndex] = useState(0);
  const [includeDemo, setIncludeDemo] = useState(true);
  const [activeField, setActiveField] =
    useState<(typeof FIELD_ORDER)[number]>("name");
  const [steps, setSteps] = useState<StepState[]>(INITIAL_STEPS);
  const [isCreating, setIsCreating] = useState(false);
  const [statusMessage, setStatusMessage] = useState(
    "Ready to scaffold a new project.",
  );
  const [result, setResult] = useState<{
    packageManager: string;
    templateName: string;
    projectName: string;
  } | null>(null);

  useEffect(() => {
    const shouldSuspend = !isCreating && activeField === "name";
    setSuspended(shouldSuspend);
    return () => setSuspended(false);
  }, [setSuspended, activeField, isCreating]);

  useEffect(() => {
    return register([
      {
        title: "Back to home",
        value: "create.back",
        category: "Navigation",
        onSelect: () => {
          if (!isCreating) navigate({ type: "home" });
        },
      },
    ]);
  }, [register, navigate, isCreating]);

  const templateName = TEMPLATE_NAMES[templateIndex];
  const template = TEMPLATES[templateName];

  function updateStep(
    stepId: CreateStepId,
    status: StepState["status"],
    message: string,
  ) {
    if (message) {
      setStatusMessage(message);
    }
    startTransition(() => {
      setSteps((currentSteps) =>
        currentSteps.map((step) =>
          step.id === stepId ? { ...step, status, message } : step,
        ),
      );
    });
  }

  async function handleCreate() {
    if (isCreating) return;

    setIsCreating(true);
    setResult(null);
    setStatusMessage("Create confirmed. Starting project setup...");
    setSteps((current) =>
      current.map((step) =>
        step.id === "validate"
          ? { ...step, status: "active", message: "Starting project creation" }
          : { ...step, status: "pending", message: "" },
      ),
    );
    await waitForCreatePaint();

    try {
      const createResult = await createProject(projectName.trim(), {
        template: template.name,
        demo: includeDemo,
        onProgress(update) {
          updateStep(update.step, update.status, update.message);
        },
      });

      setResult({
        packageManager: createResult.packageManager,
        templateName: createResult.template.displayName,
        projectName: createResult.name,
      });
      setStatusMessage(`Project created. ${createResult.name} is ready.`);
      toast.success(`Created ${createResult.name}`);
    } catch (err) {
      setStatusMessage("Project creation failed.");
      toast.error(err);
    } finally {
      setIsCreating(false);
    }
  }

  useKeyboard((evt: any) => {
    if (isCreating) {
      if (evt.name === "escape") return;
      return;
    }

    if (evt.name === "escape") {
      navigate({ type: "home" });
      return;
    }

    if (evt.name === "up") {
      const currentIndex = FIELD_ORDER.indexOf(activeField);
      setActiveField(FIELD_ORDER[Math.max(0, currentIndex - 1)]);
      return;
    }

    if (evt.name === "down" || evt.name === "tab") {
      const currentIndex = FIELD_ORDER.indexOf(activeField);
      setActiveField(
        FIELD_ORDER[Math.min(FIELD_ORDER.length - 1, currentIndex + 1)],
      );
      return;
    }

    if (
      activeField === "template" &&
      (evt.name === "left" || evt.name === "right")
    ) {
      setTemplateIndex((current) =>
        nextTemplateIndex(current, evt.name === "right" ? 1 : -1),
      );
      return;
    }

    if (
      activeField === "demo" &&
      (evt.name === "left" || evt.name === "right")
    ) {
      setIncludeDemo((current) => !current);
      return;
    }

    if (evt.name === "return" && activeField === "submit") {
      void handleCreate();
      return;
    }

    if (activeField !== "name") return;

    if (evt.name === "backspace") {
      setProjectName((current) => current.slice(0, -1));
      return;
    }

    if (evt.sequence && evt.sequence.length === 1 && !evt.ctrl && !evt.alt) {
      const nextChar = evt.sequence;
      if (/^[a-z0-9-]$/i.test(nextChar)) {
        setProjectName((current) => `${current}${nextChar.toLowerCase()}`);
      }
    }
  });

  function fieldBorder(field: (typeof FIELD_ORDER)[number]) {
    return activeField === field ? colors.borderActive : colors.borderSubtle;
  }

  return (
    <box flexDirection="column" flexGrow={1} paddingLeft={1} paddingRight={1}>
      <box flexShrink={0} flexDirection="row" gap={2} paddingBottom={1}>
        <text content="Create Project" fg={colors.text} attributes={1} />
        <text content={process.cwd()} fg={colors.textMuted} />
      </box>

      <box flexGrow={1} flexDirection="row" gap={1}>
        <box width="45%" flexDirection="column" gap={1}>
          <box
            flexDirection="column"
            border
            borderStyle="rounded"
            borderColor={fieldBorder("name")}
            paddingLeft={1}
            paddingRight={1}
          >
            <text content="Project Name" fg={colors.textMuted} />
            <text
              content={projectName || "my-app"}
              fg={projectName ? colors.text : colors.textDim}
            />
          </box>

          <box
            flexDirection="column"
            border
            borderStyle="rounded"
            borderColor={fieldBorder("template")}
            paddingLeft={1}
            paddingRight={1}
          >
            <text content="Template" fg={colors.textMuted} />
            <text content={template.displayName} fg={colors.text} />
            <text content={template.description} fg={colors.textDim} />
          </box>

          <box
            flexDirection="column"
            border
            borderStyle="rounded"
            borderColor={fieldBorder("demo")}
            paddingLeft={1}
            paddingRight={1}
          >
            <text content="Demo Page" fg={colors.textMuted} />
            <text
              content={includeDemo ? "Enabled" : "Disabled"}
              fg={colors.text}
            />
          </box>

          <box
            flexDirection="column"
            border
            borderStyle="rounded"
            borderColor={isCreating ? colors.primary : fieldBorder("submit")}
            paddingLeft={1}
            paddingRight={1}
            backgroundColor={
              isCreating || activeField === "submit"
                ? colors.backgroundElement
                : undefined
            }
          >
            <text
              content={
                isCreating ? "● Create confirmed" : "Press Enter to create"
              }
              fg={isCreating ? colors.primary : colors.text}
            />
            <text
              content={
                isCreating
                  ? "Starting project setup..."
                  : "Scaffold a fresh Prototyper UI app"
              }
              fg={colors.textDim}
            />
          </box>

          <box flexDirection="column" gap={0}>
            <text
              content="Keys: ↑↓ move  ←→ change  Enter submit  1-7 routes  q quit  Esc back"
              fg={colors.textDim}
            />
          </box>
        </box>

        <box width="55%" flexDirection="column" gap={1}>
          <box
            flexDirection="column"
            border
            borderStyle="rounded"
            borderColor={isCreating ? colors.primary : colors.borderSubtle}
            paddingLeft={1}
            paddingRight={1}
          >
            <text content="Setup Progress" fg={colors.text} attributes={1} />
            <text
              content={statusMessage}
              fg={isCreating ? colors.primary : colors.textDim}
            />
            {steps.map((step) => (
              <box key={step.id} flexDirection="row" gap={1}>
                <text content={stepIcon(step.status)} fg={colors.primary} />
                <text content={step.label} fg={colors.text} />
                <text
                  content={step.message ? `— ${step.message}` : ""}
                  fg={colors.textDim}
                />
              </box>
            ))}
          </box>

          <box
            flexDirection="column"
            border
            borderStyle="rounded"
            borderColor={colors.borderSubtle}
            paddingLeft={1}
            paddingRight={1}
          >
            <text content="Template Details" fg={colors.text} attributes={1} />
            <text content={template.displayName} fg={colors.primary} />
            <text content={template.description} fg={colors.textMuted} />
            <text
              content={`Starter path: ${template.paths.globalsCss}`}
              fg={colors.textDim}
            />
          </box>

          {result && (
            <box flexDirection="column" gap={1}>
              <box
                flexDirection="column"
                border
                borderStyle="rounded"
                borderColor={colors.success}
                paddingLeft={1}
                paddingRight={1}
              >
                <text content="Next Steps" fg={colors.success} attributes={1} />
                <text content={`cd ${result.projectName}`} fg={colors.text} />
                <text
                  content={`${result.packageManager} dev`}
                  fg={colors.text}
                />
                <text content={result.templateName} fg={colors.textDim} />
              </box>

              <box
                flexDirection="column"
                border
                borderStyle="rounded"
                borderColor={colors.borderSubtle}
                paddingLeft={1}
                paddingRight={1}
              >
                <text
                  content="Platform Actions"
                  fg={colors.text}
                  attributes={1}
                />
                <text
                  content="Run from your new app directory when you're ready:"
                  fg={colors.textDim}
                />
                <box height={1} />
                <text
                  content="bunx @prototyperco/cli setup"
                  fg={colors.primary}
                />
                <text
                  content="Configure MCP and sync Prototyper skills in one step"
                  fg={colors.textDim}
                />
                <box height={1} />
                <text
                  content="Ask your agent to use design_create"
                  fg={colors.primary}
                />
                <text
                  content="Live preview auto-starts on the first design session when MCP is connected"
                  fg={colors.textDim}
                />
                <box height={1} />
                <text
                  content="Optional fallback: bunx @prototyperco/cli bridge start"
                  fg={colors.textDim}
                />
                <text
                  content="Use manual bridge start only for debugging or direct API access"
                  fg={colors.textDim}
                />
                <box height={1} />
                <text
                  content="Or stay in the TUI: 7 Settings  •  m AI setup  •  k Skills  •  d Design"
                  fg={colors.textDim}
                />
              </box>
            </box>
          )}
        </box>
      </box>
    </box>
  );
}
