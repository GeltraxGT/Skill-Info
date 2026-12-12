const MAX_CACHE_SIZE = 50;

const textCache = new Map<string, string>();

export function getCachedText(key: string): string | undefined {
  return textCache.get(key);
}

export function setCachedText(key: string, value: string): void {
  if (textCache.size >= MAX_CACHE_SIZE) {
    const firstKey = textCache.keys().next().value;
    if (firstKey !== undefined) {
      textCache.delete(firstKey);
    }
  }

  textCache.set(key, value);
}

export async function fetchCachedText(
  url: string,
  options?: { signal?: AbortSignal },
): Promise<string> {
  const cached = getCachedText(url);
  if (cached !== undefined) return cached;

  const response = await fetch(url, { signal: options?.signal });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }

  const text = await response.text();
  setCachedText(url, text);
  return text;
}
