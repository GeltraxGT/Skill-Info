import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/r/", "/*?connect=*"],
    },
    sitemap: "https://prototyper-ui.com/sitemap.xml",
  };
}
