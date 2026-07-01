import type { MetadataRoute } from "next";
import { content } from "@/data/content";

export default function manifest(): MetadataRoute.Manifest {
  const { profile } = content;
  return {
    name: `${profile.name} — ${profile.title}`,
    short_name: profile.name,
    description: profile.bio,
    start_url: "/",
    display: "standalone",
    background_color: "#0b0c0e",
    theme_color: "#0b0c0e",
    icons: [
      { src: "/icon", sizes: "512x512", type: "image/png" },
    ],
  };
}
