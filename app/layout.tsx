import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Geist, IBM_Plex_Mono } from "next/font/google";
import { CursorTrail } from "@/components/effects/CursorTrail";
import { ScanlineBar } from "@/components/effects/ScanlineBar";
import { PageShell } from "@/components/layout/PageShell";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The Internet Graveyard | A Memorial for Dead Platforms",
    template: "%s | The Internet Graveyard",
  },
  description:
    "A digital archaeology archive memorializing the platforms, apps, and online cultures the internet has lost — Orkut, MySpace, Vine, Google+, and more.",
  keywords: [
    "internet graveyard",
    "dead platforms",
    "digital archaeology",
    "MySpace",
    "Orkut",
    "Vine",
    "Google+",
    "internet history",
  ],
};

export const viewport: Viewport = {
  themeColor: "#05070a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${geist.variable} ${ibmPlexMono.variable} noise-overlay font-body antialiased`}
      >
        <ScanlineBar />
        <CursorTrail />
        <PageShell>{children}</PageShell>
      </body>
    </html>
  );
}
