/**
 * CRY WITHIN — Root Layout
 * Next.js 15 App Router root layout with:
 * - Google Fonts (Cinzel, Cormorant Garamond, Inter)
 * - Full SEO metadata
 * - Open Graph + Twitter Card
 * - JSON-LD structured data
 * - Loading screen orchestration
 * - Navbar + Footer wrapper
 */

import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import ClientProviders from "./providers";

// =============================================================================
// Font Configuration
// =============================================================================

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  preload: true,
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

// =============================================================================
// Viewport Configuration
// =============================================================================

export const viewport: Viewport = {
  themeColor: "#8B0000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "dark",
};

// =============================================================================
// Metadata Configuration
// =============================================================================

export const metadata: Metadata = {
  metadataBase: new URL("https://crywithin.com"),

  // ── Title ──
  title: {
    default: "CRY WITHIN — Survive the Darkness",
    template: "%s | CRY WITHIN",
  },

  // ── Description ──
  description:
    "CRY WITHIN is a next-generation psychological horror game that will shatter your perception of reality. Face your deepest fears in a world where the darkness breathes and the walls remember.",

  // ── Keywords ──
  keywords: [
    "CRY WITHIN",
    "horror game",
    "psychological horror",
    "survival horror",
    "PC game",
    "Steam game",
    "indie horror",
    "horror PC game 2025",
    "dark atmosphere game",
    "Darkwood Studios",
  ],

  // ── Authors ──
  authors: [{ name: "Darkwood Studios", url: "https://crywithin.com" }],
  creator: "Darkwood Studios",
  publisher: "Darkwood Studios",

  // ── Robots ──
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

  // ── Open Graph ──
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://crywithin.com",
    siteName: "CRY WITHIN",
    title: "CRY WITHIN — Survive the Darkness",
    description:
      "A next-generation psychological horror game. Face your deepest fears. The darkness breathes. Are you ready?",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "CRY WITHIN — Horror Game",
        type: "image/svg+xml",
      },
    ],
  },

  // ── Twitter Card ──
  twitter: {
    card: "summary_large_image",
    site: "@crywithin",
    creator: "@crywithin",
    title: "CRY WITHIN — Survive the Darkness",
    description:
      "A next-generation psychological horror game. The darkness breathes. Are you ready?",
    images: ["/twitter-card.svg"],
  },

  // ── Alternate Languages ──
  alternates: {
    canonical: "https://crywithin.com",
    languages: {
      "en-US": "https://crywithin.com",
    },
  },

  // ── Verification ──
  verification: {
    google: "your-google-verification-code",
    // Add other verification codes as needed
  },

  // ── Category ──
  category: "game",

  // ── Icons ──
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.svg", sizes: "180x180", type: "image/svg+xml" }],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        // @ts-ignore — color is valid for mask-icon
        color: "#8B0000",
      },
    ],
  },

  // ── App Manifest ──
  manifest: "/site.webmanifest",
};

// =============================================================================
// JSON-LD Structured Data
// =============================================================================

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  name: "CRY WITHIN",
  description:
    "A next-generation psychological horror game where the darkness breathes and the walls remember your screams.",
  url: "https://crywithin.com",
  genre: ["Horror", "Psychological Horror", "Survival Horror"],
  gamePlatform: ["PC", "Steam"],
  operatingSystem: "Windows",
  applicationCategory: "Game",
  author: {
    "@type": "Organization",
    name: "Darkwood Studios",
    url: "https://crywithin.com",
  },
  publisher: {
    "@type": "Organization",
    name: "Darkwood Studios",
  },
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/PreOrder",
    url: "https://store.steampowered.com",
  },
};

// =============================================================================
// Root Layout
// =============================================================================

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Preconnect to Google Fonts (already handled by next/font but belt+suspenders) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* DNS Prefetch for external services */}
        <link rel="dns-prefetch" href="https://store.steampowered.com" />
        <link rel="dns-prefetch" href="https://discord.gg" />
      </head>
      <body className="bg-[#080808] text-[#F5F5F5] font-inter antialiased">
        {/* Skip to content for accessibility */}
        <a
          href="#main-content"
          className={[
            "sr-only focus:not-sr-only",
            "fixed top-4 left-4 z-[200]",
            "px-4 py-2 rounded-lg",
            "bg-[#8B0000] text-[#F5F5F5]",
            "font-inter text-sm font-medium",
            "outline-none focus:ring-2 focus:ring-[#8B0000] focus:ring-offset-2",
          ].join(" ")}
        >
          Skip to main content
        </a>

        {/* Client-side providers (loading screen, etc.) */}
        <ClientProviders>
          {children}
        </ClientProviders>
        
        {/* Vercel Web Analytics */}
        <Analytics />
      </body>
    </html>
  );
}
