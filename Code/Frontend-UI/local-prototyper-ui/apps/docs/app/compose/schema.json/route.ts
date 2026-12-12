import { catalog } from "../catalog-instance";

export async function GET() {
  try {
    const schema = catalog.jsonSchema();

    return Response.json(schema, {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    });
  } catch (error) {
    return Response.json(
      { error: "Failed to generate compose JSON Schema" },
      { status: 500 },
    );
  }
}
