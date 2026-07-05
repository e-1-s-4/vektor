import { ImageResponse } from "next/og";
import { HERO_COPY, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        height: "100%",
        width: "100%",
        background: "#0D0C0B",
        color: "#F5F0E8",
        padding: "64px",
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at center, rgba(232,184,75,0.12), transparent 58%)",
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          border: "1px solid #2A2825",
          width: "100%",
          padding: "48px",
          background: "#141312",
        }}
      >
        <div
          style={{ fontSize: 18, letterSpacing: "0.35em", textTransform: "uppercase" }}
        >
          {SITE_NAME}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 780 }}>
          <div style={{ fontSize: 76, lineHeight: 0.98 }}>{HERO_COPY.headline}</div>
          <div style={{ color: "#8C8580", fontSize: 28, lineHeight: 1.35 }}>
            {SITE_TAGLINE}
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
