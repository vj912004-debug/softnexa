import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/navigation/header";
import { site, siteUrl } from "@/config/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const title = `${site.legalName} | Custom software, websites, AI & automation`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${site.legalName}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.legalName, title, description: site.description },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#080a0f", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="antialiased">
        <a href="#main" className="sn-skip">Skip to content</a>
        <Suspense fallback={<div className="sn-header" aria-hidden="true" />}>
          <Header />
        </Suspense>
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
