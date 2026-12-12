import path from "node:path";

/**
 * Validate that a target file path is safe to write within a project root.
 * Rejects directory traversal, null bytes, URL-encoded attacks, Windows
 * absolute paths, control characters, and other malicious patterns.
 */
export function isSafeTarget(target: string, projectRoot: string): boolean {
  // Empty or whitespace-only
  if (!target || !target.trim()) return false;

  // Null bytes
  if (target.includes("\0")) return false;

  // Control characters (U+0001–U+001F except tab/newline which are unlikely in paths)
  if (/[\x01-\x08\x0b\x0c\x0e-\x1f]/.test(target)) return false;

  // URL-encoded traversal: %2e = '.', %2f = '/', %5c = '\'
  const decoded = target.toLowerCase();
  if (/%2e/i.test(target) || /%2f/i.test(target) || /%5c/i.test(target)) {
    return false;
  }

  // Windows absolute paths: C:\, D:\, \\UNC
  if (/^[a-zA-Z]:[/\\]/.test(target) || target.startsWith("\\\\")) {
    return false;
  }

  // Unix absolute paths
  if (target.startsWith("/")) return false;

  // Home directory expansion
  if (target.startsWith("~")) return false;

  // Normalize and check for traversal
  const normalized = path.normalize(target);
  if (normalized.startsWith("..") || normalized.includes(`..${path.sep}`)) {
    return false;
  }

  // Also check with forward slashes (cross-platform)
  if (normalized.includes("../") || normalized.includes("..\\")) {
    return false;
  }

  // Very long paths (potential buffer overflow / DoS)
  if (target.length > 500) return false;

  // Resolve and verify it stays within projectRoot
  const resolved = path.resolve(projectRoot, target);
  const resolvedRoot = path.resolve(projectRoot);
  if (
    !resolved.startsWith(resolvedRoot + path.sep) &&
    resolved !== resolvedRoot
  ) {
    return false;
  }

  return true;
}
