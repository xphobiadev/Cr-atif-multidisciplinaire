import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif, Space_Mono } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/ui/Preloader";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import CommandPalette from "@/components/CommandPalette";

const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Mohamed Bouliani — Creative Director & Multidisciplinary Designer",
  description: "Graphic Design · Video Production · Motion Graphics · Brand Architecture · Festival Curation · Sound Engineering",
  keywords: ["Mohamed Bouliani", "Creative Director", "Graphic Design", "Video Production", "Motion Graphics", "Brand Architecture", "DJ", "Sound Engineering", "Oued Zem", "Morocco"],
  authors: [{ name: "Mohamed Bouliani" }],
  creator: "Mohamed Bouliani",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://mohamedbouliani.com",
    title: "Mohamed Bouliani — Creative Director & Multidisciplinary Designer",
    description: "Graphic Design · Video Production · Motion Graphics · Brand Architecture · Festival Curation · Sound Engineering",
    siteName: "Mohamed Bouliani Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Bouliani — Creative Director & Multidisciplinary Designer",
    description: "Graphic Design · Video Production · Motion Graphics · Brand Architecture · Festival Curation · Sound Engineering",
    creator: "@mohamedbouliani",
  },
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      {/* Forced HMR update for Liquid Chrome CSS */}
      <body className={`${spaceMono.variable}`} suppressHydrationWarning>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <Preloader />
        <ScrollProgress />
        <CustomCursor />
        <CommandPalette />
        <div id="main-content">
          {children}
        </div>
      </body>
    </html>
  );
}

