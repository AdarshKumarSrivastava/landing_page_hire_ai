import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { ROUTES } from "@/lib/routes";

export default function NotFound() {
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
        position: "relative",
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
        <Compass size={16} />
        SIGNAL NOT FOUND — 404
      </div>

      <h1
        className="font-editorial"
        style={{
          fontSize: "clamp(3rem, 7vw, 6rem)",
          lineHeight: 1.05,
          marginBottom: "1rem",
          maxWidth: "800px",
        }}
      >
        Looking for the right flow?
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
        The page or destination you are searching for does not exist or has been relocated. Let&apos;s reconnect you with the main stream.
      </p>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <Link
          href={ROUTES.HOME}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            backgroundColor: "var(--hf-cream)",
            color: "var(--hf-teal)",
            padding: "1rem 2rem",
            borderRadius: "100px",
            fontWeight: 600,
            textDecoration: "none",
            transition: "transform 0.2s ease, opacity 0.2s ease",
          }}
        >
          <ArrowLeft size={18} /> Return Home
        </Link>

        <Link
          href={ROUTES.OPPORTUNITIES}
          style={{
            display: "inline-flex",
            alignItems: "center",
            border: "1px solid var(--hf-border-light)",
            color: "var(--hf-cream)",
            padding: "1rem 2rem",
            borderRadius: "100px",
            fontWeight: 500,
            textDecoration: "none",
            transition: "background-color 0.2s ease",
          }}
        >
          Explore Opportunities
        </Link>
      </div>
    </div>
  );
}
