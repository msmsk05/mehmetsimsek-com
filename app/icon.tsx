import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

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
          borderRadius: "8px",
          background: "#2563eb",
          color: "#ffffff",
          fontSize: "14px",
          fontWeight: 700,
          letterSpacing: "-0.5px",
        }}
      >
        MS
      </div>
    ),
    {
      ...size,
    }
  );
}