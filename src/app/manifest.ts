import type { MetadataRoute } from "next";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default function manifest(): MetadataRoute.Manifest {
  const { meta } = getDictionary(defaultLocale);
  return {
    name: meta.siteName,
    short_name: meta.siteName,
    description: meta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fef0ea",
    theme_color: "#fef0ea",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
