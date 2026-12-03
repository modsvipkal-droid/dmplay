import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#FF5A3D",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: "DMPlay",
  keywords: [
    "dmplay",
    "dmplay website",
    "dmplay app download",
    "dm play login",
    "dmplay login",
    "dmplaylogin",
    "dm play login app",
    "dm play login password",
    "dm play registration",
    "dm play login game",
    "https www dmplay20 com /#/ login",
    "dmplay20.com login",
    "dm play login register",
    "dm play invitation code",
    "dmplay customer care",
    "dm play withdrawal problem",
    "wingo 30 sec prediction",
    "wingo 30sec prediction tool",
    "wingo logic",
    "wingo live signal",
    "wingo signal",
    "wingo number panel",
    "wingo ai prediction live",
    "wingo auto number live",
    "wingo prediction",
    "wingo 1 minute trick",
    "wingo gift code today",
    "wingo big small trick",
    "aviator game trick",
    "aviator prediction",
    "k3 lottery trick",
    "big small game",
    "colour prediction chart",
    "wingo colour prediction",
    "dm play gift code",
    "best colour prediction website",
    "colour prediction game",
    "colour trading website",
    "online colour prediction",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  verification: {
    google: "google1b1999a4a1bb3ef4",
  },
  icons: {
    icon: [
      { url: "/dmplay-icon.webp", type: "image/webp" },
      { url: "/icon.webp", type: "image/webp" },
    ],
    shortcut: "/dmplay-icon.webp",
    apple: "/dmplay-icon.webp",
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "DMPlay (DM Play)",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/dmplay-most-popular-game-site-india.webp`,
        width: 1200,
        height: 630,
        alt: "DmPlay Most Popular Game Site India - Stable, Safe and Fast",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: `${siteConfig.url}/dmplay-most-popular-game-site-india.webp`,
        width: 1200,
        height: 630,
        alt: "DmPlay Most Popular Game Site India - Stable, Safe and Fast",
      },
    ],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Sitewide Entity Graph ONLY (WebSite + Organization) so subpages never inherit conflicting WebPage/Article URLs
  const sitewideJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: "DMPlay",
        alternateName: [
          "DM Play",
          "DMPlay Website",
          "DM Play Login",
          "dmplaylogin5.com",
          "dmplay20.com",
        ],
        description: siteConfig.description,
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: "DMPlay",
        alternateName: "DM Play",
        legalName: siteConfig.legalName,
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/dmplay-icon.webp`,
          width: "640",
          height: "640",
        },
        image: `${siteConfig.url}/dmplay-most-popular-game-site-india.webp`,
        sameAs: [siteConfig.links.telegram],
      },
    ],
  };

  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(sitewideJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#FFF7F4] text-[#1E2637] antialiased selection:bg-[#FF5A3D] selection:text-white">
        {children}
      </body>
    </html>
  );
}
