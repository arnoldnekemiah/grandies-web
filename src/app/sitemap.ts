import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// A fixed date: under Cache Components, `new Date()` would make this dynamic.
// Update it when the page content changes.
const lastModified = "2026-10-10";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl().toString(), lastModified, changeFrequency: "monthly", priority: 1 }];
}
