import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { MotionProvider } from "@/components/animations/motion-provider";
import { SmoothScroll } from "@/components/animations/smooth-scroll";
import { SoftNxaMark } from "@/components/brand/logo";
import { Footer } from "@/components/layout/footer";
import { PageTools } from "@/components/layout/page-tools";
import { Header } from "@/components/navigation/header";
import { site, siteUrl } from "@/config/site";
import { introScript } from "@/lib/intro";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

const title = `${site.legalName} | Custom software, websites, apps and AI`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${site.legalName}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.legalName, title, description: site.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#08090c", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-full bg-blue px-5 py-3 font-medium text-white focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SmoothScroll />
          <PageTools />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>
        <div
          className="intro-screen pointer-events-none fixed inset-0 z-[70] place-items-center bg-bg"
          aria-hidden="true"
        >
          <SoftNxaMark className="size-20" />
        </div>
      </body>
    </html>
  );
}
