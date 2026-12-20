import { games } from "@/lib/games";
import { siteConfig } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: siteConfig.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...games.map((game) => ({
      url: `${siteConfig.url}/games/${game.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: game.featured ? 0.9 : 0.7,
      images: [`${siteConfig.url}${game.image}`],
    })),
  ];
}
