import { source } from "@/lib/source";
import { createSearchAPI } from "fumadocs-core/search/server";
import { skills } from "@/app/skills/data";

export const { GET } = createSearchAPI("advanced", {
  indexes: [
    ...source.getPages().map((page) => ({
      title: page.data.title,
      description: page.data.description,
      url: page.url,
      id: page.url,
      structuredData: page.data.structuredData,
    })),
    ...skills.map((skill) => ({
      title: skill.name,
      description: skill.tagline,
      url: `/skills/${skill.id}`,
      id: `/skills/${skill.id}`,
      structuredData: {
        headings: [],
        contents: [
          { heading: undefined, content: skill.description },
          { heading: undefined, content: skill.tags.join(", ") },
          ...skill.features.map((f) => ({ heading: undefined, content: f })),
        ],
      },
    })),
  ],
});
