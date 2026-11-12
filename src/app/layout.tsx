import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "COHERENCE: Braid",
  description:
    "You do not build a civilization. You ask it questions, and you braid it. A quantum braiding game for the Global Quantum Game Jam 2026.",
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
