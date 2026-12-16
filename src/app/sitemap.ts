import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/menu", "/gallery", "/reviews", "/faq", "/contact"];
  return routes.map((r) => ({
    url: `${site.url}${r}`,
    changeFrequency: r === "" || r === "/menu" ? "weekly" : "monthly",
    priority: r === "" ? 1 : r === "/contact" || r === "/menu" ? 0.9 : 0.7,
  }));
}
