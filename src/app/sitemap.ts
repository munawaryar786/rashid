import type { MetadataRoute } from "next";
import { siteRoutes } from "@/data/routes";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${site.website}`;
  const lastModified = new Date();

  return siteRoutes.map((route) => ({
    url: `${baseUrl}${route.href}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
