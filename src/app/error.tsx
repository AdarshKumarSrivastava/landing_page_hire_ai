"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";
import { ROUTES } from "@/lib/routes";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("HireFlow runtime error:", error);
  }, [error]);

  return (
    <div
      className="theme-dark"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        backgroundColor: "var(--hf-teal)",
        color: "var(--hf-cream)",
        textAlign: "center",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          fontSize: "var(--text-micro)",
          fontWeight: 600,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "var(--hf-signal)",
          marginBottom: "1.5rem",
        }}
      >
        <AlertTriangle size={16} />
        SIGNAL INTERRUPTED
      </div>

      <h1
        className="font-editorial"
        style={{
          fontSize: "clamp(2.75rem, 6.5vw, 5.25rem)",
          lineHeight: 1.05,
          marginBottom: "1rem",
          maxWidth: "760px",
        }}
      >
        Something disrupted the flow.
      </h1>

      <p
        style={{
          fontSize: "var(--text-body)",
          color: "var(--hf-muted-light)",
          maxWidth: "520px",
          marginBottom: "2.5rem",
          lineHeight: 1.6,
        }}
      >
        An unexpected error occurred while rendering this view. Try refreshing the section or return to the homepage.
      </p>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <button
          type="button"
          onClick={() => reset()}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            backgroundColor: "var(--hf-cream)",
            color: "var(--hf-teal)",
            padding: "1rem 2rem",
            borderRadius: "100px",
            fontWeight: 600,
          }}
        >
          <RotateCcw size={18} />
          Try Again
        </button>

        <Link
          href={ROUTES.HOME}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            border: "1px solid var(--hf-border-light)",
            color: "var(--hf-cream)",
            padding: "1rem 2rem",
            borderRadius: "100px",
            fontWeight: 500,
            textDecoration: "none",
          }}
        >
          <ArrowLeft size={18} />
          Return Home
        </Link>
      </div>
    </div>
  );
}
