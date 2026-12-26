import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/services", "/projects", "/contact"];
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of siteConfig.locales) {
    for (const route of staticRoutes) {
      entries.push({
        url: `${siteConfig.url}/${locale}${route}`,
        lastModified: now,
        changeFrequency: route === "" ? "weekly" : "monthly",
        priority: route === "" ? 1 : 0.8,
        alternates: {
          languages: {
            "x-default": `${siteConfig.url}/ar${route}`,
            ar: `${siteConfig.url}/ar${route}`,
            en: `${siteConfig.url}/en${route}`,
          },
        },
      });
    }

    for (const project of projects) {
      entries.push({
        url: `${siteConfig.url}/${locale}/projects/${project.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: {
            "x-default": `${siteConfig.url}/ar/projects/${project.slug}`,
            ar: `${siteConfig.url}/ar/projects/${project.slug}`,
            en: `${siteConfig.url}/en/projects/${project.slug}`,
          },
        },
      });
    }
  }

  return entries;
}
