import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "A special question for you... 💖";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(ellipse at top, #FFE3EC 0%, #FFF7F2 50%, #FFEFE6 100%)",
          fontFamily: "serif",
          color: "#5C2238",
          position: "relative",
        }}
      >
        {/* Decorative hearts in the corners */}
        <div style={{ position: "absolute", top: 60, left: 80, fontSize: 90, opacity: 0.5 }}>💗</div>
        <div style={{ position: "absolute", top: 100, right: 120, fontSize: 70, opacity: 0.45 }}>🌸</div>
        <div style={{ position: "absolute", bottom: 70, left: 130, fontSize: 80, opacity: 0.5 }}>💖</div>
        <div style={{ position: "absolute", bottom: 90, right: 90, fontSize: 60, opacity: 0.4 }}>✨</div>

        <div style={{ fontSize: 56, letterSpacing: 8, color: "#A8345C", marginBottom: 18, display: "flex" }}>
          P S S S T . . .
        </div>
        <div
          style={{
            fontSize: 110,
            fontStyle: "italic",
            fontWeight: 700,
            color: "#A8345C",
            textAlign: "center",
            lineHeight: 1.05,
            display: "flex",
          }}
        >
          a special question
        </div>
        <div
          style={{
            fontSize: 110,
            fontStyle: "italic",
            fontWeight: 700,
            color: "#A8345C",
            textAlign: "center",
            lineHeight: 1.05,
            marginBottom: 20,
            display: "flex",
          }}
        >
          for you 💖
        </div>
        <div style={{ fontSize: 34, color: "#7A2E48", opacity: 0.85, display: "flex" }}>
          tap to open ✨
        </div>
      </div>
    ),
    { ...size }
  );
}
