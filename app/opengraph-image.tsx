import { ImageResponse } from "next/og";

export const alt =
  "VeereshBuild — Custom Software, SaaS & AI Development Studio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#000000",
          color: "#ffffff",
          border: "1px solid #27272a",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "26px",
            fontWeight: 700,
          }}
        >
          <span style={{ color: "#ffffff" }}>veereshbuild</span>
          <span style={{ color: "#e25822" }}>.in</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#ff9466",
            }}
          >
            Founder-Led Product Engineering Studio
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              color: "#ffffff",
              maxWidth: "980px",
            }}
          >
            From Idea to Production-Ready Software.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              color: "#a1a1aa",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            SaaS Platforms • Custom Business Software • Mobile Apps • AI Automations
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #27272a",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#d4d4d8",
          }}
        >
          <span>Bengaluru &amp; Belagavi, India</span>
          <span style={{ color: "#e25822", fontWeight: 700 }}>
            Request a Discovery Call →
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
