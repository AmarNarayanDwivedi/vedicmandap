import { getPackages } from "@/lib/content";
import { constructMetadata, buildBreadcrumbListJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { LocationPackageSection } from "@/components/destinations/LocationPackageSection";
import { WeddingPlanningTimeline } from "@/components/destinations/WeddingPlanningTimeline";
import CtaBlock from "@/components/whatsapp/CtaBlock";
import { Sparkles, ShieldCheck, HeartHandshake, Compass } from "lucide-react";

export const metadata = constructMetadata({
  title: "Vedic Wedding Ceremony Packages & Pricing — Transparent Dakshina",
  description:
    "Explore our Vedic wedding ceremony packages starting from ₹11,000, ₹31,000, and ₹51,000. Verified initiated Acharyas, sacred havan samagri, muhurat astrology, and bilingual explanations.",
  pathname: "/packages",
});

export default function PackagesPage() {
  const packagesData = getPackages();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Packages" },
  ];

  const breadcrumbsJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Packages", url: "/packages" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />

      <div className="bg-[#FAF6EE]/75 backdrop-blur-xs py-4 border-b border-[#E2D5BE]/70">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      <div className="py-12 md:py-16 bg-transparent relative overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 relative z-10">
          {/* Hero Header */}
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-gold-dark text-xs uppercase tracking-wider font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Transparent Shastric Dakshina</span>
            </div>
            <h1 className="font-heading font-normal text-3xl sm:text-4xl md:text-5xl text-charcoal tracking-tight leading-[1.15] mb-4">
              Vedic Wedding Ceremony Packages &amp; Pricing
            </h1>
            <p className="text-charcoal/75 text-base md:text-lg leading-relaxed font-body">
              Transparent starting investments covering initiated Gurukul Acharyas, consecrated copper havan samagri, certified Shastric muhurats, and bilingual vow interpretations for modern and NRI families.
            </p>
          </div>

          {/* Three Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            <div className="p-4 rounded-2xl bg-warm-white border border-sand/80 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-gold/15 text-gold-dark flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-charcoal">Initiated Acharyas</h2>
                <p className="text-xs text-charcoal/65 mt-0.5 leading-relaxed">
                  Strictly Rigvedic &amp; Yajurvedic Gurukul-trained priests with 10+ years experience.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-warm-white border border-sand/80 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-vermilion/10 text-vermilion flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-charcoal">Certified Muhurat</h2>
                <p className="text-xs text-charcoal/65 mt-0.5 leading-relaxed">
                  Authentic Panchang-calculated lagna matching with Ashta Kuta horoscope compatibility.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-warm-white border border-sand/80 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-700/10 text-emerald-800 flex items-center justify-center shrink-0">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-charcoal">Bilingual Explanations</h2>
                <p className="text-xs text-charcoal/65 mt-0.5 leading-relaxed">
                  Fluent English &amp; Hindi narration ensuring bride, groom &amp; guests cherish every sacred vow.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Package Section with 4 tabs (Cards, Comparison Table, Quiz, Add-ons) */}
        <LocationPackageSection locationName="Pune &amp; Destination Hubs" />

        {/* 6-Step Honest Planning Roadmap */}
        <WeddingPlanningTimeline locationName="Pune &amp; Destination Hubs" />

        <div className="max-w-screen-xl mx-auto px-4 md:px-6 pt-16">
          <CtaBlock
            eyebrow="Bespoke Multi-Day Traditions"
            heading="Planning an Extended"
            headingAccent="Destination Celebration?"
            subheading="From Sangeet &amp; Haldi rituals to Vivah and Satyanarayan blessings, we coordinate Acharyas and sacred samagri to match your family's exact vision."
            context="Packages Page"
          />
        </div>
      </div>
    </>
  );
}
