import { buildSystemPrompt } from "@prototyperco/compose/catalog";
import { catalog } from "../catalog-instance";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const mode = searchParams.get("mode") as "generate" | "chat" | null;
    const rulesParam = searchParams.get("rules");
    const customRules = rulesParam
      ? rulesParam.split(",").map((r) => r.trim())
      : undefined;

    const prompt = buildSystemPrompt(catalog, {
      mode: mode || "generate",
      customRules,
    });

    return new Response(prompt, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    });
  } catch (error) {
    return new Response("Error generating compose prompt", { status: 500 });
  }
}
