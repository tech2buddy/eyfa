import type { MetadataRoute } from "next";
import { EYFA } from "@/lib/eyfa";
import { CONTENT_UPDATED } from "@/lib/seo";
import { KINDS } from "@/lib/involve";

/** /sitemap.xml: every public page, so search engines find them all. Admin and private links are left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${EYFA.url}${path}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/about", 0.8),
    page("/get-involved", 0.8),
    ...KINDS.map((k) => page(`/get-involved/${k}`, 0.7)),
    page("/calls", 0.7, "weekly"),
    page("/contact", 0.6),
    page("/geyfsp", 0.9, "weekly"),
    page("/geyfsp/apply", 0.8, "weekly"),
    page("/geyfsp/track", 0.4),
    page("/geyfsp/privacy", 0.3, "yearly"),
    page("/geyfsp/terms", 0.3, "yearly"),
  ];
}
