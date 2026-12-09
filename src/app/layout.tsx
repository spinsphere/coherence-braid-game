import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

const SITE_URL = "https://coherence-braid.spinsphere.xyz";
const DESCRIPTION =
  "You do not build a civilization. You ask it questions, and you braid it. A free browser game about quantum braiding (Ising anyons, exact density-matrix simulation) made by Spinsphere for the Global Quantum Game Jam 2026.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "COHERENCE: Braid",
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  keywords: [
    "quantum game",
    "quantum braiding",
    "anyons",
    "Majorana",
    "topological quantum computing",
    "Global Quantum Game Jam 2026",
    "browser game",
    "Spinsphere",
  ],
  authors: [{ name: "Spinsphere", url: "https://spinsphere.xyz/" }],
  creator: "Spinsphere",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "COHERENCE: Braid",
    title: "COHERENCE: Braid",
    description: DESCRIPTION,
    locale: "en_NZ",
    images: [{ url: "/og.png", width: 1280, height: 800, alt: "COHERENCE: Braid gameplay: cohorts drawn as braided worldlines" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@spinspherexyz",
    title: "COHERENCE: Braid",
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

// Structured data for search engines and AI assistants.
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  name: "COHERENCE: Braid",
  url: SITE_URL,
  description: DESCRIPTION,
  image: `${SITE_URL}/og.png`,
  genre: ["Puzzle", "Strategy", "Educational"],
  gamePlatform: "Web browser",
  applicationCategory: "Game",
  operatingSystem: "Any",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  inLanguage: "en",
  license: "https://opensource.org/licenses/MIT",
  author: { "@type": "Person", name: "soliax (Wandering Consciousness)", url: "https://x.com/WanderingIshiki" },
  publisher: { "@type": "Organization", name: "Spinsphere", url: "https://spinsphere.xyz/" },
  trailer: { "@type": "VideoObject", name: "COHERENCE: Braid trailer", embedUrl: "https://www.youtube.com/embed/B_tO41rcZ_4", url: "https://youtu.be/B_tO41rcZ_4", thumbnailUrl: "https://i.ytimg.com/vi/B_tO41rcZ_4/hqdefault.jpg", uploadDate: "2026-09-27", description: "Gameplay trailer for COHERENCE: Braid." },
  sameAs: [
    "https://wanderingconsciousness.itch.io/coherence-braid",
    "https://github.com/spinsphere/coherence-braid-game",
    "https://spinsphere.xyz/2026/09/30/coherence-braid-quantum-game-jam/",
  ],
};

export const viewport: Viewport = {
  themeColor: "#0b1020",
  width: "device-width",
  initialScale: 1,
};

// GA4 property "COHERENCE: Braid" (563981495) in the Spinsphere account, web
// stream for https://coherence-braid.spinsphere.xyz. Left out of the itch.io
// static build (STATIC_EXPORT=1), which runs inside itch's iframe.
const GA_MEASUREMENT_ID = "G-9GHZ9NXD3T";
const withAnalytics = process.env.STATIC_EXPORT !== "1";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        {children}
        {withAnalytics && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
