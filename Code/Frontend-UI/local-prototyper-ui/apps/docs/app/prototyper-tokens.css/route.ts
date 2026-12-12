import fs from "node:fs";
import path from "node:path";

export function GET() {
  const tokensPath = path.join(process.cwd(), "registry/prototyper-tokens.css");
  const content = fs.readFileSync(tokensPath, "utf-8");

  return new Response(content, {
    headers: {
      "Content-Type": "text/css; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "Content-Disposition": 'attachment; filename="prototyper-tokens.css"',
    },
  });
}
