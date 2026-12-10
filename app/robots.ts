import type { MetadataRoute } from "next";
import { EYFA } from "@/lib/eyfa";

/** /robots.txt: let search engines in, keep them out of the admin area, the API and private upload links. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/geyfsp/resubmit/"] }],
    sitemap: `${EYFA.url}/sitemap.xml`,
  };
}
