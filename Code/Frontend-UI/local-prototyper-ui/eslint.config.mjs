import config from "@prototyperco/eslint-config";

/** @type {import("eslint").Linter.Config[]} */
export default [
  {
    ignores: ["**/dist/", "**/.next/", "**/node_modules/", "context/"],
  },
  ...config,
];
