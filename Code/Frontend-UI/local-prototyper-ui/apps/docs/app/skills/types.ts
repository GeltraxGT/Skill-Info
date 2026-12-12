export interface SkillTool {
  name: string;
  description: string;
  usage: string;
}

export interface SkillInstallMethod {
  id: string;
  label: string;
  command: string;
  description?: string;
}

export interface Skill {
  id: string;
  name: string;
  tagline: string;
  description: string;
  author: { name: string; url?: string };
  version: string;
  category: string;
  tags: string[];
  tools: SkillTool[];
  installMethods: SkillInstallMethod[];
  features: string[];
  gradient?: { from: string; to: string };
  verified: boolean;
  status: "stable" | "beta" | "experimental";
}
