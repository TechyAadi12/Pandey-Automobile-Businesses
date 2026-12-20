import type { MetadataRoute } from "next";
import { ACTIVE_LOCATIONS } from "@/data/locations";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://pandeyautocentre.in";
  return [
    { url: `${baseUrl}/`, lastModified: new Date("2026-12-01"), changeFrequency: "monthly", priority: 1 },
    ...ACTIVE_LOCATIONS.map((location) => ({
      url: `${baseUrl}/${location.slug}/`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly" as const,
      priority: Number(location.priority),
    })),
  ];
}
