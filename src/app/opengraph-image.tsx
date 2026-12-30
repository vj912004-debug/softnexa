import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.legalName}. ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#08090c",
        color: "#f4f6f9",
      }}
    >
      <svg
        viewBox="0 0 32 32"
        width="620"
        height="620"
        style={{ position: "absolute", right: -90, top: 5 }}
        fill="none"
        strokeWidth="4"
      >
        <path d="M26 6 18.6 13.4M13.4 18.6 6 26" stroke="#4fdcff" />
        <path d="M6 28V6l20 20V4" stroke="#2563ff" strokeLinejoin="round" />
      </svg>
      <div style={{ display: "flex", fontSize: 40, letterSpacing: -1 }}>{site.legalName}</div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 92,
          lineHeight: 1.02,
          letterSpacing: -4,
          width: 640,
        }}
      >
        {site.tagline}
      </div>
    </div>,
    size,
  );
}
