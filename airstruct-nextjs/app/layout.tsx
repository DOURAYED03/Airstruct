import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const SITE_URL = "https://www.airstruct.fr"; // TODO: replace with the real production domain

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AirStruct Consulting — Stratégie digitale, SEO & Réseaux Sociaux",
    template: "%s | AirStruct Consulting",
  },
  description:
    "AirStruct Consulting accompagne les dirigeants dans leur transformation digitale : stratégie digitale, référencement SEO et réseaux sociaux, avec des résultats mesurables.",
  keywords: ["conseil digital", "SEO", "référencement naturel", "réseaux sociaux", "stratégie digitale", "AirStruct"],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "AirStruct Consulting",
    title: "AirStruct Consulting — Stratégie digitale, SEO & Réseaux Sociaux",
    description:
      "Cabinet de conseil digital basé à Paris : stratégie, SEO et réseaux sociaux pour des résultats mesurables.",
  },
  twitter: {
    card: "summary_large_image",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
