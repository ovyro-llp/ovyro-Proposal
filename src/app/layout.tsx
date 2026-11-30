import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "The OVYRO Method™ : Client Acquisition Funnel Architecture & Proposal",
  description:
    "We audit, build, and deploy high-converting client acquisition marketing funnels powered by YouTube and the Google 7-11-4 Rule for B2B founders, agencies, and high-ticket service businesses.",
  keywords: [
    "funnel audit",
    "client acquisition funnel",
    "the ovyro method",
    "b2b marketing funnel",
    "youtube sales funnel",
    "7-11-4 rule",
    "high ticket sales funnel",
  ],
  authors: [{ name: "OVYRO LLP" }],
  openGraph: {
    title: "The OVYRO Method™ : High-Converting Client Acquisition Architecture",
    description:
      "Audit, design, and deploy predictable client acquisition systems powered by YouTube and the Google 7-11-4 Rule.",
    type: "website",
    siteName: "OVYRO",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=IBM+Plex+Mono:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#f8f7f5] text-[#111015] antialiased selection:bg-[#d95f2d] selection:text-white">
        {children}
      </body>
    </html>
  );
}
