import { BASE_URL } from "./constants.js";
import { fetchJSON } from "./fetch.js";
import { fetchWithCache } from "./cache.js";
import type { SearchResult } from "./types.js";

/** Primary search: use fumadocs /api/search endpoint. Returns null on failure. */
export async function searchViaAPI(query: string): Promise<string | null> {
  try {
    const url = `${BASE_URL}/api/search?query=${encodeURIComponent(query)}`;
    const data = await fetchJSON<SearchResult[]>(url);

    if (!Array.isArray(data) || data.length === 0) {
      return `No results found for "${query}". Try different search terms or use \`list_components\` to browse.`;
    }

    // Build title map from page-type results
    const pageTitles = new Map<string, string>();
    for (const item of data) {
      if (item.type === "page") {
        const pageUrl = item.url.split("#")[0];
        const title = item.content.replace(/<\/?mark>/g, "").trim();
        if (title) pageTitles.set(pageUrl, title);
      }
    }

    // Group results by page URL (strip fragment)
    const pages = new Map<
      string,
      { title: string; url: string; matches: string[] }
    >();

    for (const item of data) {
      const pageUrl = item.url.split("#")[0];
      if (!pages.has(pageUrl)) {
        pages.set(pageUrl, {
          title: pageTitles.get(pageUrl) || pageUrl.split("/").pop() || pageUrl,
          url: pageUrl,
          matches: [],
        });
      }
      const page = pages.get(pageUrl)!;
      if (page.matches.length < 3) {
        // Convert <mark> to **bold**
        const content = item.content
          .replace(/<mark>/g, "**")
          .replace(/<\/mark>/g, "**")
          .replace(/\n/g, " ")
          .trim();
        if (content) page.matches.push(`- ${content}`);
      }
    }

    // Take top 8 pages
    const topPages = Array.from(pages.values()).slice(0, 8);

    const output = topPages
      .map(
        (p) =>
          `### ${p.title}\nURL: ${BASE_URL}${p.url}\n${p.matches.join("\n")}`,
      )
      .join("\n\n");

    return `# Search results for "${query}"\n\n${output}`;
  } catch {
    return null; // Fall through to fallback
  }
}

/** Fallback: search llms.txt component index only (lightweight). */
export async function searchFallback(query: string): Promise<string> {
  const text = await fetchWithCache(`${BASE_URL}/llms.txt`);
  const queryLower = query.toLowerCase();
  const terms = queryLower.split(/\s+/);

  const matches: string[] = [];
  for (const line of text.split("\n")) {
    if (terms.some((t) => line.toLowerCase().includes(t))) {
      matches.push(line);
    }
  }

  if (matches.length === 0) {
    return `No results found for "${query}". Try different search terms or use \`list_components\` to browse.`;
  }

  return `# Search results for "${query}" (index search)\n\n${matches.slice(0, 15).join("\n")}`;
}
