import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

export function createOgImage(label: string, title: string) {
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
            color: "#2563eb",
            fontSize: 28,
            fontWeight: 600,
          }}
        >
          {label}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 60 ? 54 : 68,
            fontWeight: 700,
            letterSpacing: "-2px",
            lineHeight: 1.15,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 28,
            color: "#4b5563",
          }}
        >
          <div style={{ display: "flex" }}>Mehmet Şimşek</div>
          <div style={{ display: "flex", color: "#2563eb", fontWeight: 600 }}>
            msimsek.nl
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
