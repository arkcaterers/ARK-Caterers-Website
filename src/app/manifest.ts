import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "ARK Caterers",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F7F1E5",
    theme_color: "#4A121C",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
