import { MetadataRoute } from "next";

const BASE_URL = "https://hammadulhasan.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date("2026-07-24"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/projects`,
      lastModified: new Date("2026-07-24"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date("2026-07-24"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];

  return staticRoutes;
}
