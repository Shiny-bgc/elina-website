import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import "./globals.css";
import { siteUrl } from "../lib/site-url";
import { Poppins, Rajdhani } from "next/font/google";

const rajdhani = Rajdhani({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-rajdhani", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });

export const metadata: Metadata = {
  metadataBase: siteUrl() ? new URL(siteUrl()!) : undefined,
  title: { default: "Global Commercial Kitchen & Hospitality Solutions Manufacturer | ELINA", template: "%s | ELINA" },
  description: "ELINA is a Bengaluru-based manufacturer of commercial kitchen equipment and hospitality solutions. Explore custom stainless-steel fabrication, equipment integration and kitchen design for projects in India and beyond.",
  openGraph: {
    title: "ELINA | Global Commercial Kitchen & Hospitality Solutions Manufacturer",
    description: "Commercial kitchen and hospitality solutions from ELINA, Bengaluru: custom manufacturing, equipment integration and coordinated project design.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body className={`${rajdhani.variable} ${poppins.variable}`}><SiteHeader />{children}<SiteFooter /></body></html>;
}
