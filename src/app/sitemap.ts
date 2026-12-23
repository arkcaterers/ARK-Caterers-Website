import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/content";
import { getSite } from "@/lib/liveSite";

/** Pages hidden from the menu in the app are not offered to Google. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = ["", ...(await getSite()).nav.filter((n) => n.show && n.id !== "/").map((n) => n.id)];
  return routes.map((r) => ({
    url: `${SITE_URL}${r}`,
    changeFrequency: r === "" || r === "/menu" ? "weekly" : "monthly",
    priority: r === "" ? 1 : r === "/contact" || r === "/menu" ? 0.9 : 0.7,
  }));
}
