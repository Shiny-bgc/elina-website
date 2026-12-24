import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import "./globals.css";
import { siteUrl } from "../lib/site-url";

export const metadata: Metadata = {
  metadataBase: siteUrl() ? new URL(siteUrl()!) : undefined,
  title: { default: "Commercial & Residential Kitchen Equipment | ELINA", template: "%s | ELINA" },
  description: "ELINA is a Bengaluru manufacturer of premium commercial and residential kitchen equipment since 2018. Explore custom fabrication, kitchen design and bar equipment.",
  openGraph: {
    title: "ELINA | Premium Kitchen & Bar Equipment",
    description: "Commercial and residential kitchen equipment, manufacturing and design from ELINA, Bengaluru.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
