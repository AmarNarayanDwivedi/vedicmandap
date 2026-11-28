import Link from "next/link";
import { getAllGuides } from "@/lib/content";
import { constructMetadata, buildBreadcrumbListJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import CtaBlock from "@/components/whatsapp/CtaBlock";
import { ArrowRight, Calendar } from "lucide-react";
import { VedicCenterBackground } from "@/components/ui/VedicCenterBackground";

export const metadata = constructMetadata({
  title: "Vedic Wedding Guides & Planning Articles — Shastric Advice",
  description:
    "Comprehensive guides for planning a Vedic wedding ceremony. Muhurat timing, mandap preparation, havan fire rules, and traditional family customs.",
  pathname: "/guides",
});

export default function GuidesListingPage() {
  const guides = getAllGuides();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Guides" },
  ];

  const breadcrumbsJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Guides", url: "/guides" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />

      <div className="bg-[#FAF6EE]/75 backdrop-blur-xs py-4 border-b border-[#E2D5BE]/70">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      <div className="py-16 md:py-24 bg-transparent relative overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold mb-2 block">
              Editorial Wisdom
            </span>
            <h1 className="font-heading font-semibold text-4xl sm:text-5xl text-charcoal tracking-tight mb-4">
              Vedic Wedding Planning Guides
            </h1>
            <p className="text-charcoal/80 text-base md:text-lg leading-relaxed">
              Curated articles and planning checklists written by our initiated Acharyas to help modern families navigate traditional Vedic marriage rites.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {guides.map(({ metadata }) => (
              <div
                key={metadata.slug}
                className="p-8 rounded-2xl bg-warm-white border border-sand/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded bg-gold/10 text-gold text-xs font-semibold uppercase tracking-wider">
                      {metadata.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-charcoal/50">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{metadata.publishedAt}</span>
                    </div>
                  </div>

                  <h2 className="font-heading font-semibold text-2xl text-charcoal mb-3">
                    <Link
                      href={`/guides/${metadata.slug}`}
                      className="hover:text-gold transition-colors"
                    >
                      {metadata.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-charcoal/70 leading-relaxed mb-6">
                    {metadata.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-sand/50">
                  <Link
                    href={`/guides/${metadata.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:text-charcoal transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <CtaBlock
            heading="Have Specific Questions Not Covered in Our Guides?"
            subheading="Chat directly with our senior Acharya on WhatsApp for personalized ceremony guidance."
            context="Guides Hub"
          />
        </div>
      </div>
    </>
  );
}
