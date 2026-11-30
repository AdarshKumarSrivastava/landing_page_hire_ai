import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#114B53",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://hireflow.ai"),
  title: {
    default: "HireFlow AI — Intelligent Hiring, Connected.",
    template: "%s | HireFlow AI",
  },
  description: "A premium, AI-powered recruitment platform connecting ambitious professionals with the right opportunities. Experience the future of career progression.",
  keywords: [
    "AI hiring",
    "recruitment platform",
    "talent matching",
    "intelligent recruitment",
    "career progression",
    "HireFlow AI",
  ],
  authors: [{ name: "HireFlow AI" }],
  creator: "HireFlow AI",
  publisher: "HireFlow AI",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "HireFlow AI — Intelligent Hiring, Connected.",
    description: "Your next great move starts here. Experience intelligent career matching powered by AI.",
    url: "https://hireflow.ai",
    siteName: "HireFlow AI",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HireFlow AI — Intelligent Hiring, Connected.",
    description: "A premium, AI-powered recruitment platform connecting ambitious professionals with the right opportunities.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}>
      <body>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
          <ScrollProgress />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
