"use client";

import { Tab, Tabs } from "fumadocs-ui/components/tabs";

const STORAGE_KEY = "prototyper-ui-pm";
const PM_ORDER = ["cli", "pnpm", "npm", "yarn", "bun"] as const;
type PackageManager = (typeof PM_ORDER)[number];

interface PackageManagersProps {
  commands: Partial<Record<PackageManager, string>>;
}

export function PackageManagers({ commands }: PackageManagersProps) {
  // Preserve insertion order but follow conventional PM ordering
  const entries = PM_ORDER.filter((pm) => pm in commands);

  if (entries.length === 0) return null;

  return (
    <Tabs groupId={STORAGE_KEY} persist items={entries} defaultIndex={0}>
      {entries.map((pm) => (
        <Tab key={pm} value={pm}>
          <pre>
            <code>{commands[pm]}</code>
          </pre>
        </Tab>
      ))}
    </Tabs>
  );
}
