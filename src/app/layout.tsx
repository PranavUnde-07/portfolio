import type { Metadata } from "next";
import { DM_Sans, Space_Mono } from "next/font/google";

import { SITE_CONFIG } from "@/data/site";

import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-dm-sans",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: `${SITE_CONFIG.name} — Developer Portfolio`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: `${SITE_CONFIG.intro} ${SITE_CONFIG.subIntro}`,
  keywords: [
    "Pranav Unde",
    "Developer Portfolio",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "WebXR",
    "Unity VR",
    "AI Integration",
    "Ajeenkya DY Patil University",
  ],
  authors: [
    {
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.socials.github.href,
    },
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: `${SITE_CONFIG.name} — Developer Portfolio`,
    description: `${SITE_CONFIG.intro} ${SITE_CONFIG.subIntro}`,
    siteName: `${SITE_CONFIG.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Developer Portfolio`,
    description: `${SITE_CONFIG.intro}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${spaceMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
