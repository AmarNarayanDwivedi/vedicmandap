import { constructMetadata, buildBreadcrumbListJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import CtaBlock from "@/components/whatsapp/CtaBlock";
import { AboutInteractiveContent } from "@/components/about/AboutInteractiveContent";

export const metadata = constructMetadata({
  title: "About Our Vedic Acharya — 12+ Years Experience & 500+ Sacred Weddings",
  description:
    "Learn about our revered Vedic Acharya: 12+ years of Gurukul lineage, 100% authentic Vedic mantras, 500+ successful ceremonies, Sanskrit slokas, and pan-India service.",
  pathname: "/about",
});

export default function AboutPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "About Our Acharya" },
  ];

  const breadcrumbsJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />

      {/* Top Breadcrumbs Bar with Frosted Glass */}
      <div className="bg-[#FAF6EE]/75 backdrop-blur-xs py-5 border-b border-[#E2D5BE]/60">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      {/* Clean content container with top/bottom decorative borders removed */}
      <div className="relative bg-transparent overflow-hidden">
        <div className="py-10 sm:py-16 md:py-20 bg-transparent">
          <div className="max-w-screen-xl mx-auto px-4 md:px-6">
            <AboutInteractiveContent />
          </div>
        </div>
      </div>

      {/* Bottom CTA Block */}
      <CtaBlock
        heading="Speak Directly with Our Revered Acharya"
        subheading="Share your wedding dates, gotra, and tradition preferences. Acharya Ji looks forward to answering your questions on WhatsApp."
        context="About Page"
      />
    </>
  );
}
