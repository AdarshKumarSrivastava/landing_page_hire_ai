import { ImageResponse } from "next/og";

export const alt = "HireFlow AI — Intelligent Hiring, Connected.";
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
          padding: "72px 84px",
          backgroundColor: "#114B53",
          color: "#F4F0E6",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "24px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              backgroundColor: "#F28C7D",
            }}
          />
          <span>HireFlow AI</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "76px",
              lineHeight: 1.04,
              fontWeight: 400,
              letterSpacing: "-0.02em",
            }}
          >
            Intelligent Hiring, Connected.
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.4,
              color: "rgba(244, 240, 230, 0.78)",
            }}
          >
            Moving candidates, opportunities, and recruiting teams from signal to opportunity with clarity.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244, 240, 230, 0.2)",
            paddingTop: "28px",
            fontSize: "20px",
            color: "rgba(244, 240, 230, 0.7)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>HIRE / CONNECT / GROW</span>
          <span style={{ color: "#F28C7D" }}>hireflow.ai</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
