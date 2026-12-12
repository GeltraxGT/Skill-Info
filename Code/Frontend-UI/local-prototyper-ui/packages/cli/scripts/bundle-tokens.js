import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tokensPath = path.resolve(
  __dirname,
  "../../../apps/docs/registry/prototyper-tokens.css",
);
const outPath = path.resolve(__dirname, "../src/tokens.ts");

const css = fs.readFileSync(tokensPath, "utf-8");
const escapedCss = css
  .replaceAll("\\", "\\\\")
  .replaceAll("`", "\\`")
  .replaceAll("${", "\\${");

const output = `// Auto-generated — do not edit. Run \`pnpm build:tokens\` to regenerate.
export const TOKENS_CSS = String.raw\`${escapedCss}\`;
`;

fs.writeFileSync(outPath, output, "utf-8");
console.log(`Bundled tokens → ${path.relative(process.cwd(), outPath)}`);
