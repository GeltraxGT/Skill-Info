import { autoFixSpec } from "@prototyperco/compose/core";
import { catalog } from "../catalog-instance";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { spec, autofix } = body;

    if (!spec || typeof spec !== "object") {
      return Response.json(
        { error: "Request body must include a `spec` object." },
        { status: 400 },
      );
    }

    // Run catalog validation (structural + per-element prop checks)
    const result = catalog.validate(spec);

    // Optionally auto-fix common issues
    let fixed: { spec: unknown; fixes: string[] } | undefined;
    if (autofix && !result.valid) {
      const { spec: fixedSpec, fixes } = autoFixSpec(spec);
      fixed = { spec: fixedSpec, fixes };
    }

    return Response.json({
      valid: result.valid,
      issues: result.issues,
      ...(fixed ? { fixed } : {}),
    });
  } catch (error) {
    const message =
      error instanceof SyntaxError
        ? "Invalid JSON in request body."
        : "Validation failed unexpectedly.";

    return Response.json({ error: message }, { status: 400 });
  }
}
