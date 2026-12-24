import type { MetadataRoute } from "next";
import { getSite } from "@/lib/liveSite";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { business, seo, colors } = await getSite();
  return {
    name: business.name,
    short_name: business.name,
    description: seo.description,
    start_url: "/",
    display: "standalone",
    background_color: colors.maroon,
    theme_color: colors.maroon,
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
