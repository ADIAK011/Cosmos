import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollChrome } from "@/components/layout/ScrollChrome";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: {
    default: "COSMOS — Explore the extraordinary universe",
    template: "%s · COSMOS",
  },
  description:
    "An interactive, scientifically grounded space exploration experience featuring a 3D Solar System, Deep Space observatory, relativistic Black Hole visualization, Cosmic Scale, Timeline, Encyclopedia, and Space Missions.",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "COSMOS — Explore the extraordinary universe",
    description:
      "Journey beyond Earth, explore distant galaxies, understand black holes, and trace 13.8 billion years of cosmic history.",
    type: "website",
    siteName: "COSMOS",
    images: [
      {
        url: "/images/hero/earth-hero.jpg",
        alt: "Earth floating in space — NASA Blue Marble",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "COSMOS — Explore the extraordinary universe",
    description:
      "Journey beyond Earth, explore distant galaxies, understand black holes, and trace 13.8 billion years of cosmic history.",
    images: ["/images/hero/earth-hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#03050B",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-space-black font-sans text-ink-primary antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-md focus:bg-stellar-cyan focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-space-black"
        >
          Skip to main content
        </a>
        <ScrollChrome />
        <Navbar />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
