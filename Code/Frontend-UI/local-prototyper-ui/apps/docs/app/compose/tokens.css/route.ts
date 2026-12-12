import fs from "node:fs";
import path from "node:path";

export async function GET() {
  try {
    const tokensPath = path.join(
      process.cwd(),
      "registry",
      "prototyper-tokens.css",
    );
    const tokens = fs.readFileSync(tokensPath, "utf-8");
    return new Response(tokens, {
      headers: {
        "Content-Type": "text/css; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    });
  } catch (error) {
    return new Response("/* Error loading tokens */", { status: 500 });
  }
}
