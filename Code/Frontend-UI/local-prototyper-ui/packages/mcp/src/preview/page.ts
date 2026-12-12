// =============================================================================
// Preview HTML Page — redirect to docs site preview
// =============================================================================

/**
 * Generate the HTML page served at the sidecar root.
 * The actual rendering now lives in the docs site at /design — this page
 * simply tells the user where to go.
 */
export function generatePreviewHTML(): string {
  const previewBase =
    process.env.PROTOTYPER_PREVIEW_BASE_URL || "https://prototyper-ui.com";
  const designUrl = `${previewBase}/design`;
  return `<!DOCTYPE html>
<html>
<head><title>Prototyper Live Canvas</title></head>
<body style="font-family:system-ui;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#fafafa">
  <div style="text-align:center;max-width:400px">
    <h1 style="font-size:1.5rem;margin-bottom:0.5rem">Prototyper Live Canvas</h1>
    <p style="color:#666;margin-bottom:1rem">This is the API server for live design previews.</p>
    <p style="color:#666">Open the preview at:</p>
    <a href="${designUrl}" style="color:#6366f1;font-size:1.1rem">${designUrl}</a>
  </div>
</body>
</html>`;
}
