export interface IndexItem {
  name: string;
  type: string;
  description: string;
  category: string;
  dependencies: string[];
  registryDependencies: string[];
  docs?: { mdxPath?: string; examples?: string[] };
  catalog?: Record<string, unknown>;
}

export interface SearchResult {
  id: string;
  url: string;
  type: string;
  content: string;
}
