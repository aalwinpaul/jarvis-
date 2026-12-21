import type { Metadata, Viewport } from "next";
import PwaRegister from "./pwa-register";
import "./globals.css";

const siteUrl = "https://jarvis-nine-tan.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "JARVIS AI — Your intelligent workspace",
    template: "%s | JARVIS AI",
  },
  description:
    "JARVIS is an AI-powered workspace concept for research, reasoning, coding, data analysis and productivity — designed to bring intelligent tools together.",
  applicationName: "JARVIS AI",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }, { url: "/icon-512.png", sizes: "512x512", type: "image/png" }],
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "JARVIS",
  },
  keywords: [
    "JARVIS AI",
    "AI assistant",
    "personal AI workspace",
    "AI research",
    "AI productivity",
    "multi AI platform",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "JARVIS AI",
    title: "JARVIS AI — Your intelligent workspace",
    description: "A focused AI workspace concept for research, reasoning, coding and productivity.",
  },
  twitter: {
    card: "summary_large_image",
    title: "JARVIS AI — Your intelligent workspace",
    description: "Bring research, reasoning, coding and productivity into one focused AI workspace.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080b12",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}
