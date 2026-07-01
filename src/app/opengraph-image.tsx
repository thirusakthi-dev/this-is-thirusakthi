import { ImageResponse } from "next/og";
import { content } from "@/data/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${content.profile.name} — ${content.profile.title}`;

// Dynamic Open Graph / Twitter card image built from profile data.
export default function OpengraphImage() {
  const { profile } = content;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0b0c0e",
          color: "#ecedef",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 32,
            color: "#38bdf8",
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          {profile.title}
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 20 }}>
          {profile.name}
        </div>
        <div style={{ fontSize: 36, color: "#9a9da4", marginTop: 24, maxWidth: 960 }}>
          {profile.tagline}
        </div>
      </div>
    ),
    { ...size },
  );
}
