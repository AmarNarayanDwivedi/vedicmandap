import Link from "next/link";
import Image from "next/image";
import {
  getAllServices,
  getPackages,
  getFaqs,
} from "@/lib/content";
import { constructMetadata, buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { TrustBar } from "@/components/ui/TrustBar";
import { HomeHero } from "@/components/hero/HomeHero";
import { ServiceCard } from "@/components/content/ServiceCard";
import { SingleAcharyaSection } from "@/components/content/SingleAcharyaSection";
import { TraditionsModule } from "@/components/content/TraditionsModule";
import { HowItWorksTimeline } from "@/components/content/HowItWorksTimeline";
import IndiaMapWithPins from "@/components/destinations/IndiaMapWithPins";
import { PackagesSection } from "@/components/content/PackagesSection";
import { WhyFamiliesTrustUs } from "@/components/content/WhyFamiliesTrustUs";
import { Accordion } from "@/components/ui/Accordion";
import CtaBlock from "@/components/whatsapp/CtaBlock";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import siteConfig from "@/content/site.json";
import { OrnamentDivider } from "@/components/ornaments/OrnamentDivider";
import { ArrowRightIcon } from "@/components/ui/icons";

export const metadata = constructMetadata({
  title: "Vedic Wedding Ceremonies Across India — Authentic Acharya Services",
  description:
    "Authentic Vedic wedding ceremonies performed by traditionally initiated Acharyas. Vivah rites, engagement, pre-wedding poojas and muhurat consultations across all of India.",
  pathname: "/",
});

export default function HomePage() {
  const allServices = getAllServices();
  const CEREMONY_SEQUENCE = [
    "engagement-ceremony",
    "pre-wedding-poojas",
    "wedding-ceremony",
    "muhurat-and-kundali-matching",
    "post-wedding-ceremonies",
  ];
  const services = CEREMONY_SEQUENCE.map((slug) =>
    allServices.find((s) => s.slug === slug)
  ).filter((s): s is NonNullable<typeof s> => Boolean(s));

  const packagesData = getPackages();
  const allFaqs = getFaqs().faqs.slice(0, 5).map((f) => ({
    id: f.question.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    title: f.question,
    content: f.answer,
  }));

  const orgJsonLd = buildOrganizationJsonLd();
  const webSiteJsonLd = buildWebSiteJsonLd();
  const heroWaLink = buildWhatsAppLink({ pageContext: "Generic" });

  return (
    <>
      <JsonLd data={[orgJsonLd, webSiteJsonLd]} />

      {/* ────────────────────────────────────────────
          1. HERO — Option B: Curated Asymmetric Editorial Triptych
             With Auspicious Torana, High-Intent Concierge & Authentic Lineage
      ──────────────────────────────────────────── */}
      <HomeHero heroWaLink={heroWaLink} />

      {/* ────────────────────────────────────────────
          2. TRUST BAR (4-column horizontal with gold icons & dividers)
      ──────────────────────────────────────────── */}
      <TrustBar />

      {/* ────────────────────────────────────────────
          3. YOUR WEDDING JOURNEY — Warm White Full-Bleed Editorial Band
      ──────────────────────────────────────────── */}
      <section
        data-mood="rose"
        className="w-full bg-[#FFFDF8] border-b border-gold/20 py-16 sm:py-22 relative overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Centered Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <OrnamentDivider variant="lotus" className="mb-3" />
            <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[42px] text-charcoal leading-[1.2] mt-2 mb-3">
              Your Wedding Journey, Ceremony by Ceremony
            </h2>
            <p className="text-ink-muted text-sm sm:text-base font-body leading-relaxed">
              From auspicious lagna consultation to the concluding Griha Pravesh blessings, our Acharyas guide your complete vivah path.
            </p>
          </div>

          {/* 5 Open Arched Ceremony Portraits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6 sm:gap-7 items-stretch pb-4">
            {services.map((service, index) => (
              <div key={service.slug} className="flex">
                <ServiceCard service={service} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────
          4. REVERED VEDIC ACHARYA — Soft Ivory Full-Bleed Band
      ──────────────────────────────────────────── */}
      <section
        data-mood="sandalwood"
        className="w-full bg-[#FAF6EE] border-b border-gold/20 py-16 sm:py-22 relative overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <SingleAcharyaSection />
        </div>
      </section>

      {/* ────────────────────────────────────────────
          5. TRADITIONS WE HONOUR — Warm White Full-Bleed Band
      ──────────────────────────────────────────── */}
      <section
        data-mood="peacock"
        className="w-full bg-[#FFFDF8] border-b border-gold/20 py-16 sm:py-22 relative overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <TraditionsModule />
        </div>
      </section>

      {/* ────────────────────────────────────────────
          6. HOW WE PLAN — Open Editorial Vertical Timeline
      ──────────────────────────────────────────── */}
      <section
        data-mood="mehendi"
        className="w-full bg-[#F7F1E5] text-charcoal py-16 sm:py-24 relative overflow-hidden border-y border-gold/25"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <HowItWorksTimeline />
        </div>
      </section>

      {/* ────────────────────────────────────────────
          7. WHERE WE SERVE — Pan-India Presence (Ivory Band)
      ──────────────────────────────────────────── */}
      <section
        data-mood="dusk"
        className="w-full bg-[#FAF6EE] border-b border-gold/20 py-16 sm:py-22 relative overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <IndiaMapWithPins />
        </div>
      </section>

      {/* ────────────────────────────────────────────
          8. CURATED PACKAGES — Warm White Full-Bleed Band
      ──────────────────────────────────────────── */}
      <section
        data-mood="gold"
        className="w-full bg-[#FFFDF8] py-16 sm:py-22 relative overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <OrnamentDivider variant="lotus-leaves" className="mb-3" />
            <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[42px] text-charcoal leading-[1.2] mt-2 mb-3">
              Curated Packages for Your Needs
            </h2>
            <p className="text-ink-muted text-sm sm:text-base leading-relaxed font-body">
              Thoughtfully designed tiers to support intimate family mandaps or multi-day destination ceremonies.
            </p>
          </div>

          <PackagesSection
            packages={packagesData.packages}
            disclaimer={packagesData.disclaimer}
          />
        </div>
      </section>

      {/* ────────────────────────────────────────────
          9. WHY FAMILIES TRUST US — Soft Sand Editorial Split
      ──────────────────────────────────────────── */}
      <WhyFamiliesTrustUs />

      {/* ────────────────────────────────────────────
          10. FREQUENTLY ASKED QUESTIONS — Warm White Band
      ──────────────────────────────────────────── */}
      <section
        data-mood="sand"
        className="w-full bg-[#FFFDF8] border-b border-gold/20 py-16 sm:py-22 relative overflow-hidden"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <OrnamentDivider variant="lotus-diya" className="mb-3" />
            <h2 className="font-heading font-normal text-3xl sm:text-4xl text-charcoal leading-[1.2] mt-2 mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-ink-muted text-sm sm:text-base leading-relaxed font-body">
              Common questions about our Vedic wedding ceremonies, travel, samagri, and bookings.
            </p>
          </div>

          <Accordion items={allFaqs} defaultOpenId={allFaqs[0]?.id} />

          <div className="mt-10 text-center">
            <Link
              href="/faq"
              className="text-sm font-semibold text-vermilion hover:text-vermilion-dk transition-colors hover-underline-gold inline-flex items-center gap-1.5"
            >
              <span>View all questions &amp; answers</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────
          11. ENQUIRY & CONTACT US SECTION
      ──────────────────────────────────────────── */}
      <CtaBlock
        eyebrow="DIRECT ACHARYA CONCIERGE"
        heading="Enquiry & Contact"
        headingAccent="Us"
        subheading="Speak directly with initiated Gurukul scholars to reserve dates, verify muhurats, and receive an authentic shastric plan."
        context="Homepage"
      />
    </>
  );
}
