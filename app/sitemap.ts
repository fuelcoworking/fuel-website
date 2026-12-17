import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/free-day"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/startup-coworking-spokane"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/private-offices-spokane"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/mission"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/waitlist"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];
}
