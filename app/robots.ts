import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-config";

// Search engines and AI assistants are explicitly welcome: being cited in
// AI answers ("best coworking space in Spokane") is a goal for FUEL.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
