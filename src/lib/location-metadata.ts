import type { Metadata } from "next";
import { getLocation, siteConfig } from "@/content/site-content";

export function getPageMetadata(path: string, heading: string, description: string): Metadata {
  const title = `${heading} | ${siteConfig.brand}`;
  const images = [{ url: "/logotip.png", width: 506, height: 379, alt: siteConfig.brand }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, images, url: path, type: "website", locale: "en_CA", siteName: siteConfig.brand,
    },
    twitter: { card: "summary", title, description, images },
  };
}

export function getLocationMetadata(slug: string) {
  const location = getLocation(slug);
  return getPageMetadata(`/locations/${location.slug}`, location.title, location.intro);
}
