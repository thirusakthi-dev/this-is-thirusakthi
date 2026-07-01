import { ImageResponse } from "next/og";
import { content } from "@/data/content";
import { getInitials } from "@/lib/utils";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

// Favicon generated from the owner's initials, on the brand accent.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#38bdf8",
          color: "#04121a",
          fontSize: 256,
          fontWeight: 700,
          fontFamily: "sans-serif",
          borderRadius: 96,
        }}
      >
        {getInitials(content.profile.name)}
      </div>
    ),
    { ...size },
  );
}
