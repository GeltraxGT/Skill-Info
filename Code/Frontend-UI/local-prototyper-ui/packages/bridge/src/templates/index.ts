// =============================================================================
// Template Registry — Pre-built design specs
// =============================================================================

import type { Spec } from "../types.js";

// tsup (esbuild) handles JSON imports natively
import landingPage from "./landing-page.json";
import dashboard from "./dashboard.json";
import settings from "./settings.json";
import login from "./login.json";
import blogPost from "./blog-post.json";
import pricing from "./pricing.json";
import notFound from "./404.json";
import onboarding from "./onboarding.json";

// ---------------------------------------------------------------------------
// Template metadata
// ---------------------------------------------------------------------------

export interface TemplateInfo {
  id: string;
  name: string;
  description: string;
  elementCount: number;
  category: "page" | "app" | "form" | "utility";
}

export const templates: TemplateInfo[] = [
  {
    id: "landing-page",
    name: "Landing Page",
    description: "Hero, features, pricing, CTA",
    elementCount: 67,
    category: "page",
  },
  {
    id: "dashboard",
    name: "Dashboard",
    description: "KPIs, charts, activity feed, quick actions",
    elementCount: 53,
    category: "app",
  },
  {
    id: "settings",
    name: "Settings",
    description: "Profile, notifications, appearance, danger zone",
    elementCount: 35,
    category: "app",
  },
  {
    id: "login",
    name: "Login",
    description: "Email/password form with social sign-in",
    elementCount: 16,
    category: "form",
  },
  {
    id: "blog-post",
    name: "Blog Post",
    description: "Article with hero, content, related posts",
    elementCount: 27,
    category: "page",
  },
  {
    id: "pricing",
    name: "Pricing",
    description: "3-tier pricing grid with FAQ",
    elementCount: 49,
    category: "page",
  },
  {
    id: "404",
    name: "404 Error",
    description: "Centered error page with navigation",
    elementCount: 9,
    category: "utility",
  },
  {
    id: "onboarding",
    name: "Onboarding",
    description: "Progress bar, form fields, step navigation",
    elementCount: 26,
    category: "form",
  },
];

// ---------------------------------------------------------------------------
// Spec lookup
// ---------------------------------------------------------------------------

const specMap: Record<string, Spec> = {
  "landing-page": landingPage as unknown as Spec,
  dashboard: dashboard as unknown as Spec,
  settings: settings as unknown as Spec,
  login: login as unknown as Spec,
  "blog-post": blogPost as unknown as Spec,
  pricing: pricing as unknown as Spec,
  "404": notFound as unknown as Spec,
  onboarding: onboarding as unknown as Spec,
};

export function getTemplateSpec(id: string): Spec | null {
  return specMap[id] ?? null;
}
