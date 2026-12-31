import "./globals.css";

import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import Script from "next/script";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl = "https://screenshot-maker.bootpack.dev";
const title = "Screenshot Maker";
const description = "Screenshot any URL with a single API call.";

// opengraph-image.png / twitter-image.png / icon.svg / apple-icon.png sit
// alongside this file, so Next wires the tags up from the file conventions.
// metadataBase is what turns those into the absolute URLs crawlers need.
export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: title,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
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
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased">
        {children}
        {/* data-color mirrors --accent in globals.css (third-party script cannot read CSS vars) */}
        <Script
          src="https://easycustomerfeedback.com/widget/c7ed6cd8dc304e1c94c3a1abeae633c2/embed"
          strategy="lazyOnload"
          data-label="Send feedback"
          data-position="right"
          data-color="#4f46e5"
        />
      </body>
    </html>
  );
}
