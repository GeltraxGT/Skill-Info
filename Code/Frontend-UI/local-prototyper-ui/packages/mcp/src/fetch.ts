import { USER_AGENT } from "./constants.js";

const FETCH_TIMEOUT = 10_000; // 10 seconds

/** Maximum response body size: 5 MB */
export const MAX_RESPONSE_SIZE = 5_242_880;

/**
 * Check Content-Length header and throw if it exceeds the limit.
 * If no Content-Length, read the body with a streaming byte counter.
 */
async function readBoundedText(response: Response): Promise<string> {
  const contentLength = response.headers?.get("content-length") ?? null;
  if (contentLength !== null) {
    const size = parseInt(contentLength, 10);
    if (!Number.isNaN(size) && size > MAX_RESPONSE_SIZE) {
      throw new Error(
        `Response too large (${size} bytes, limit ${MAX_RESPONSE_SIZE})`,
      );
    }
  }

  // Stream-read with byte counter for responses without Content-Length
  if (!response.body) {
    return response.text();
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let result = "";
  let totalBytes = 0;

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;

    totalBytes += value.byteLength;
    if (totalBytes > MAX_RESPONSE_SIZE) {
      reader.cancel();
      throw new Error(
        `Response too large (exceeded ${MAX_RESPONSE_SIZE} bytes)`,
      );
    }

    result += decoder.decode(value, { stream: true });
  }

  // Flush any remaining bytes in the decoder
  result += decoder.decode();
  return result;
}

export async function fetchText(url: string): Promise<string> {
  const response = await fetch(url, {
    headers: { "User-Agent": USER_AGENT },
    signal: AbortSignal.timeout(FETCH_TIMEOUT),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return readBoundedText(response);
}

export async function fetchJSON<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
    signal: AbortSignal.timeout(FETCH_TIMEOUT),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  const text = await readBoundedText(response);
  return JSON.parse(text) as T;
}
