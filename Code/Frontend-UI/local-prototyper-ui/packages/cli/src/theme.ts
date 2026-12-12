import fs from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { loadConfig } from "./config.js";
import {
  generateThemeCSS,
  getDefaultTheme,
  type ThemeParams,
} from "./theme-generate.js";

interface ThemeExportOptions {
  output?: string;
  json?: boolean;
}

export async function themeExport(options: ThemeExportOptions): Promise<void> {
  const cwd = process.cwd();
  const config = loadConfig(cwd);

  // Read theme defaults from prototyper.json if available
  const defaults = getDefaultTheme();
  const configTheme = config?.raw?.theme;
  if (configTheme) {
    if (configTheme.hue !== undefined) defaults.hue = configTheme.hue;
    if (configTheme.chroma !== undefined) defaults.chroma = configTheme.chroma;
    if (configTheme.grayChroma !== undefined)
      defaults.grayChroma = configTheme.grayChroma;
    if (configTheme.radius !== undefined) defaults.radius = configTheme.radius;
    if (configTheme.font !== undefined) defaults.font = configTheme.font;
  }

  // JSON mode: output defaults (or config values) and exit
  if (options.json) {
    const css = generateThemeCSS(defaults);
    console.log(
      JSON.stringify(
        {
          params: defaults,
          css,
        },
        null,
        2,
      ),
    );
    return;
  }

  // Interactive mode: prompt for values
  p.intro(pc.cyan("Theme Export"));

  if (configTheme) {
    p.log.info(`Using theme from ${pc.bold("prototyper.json")} as defaults`);
  }

  const hue = await p.text({
    message: "Primary hue (0-360)",
    placeholder: String(defaults.hue),
    defaultValue: String(defaults.hue),
    validate: (v) => {
      const n = Number(v);
      if (isNaN(n) || n < 0 || n > 360)
        return "Must be a number between 0 and 360";
    },
  });
  if (p.isCancel(hue)) return;

  const chroma = await p.text({
    message: "Primary chroma (0-0.4)",
    placeholder: String(defaults.chroma),
    defaultValue: String(defaults.chroma),
    validate: (v) => {
      const n = Number(v);
      if (isNaN(n) || n < 0 || n > 0.4)
        return "Must be a number between 0 and 0.4";
    },
  });
  if (p.isCancel(chroma)) return;

  const grayChroma = await p.text({
    message: "Gray chroma (0-0.03)",
    placeholder: String(defaults.grayChroma),
    defaultValue: String(defaults.grayChroma),
    validate: (v) => {
      const n = Number(v);
      if (isNaN(n) || n < 0 || n > 0.03)
        return "Must be a number between 0 and 0.03";
    },
  });
  if (p.isCancel(grayChroma)) return;

  const radius = await p.text({
    message: "Border radius (px)",
    placeholder: String(defaults.radius),
    defaultValue: String(defaults.radius),
    validate: (v) => {
      const n = Number(v);
      if (isNaN(n) || n < 0) return "Must be a non-negative number";
    },
  });
  if (p.isCancel(radius)) return;

  const font = await p.text({
    message: "Font family",
    placeholder: defaults.font,
    defaultValue: defaults.font,
  });
  if (p.isCancel(font)) return;

  const params: ThemeParams = {
    hue: Number(hue),
    chroma: Number(chroma),
    grayChroma: Number(grayChroma),
    radius: Number(radius),
    font: String(font),
  };

  const css = generateThemeCSS(params);

  if (options.output) {
    const outPath = path.resolve(cwd, options.output);
    const dir = path.dirname(outPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (fs.existsSync(outPath)) {
      // Replace only the :root and .dark blocks using sentinel comments
      const existing = fs.readFileSync(outPath, "utf-8");
      const rootRegex =
        /\/\*\s*={3,}[\s\S]*?COLOR TOKENS — Light Mode[\s\S]*?\n:root\s*\{[\s\S]*?\n\}/;
      const darkRegex =
        /\/\*\s*={3,}[\s\S]*?COLOR TOKENS — Dark Mode[\s\S]*?\n\.dark\s*\{[\s\S]*?\n\}/;

      if (rootRegex.test(existing) && darkRegex.test(existing)) {
        // Extract the two sections from generated CSS
        const genRootMatch = css.match(
          /(\/\*\s*={3,}[\s\S]*?COLOR TOKENS — Light Mode[\s\S]*?\n:root\s*\{[\s\S]*?\n\})/,
        );
        const genDarkMatch = css.match(
          /(\/\*\s*={3,}[\s\S]*?COLOR TOKENS — Dark Mode[\s\S]*?\n\.dark\s*\{[\s\S]*?\n\})/,
        );

        if (genRootMatch && genDarkMatch) {
          let result = existing.replace(rootRegex, genRootMatch[1]);
          result = result.replace(darkRegex, genDarkMatch[1]);
          fs.writeFileSync(outPath, result, "utf-8");
          p.log.success(`Theme tokens replaced in ${pc.bold(options.output)}`);
          p.outro("Done!");
          return;
        }
      }

      // If no existing token blocks found, append
      fs.appendFileSync(outPath, "\n\n" + css + "\n", "utf-8");
      p.log.success(`Theme tokens appended to ${pc.bold(options.output)}`);
    } else {
      fs.writeFileSync(outPath, css + "\n", "utf-8");
      p.log.success(`Theme tokens written to ${pc.bold(options.output)}`);
    }
  } else {
    // Output to stdout
    console.log(css);
  }

  p.outro("Done!");
}
