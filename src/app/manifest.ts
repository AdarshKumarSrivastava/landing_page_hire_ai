import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HireFlow AI — Intelligent Hiring, Connected.",
    short_name: "HireFlow AI",
    description:
      "An AI-powered recruitment platform connecting ambitious professionals with the right opportunities.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F0E6",
    theme_color: "#114B53",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
