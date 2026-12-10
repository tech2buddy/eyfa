import type { MetadataRoute } from "next";

/** /manifest.webmanifest: name, colours and icons used when someone saves the site to their phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ekurhuleni Youth Farmers Association",
    short_name: "EYFA",
    description: "Empowering young people in Ekurhuleni through agriculture.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf7",
    theme_color: "#fafaf7",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
