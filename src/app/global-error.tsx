"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("HireFlow global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem",
          backgroundColor: "#114B53",
          color: "#F4F0E6",
          fontFamily: "system-ui, -apple-system, sans-serif",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#F28C7D",
            marginBottom: "1rem",
          }}
        >
          HIREFLOW AI — RECOVERY
        </div>

        <h1
          style={{
            fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
            fontWeight: 400,
            lineHeight: 1.1,
            margin: "0 0 1rem",
            maxWidth: "680px",
          }}
        >
          Unable to load the application.
        </h1>

        <p
          style={{
            fontSize: "1.05rem",
            lineHeight: 1.6,
            color: "rgba(244, 240, 230, 0.72)",
            maxWidth: "480px",
            margin: "0 0 2rem",
          }}
        >
          A critical error interrupted rendering. Please try reloading to restore your session.
        </p>

        <button
          type="button"
          onClick={() => reset()}
          style={{
            padding: "0.95rem 2rem",
            borderRadius: "9999px",
            border: "none",
            backgroundColor: "#F4F0E6",
            color: "#114B53",
            fontSize: "0.95rem",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Reload HireFlow AI
        </button>
      </body>
    </html>
  );
}
