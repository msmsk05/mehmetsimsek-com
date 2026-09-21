import { ImageResponse } from "next/og";

export const alt =
  "Mehmet Şimşek - AI Architect and Generative AI Expert";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fafafa",
          padding: "72px 80px",
          color: "#111827",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            color: "#2563eb",
            fontSize: 26,
            fontWeight: 600,
          }}
        >
          AI • Architecture • Innovation
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 700,
              letterSpacing: "-2px",
              lineHeight: 1.05,
            }}
          >
            Mehmet Şimşek
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 34,
              color: "#4b5563",
              lineHeight: 1.3,
            }}
          >
            AI Architect & Generative AI Expert
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "#6b7280",
          }}
        >
          <div style={{ display: "flex" }}>
            Generative AI • Agents • Enterprise AI
          </div>

          <div
            style={{
              display: "flex",
              color: "#2563eb",
              fontWeight: 600,
            }}
          >
            msimsek.nl
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}