export interface PostSetupStep {
  type: "write-file" | "modify-file" | "run-command";
  description: string;
  path?: string;
  content?: string;
  command?: string[];
}

export interface FrameworkTemplate {
  name: string;
  displayName: string;
  description: string;
  /** Command to scaffold the project — use {name} as placeholder for project name */
  scaffoldCommand: string[];
  /** Additional dependencies to install after scaffolding */
  extraDeps: string[];
  /** Post-scaffold setup steps */
  postSetup: PostSetupStep[];
  /** File paths for this framework (relative to project root) */
  paths: {
    globalsCss: string;
    componentsDir: string;
    libDir: string;
  };
}

export const TEMPLATES: Record<string, FrameworkTemplate> = {
  nextjs: {
    name: "nextjs",
    displayName: "Next.js",
    description: "React framework with SSR and file-based routing",
    scaffoldCommand: [
      "npx",
      "create-next-app@latest",
      "{name}",
      "--typescript",
      "--tailwind",
      "--eslint",
      "--app",
      "--src-dir",
      "--import-alias",
      "@/*",
      "--skip-install",
    ],
    extraDeps: [],
    postSetup: [],
    paths: {
      globalsCss: "src/app/globals.css",
      componentsDir: "src/components",
      libDir: "src/lib",
    },
  },
  vite: {
    name: "vite",
    displayName: "Vite + React",
    description: "Fast build tool with React and TypeScript",
    scaffoldCommand: [
      "npx",
      "create-vite@latest",
      "{name}",
      "--template",
      "react-ts",
    ],
    extraDeps: ["tailwindcss", "@tailwindcss/postcss", "postcss"],
    postSetup: [
      {
        type: "write-file",
        description: "Create postcss.config.js",
        path: "postcss.config.js",
        content: `export default {\n  plugins: {\n    "@tailwindcss/postcss": {},\n  },\n};\n`,
      },
      {
        type: "write-file",
        description: "Create Tailwind globals",
        path: "src/index.css",
        content: `@import "tailwindcss";\n`,
      },
    ],
    paths: {
      globalsCss: "src/index.css",
      componentsDir: "src/components",
      libDir: "src/lib",
    },
  },
  remix: {
    name: "remix",
    displayName: "Remix",
    description: "Full-stack React framework with nested routing",
    scaffoldCommand: ["npx", "create-remix@latest", "{name}", "--typescript"],
    extraDeps: ["tailwindcss", "@tailwindcss/postcss", "postcss"],
    postSetup: [
      {
        type: "write-file",
        description: "Create postcss.config.js",
        path: "postcss.config.js",
        content: `export default {\n  plugins: {\n    "@tailwindcss/postcss": {},\n  },\n};\n`,
      },
    ],
    paths: {
      globalsCss: "app/globals.css",
      componentsDir: "app/components",
      libDir: "app/lib",
    },
  },
  astro: {
    name: "astro",
    displayName: "Astro",
    description: "Content-focused framework with React islands",
    scaffoldCommand: [
      "npx",
      "create-astro@latest",
      "{name}",
      "--template",
      "basics",
      "--typescript",
      "strict",
    ],
    extraDeps: ["@astrojs/react", "@astrojs/tailwind", "tailwindcss"],
    postSetup: [
      {
        type: "run-command",
        description: "Add React integration",
        command: ["npx", "astro", "add", "react", "--yes"],
      },
      {
        type: "run-command",
        description: "Add Tailwind integration",
        command: ["npx", "astro", "add", "tailwind", "--yes"],
      },
    ],
    paths: {
      globalsCss: "src/styles/globals.css",
      componentsDir: "src/components",
      libDir: "src/lib",
    },
  },
};

export const TEMPLATE_NAMES = Object.keys(TEMPLATES);
export const DEFAULT_TEMPLATE = "nextjs";
