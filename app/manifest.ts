import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "NEXORA — Chess, Reimagined",
    short_name: "NEXORA",
    description: "Discover, create and solve chess puzzles.",
    start_url: "/",
    display: "standalone",
    background_color: "#090b14",
    theme_color: "#090b14",
    orientation: "portrait-primary",
    lang: "en",
    dir: "auto",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" }
    ]
  };
}
