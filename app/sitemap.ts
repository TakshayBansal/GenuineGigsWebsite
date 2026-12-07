import type { MetadataRoute } from "next";
import { sitePages, siteUrl } from "@/lib/site";

/** The date the site's text last changed. Update it when pages change, so search engines see a real date rather than every visit's. */
const lastModified = new Date("2026-12-07");

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.map(path => ({ url: `${siteUrl}${path}`, lastModified, changeFrequency: "monthly", priority: path ? 0.8 : 1 }));
}
