import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { profile } from "@/data/portfolio";
import { asset } from "@/lib/asset";
import "./globals.css";

const mona = Mona_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-mona",
  display: "swap",
});

// Set by the GitHub Pages workflow, e.g. https://username.github.io. Next.js adds
// the base path to the preview image itself, so it must not be part of this.
const origin = process.env.PAGES_ORIGIN || "http://localhost:3000";
const description = `${profile.headline}. ${profile.valueProp}`;

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: `${profile.name} | AI Automation, Marketing & Web`,
  description,
  authors: [{ name: profile.name }],
  alternates: { canonical: asset("/") },
  openGraph: {
    type: "website",
    url: asset("/"),
    siteName: profile.name,
    title: profile.name,
    description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={mona.variable}>
      <body className="font-sans text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
