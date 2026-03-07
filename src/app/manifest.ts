import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "My Next.js Application",
    short_name: "Next.js App",
    description: "An application built with Next.js",
    start_url: "/",
    display: "standalone",
    scope: "/",
    lang: "en",
    dir: "ltr",
    theme_color: "aliceblue",
    background_color: "red",
    icons: [
      {
        src: "/icons/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
