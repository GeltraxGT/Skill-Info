import fs from "node:fs";
import path from "node:path";

const SKILL_DIR = path.join(process.cwd(), "skill");

const CONTENT_TYPES: Record<string, string> = {
  ".mjs": "application/javascript",
  ".js": "application/javascript",
  ".md": "text/plain; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path: pathParts } = await params;

  // Security: prevent path traversal
  const relativePath = pathParts.join("/");
  if (relativePath.includes("..")) {
    return new Response("Forbidden", { status: 403 });
  }

  const filePath = path.join(SKILL_DIR, ...pathParts);

  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    return new Response(`Skill file "${relativePath}" not found.`, {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const ext = path.extname(filePath);
  const contentType = CONTENT_TYPES[ext] ?? "text/plain; charset=utf-8";
  const content = fs.readFileSync(filePath, "utf-8");

  return new Response(content, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
