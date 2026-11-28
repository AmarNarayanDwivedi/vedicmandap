import type { Metadata } from "next";
import { Gilda_Display, Figtree, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EnquirySheet from "@/components/whatsapp/EnquirySheet";
import WhatsAppButton from "@/components/whatsapp/WhatsAppButton";
import StickyCtaBar from "@/components/whatsapp/StickyCtaBar";
import { StickyCtaProvider } from "@/components/whatsapp/StickyCtaContext";
import siteConfig from "@/content/site.json";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SiteBackdrop } from "@/components/backdrop/SiteBackdrop";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { ScrollToTopButton } from "@/components/motion/ScrollToTopButton";

import Script from "next/script";

  const fontHeading = Gilda_Display({
    weight: ["400"],
    subsets: ["latin"],
    variable: "--font-heading",
    display: "swap",
  });

    const fontBody = Figtree({
      weight: ["400", "500", "600", "700"],
      subsets: ["latin"],
      variable: "--font-body",
      display: "swap",
    });

      const fontDevanagari = Tiro_Devanagari_Hindi({
        weight: ["400"],
        subsets: ["devanagari", "latin"],
        variable: "--font-devanagari",
        display: "swap",
      });

      export const metadata: Metadata = {
        title: {
          default: siteConfig.defaultSeo.title,
          template: `%s | ${siteConfig.brandName}`,
        },
        description: siteConfig.defaultSeo.description,
        metadataBase: new URL(siteConfig.domain),
      };

      export default function RootLayout({
        children,
      }: Readonly<{
        children: React.ReactNode;
      }>) {
        return(
    <html lang="en" className={`${fontHeading.variable} ${fontBody.variable} ${fontDevanagari.variable}`} data-mood="dawn">
    <body className="antialiased min-h-screen flex flex-col font-body text-charcoal bg-transparent">
      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Global Fixed Celebratory Vedic Backdrop */}
      <SiteBackdrop />

      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-vermilion text-warm-white px-4 py-2 z-50 rounded font-medium"
      >
        Skip to main content
      </a>

      <MotionProvider>
        <StickyCtaProvider>
          <Header />
          <main id="main-content" className="flex-grow">
            {children}
          </main>
          <Footer />
          <EnquirySheet />
          <WhatsAppButton />
          <StickyCtaBar />
          <ScrollToTopButton />
        </StickyCtaProvider>
      </MotionProvider>

      {/* Optional lightweight analytics */}
      {siteConfig.analyticsId && siteConfig.analyticsId.startsWith("G-") && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.analyticsId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${siteConfig.analyticsId}');
              `}
          </Script>
        </>
      )}
      {siteConfig.analyticsId && !siteConfig.analyticsId.startsWith("G-") && (
        <Script
          defer
          data-domain={siteConfig.analyticsId}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      )}
    </body>
    </html >
  );
}
