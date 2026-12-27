import type { MetadataRoute } from "next";
import { dictionaries } from "@/lib/dictionary";

/** Lets people install the app on a phone's home screen. The browser reads it without cookies, so it uses the default language. */
export default function manifest(): MetadataRoute.Manifest {
  const t = dictionaries.ar;
  return {
    name: t.appName,
    short_name: t.nav.transactions,
    description: t.department,
    lang: "ar",
    dir: "rtl",
    start_url: "/",
    display: "standalone",
    background_color: "#f1f4f5",
    theme_color: "#12374f",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
