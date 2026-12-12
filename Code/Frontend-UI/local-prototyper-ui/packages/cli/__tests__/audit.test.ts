import { describe, it, expect } from "vitest";
import { extractComponentImports } from "../src/audit.js";

describe("audit — extractComponentImports", () => {
  it("finds imports from @/components/proto/*", () => {
    const content = `
import { Button } from "@/components/proto/button";
import { Card, CardHeader } from "@/components/proto/card";
`;
    const result = extractComponentImports(content);
    expect(result).toEqual(["button", "card"]);
  });

  it("finds imports from @/components/ui/*", () => {
    const content = `
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList } from "@/components/ui/tabs";
`;
    const result = extractComponentImports(content);
    expect(result).toEqual(["switch", "tabs"]);
  });

  it("handles single-quoted imports", () => {
    const content = `
import { Button } from '@/components/proto/button';
`;
    const result = extractComponentImports(content);
    expect(result).toEqual(["button"]);
  });

  it("handles named imports with multiple specifiers", () => {
    const content = `
import { Dialog, DialogTitle, DialogDescription } from "@/components/proto/dialog";
`;
    const result = extractComponentImports(content);
    expect(result).toEqual(["dialog"]);
  });

  it("handles type imports", () => {
    const content = `
import type { ButtonProps } from "@/components/proto/button";
`;
    const result = extractComponentImports(content);
    expect(result).toEqual(["button"]);
  });

  it("handles default imports", () => {
    const content = `
import Button from "@/components/proto/button";
`;
    const result = extractComponentImports(content);
    expect(result).toEqual(["button"]);
  });

  it("handles custom alias from config", () => {
    const content = `
import { Button } from "@/ui/button";
import { Card } from "@/ui/card";
`;
    const result = extractComponentImports(content, "@/ui");
    expect(result).toEqual(["button", "card"]);
  });

  it("deduplicates components imported in multiple ways", () => {
    const content = `
import { Button } from "@/components/proto/button";
import type { ButtonProps } from "@/components/proto/button";
`;
    const result = extractComponentImports(content);
    expect(result).toEqual(["button"]);
  });

  it("returns empty for files with no Prototyper UI imports", () => {
    const content = `
import React from "react";
import { useState } from "react";
import { clsx } from "clsx";
`;
    const result = extractComponentImports(content);
    expect(result).toEqual([]);
  });

  it("does not match imports from other packages", () => {
    const content = `
import { Button } from "@radix-ui/react-button";
import { Card } from "@/components/custom/card";
`;
    const result = extractComponentImports(content);
    expect(result).toEqual([]);
  });

  it("handles mixed proto and ui imports", () => {
    const content = `
import { Button } from "@/components/proto/button";
import { Switch } from "@/components/ui/switch";
import { RadioGroup } from "@/components/proto/radio-group";
`;
    const result = extractComponentImports(content);
    expect(result).toEqual(["button", "radio-group", "switch"]);
  });

  it("handles kebab-case component names", () => {
    const content = `
import { NumberField } from "@/components/proto/number-field";
import { RadioGroup } from "@/components/proto/radio-group";
import { ToggleGroup } from "@/components/proto/toggle-group";
`;
    const result = extractComponentImports(content);
    expect(result).toEqual(["number-field", "radio-group", "toggle-group"]);
  });

  it("handles re-exports and barrel imports correctly", () => {
    const content = `
import * as Dialog from "@/components/proto/dialog";
`;
    const result = extractComponentImports(content);
    expect(result).toEqual(["dialog"]);
  });
});

describe("audit — installed vs missing detection", () => {
  // These tests validate the classification logic using extractComponentImports
  // and a simulated installed set, matching the auditPage logic

  function classifyImports(
    content: string,
    installedSet: Set<string>,
    protoAlias?: string,
  ) {
    const imports = extractComponentImports(content, protoAlias);
    return {
      installed: imports.filter((name) => installedSet.has(name)),
      missing: imports.filter((name) => !installedSet.has(name)),
    };
  }

  it("detects installed vs missing components", () => {
    const content = `
import { Button } from "@/components/proto/button";
import { Card } from "@/components/proto/card";
import { Tabs } from "@/components/proto/tabs";
import { Switch } from "@/components/proto/switch";
import { RadioGroup } from "@/components/proto/radio-group";
`;
    const installed = new Set(["button", "card", "tabs"]);
    const result = classifyImports(content, installed);

    expect(result.installed).toEqual(["button", "card", "tabs"]);
    expect(result.missing).toEqual(["radio-group", "switch"]);
  });

  it("reports correct install command for missing components", () => {
    const content = `
import { Switch } from "@/components/proto/switch";
import { RadioGroup } from "@/components/proto/radio-group";
`;
    const installed = new Set<string>();
    const result = classifyImports(content, installed);
    const command =
      result.missing.length > 0
        ? `bunx @prototyperco/cli add ${result.missing.join(" ")}`
        : "";

    expect(command).toBe("bunx @prototyperco/cli add radio-group switch");
  });

  it("reports no missing when all are installed", () => {
    const content = `
import { Button } from "@/components/proto/button";
import { Card } from "@/components/proto/card";
`;
    const installed = new Set(["button", "card"]);
    const result = classifyImports(content, installed);

    expect(result.installed).toEqual(["button", "card"]);
    expect(result.missing).toEqual([]);
  });

  it("handles files with no imports", () => {
    const content = `
export default function Page() {
  return <div>Hello</div>;
}
`;
    const installed = new Set(["button"]);
    const result = classifyImports(content, installed);

    expect(result.installed).toEqual([]);
    expect(result.missing).toEqual([]);
  });
});

describe("audit — JSON output structure", () => {
  it("produces valid JSON result shape", () => {
    const content = `
import { Button } from "@/components/proto/button";
import { Switch } from "@/components/proto/switch";
`;
    const installed = new Set(["button"]);
    const imports = extractComponentImports(content);
    const installedComponents = imports.filter((name) => installed.has(name));
    const missingComponents = imports.filter((name) => !installed.has(name));

    const result = {
      file: "app/settings/page.tsx",
      installed: installedComponents,
      missing: missingComponents,
      command:
        missingComponents.length > 0
          ? `bunx @prototyperco/cli add ${missingComponents.join(" ")}`
          : "",
    };

    expect(result).toEqual({
      file: "app/settings/page.tsx",
      installed: ["button"],
      missing: ["switch"],
      command: "bunx @prototyperco/cli add switch",
    });
  });
});
