import { MetadataRoute } from "next";
import { serviceLocations, siteConfig } from "@/content/site-content";
import { portfolio } from "@/content/portfolio";

// Date of the shared content and contact revision, not the time of each build.
const lastModified = "2026-12-31";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.domain;

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      images: portfolio.map((photo) => new URL(photo.src, baseUrl).href),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/faq`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/locations`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const locationPages: MetadataRoute.Sitemap = serviceLocations.map((location) => ({
    url: `${baseUrl}/locations/${location.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...locationPages].map((page) => ({ ...page, lastModified }));
}
