import { getAllCeremonies } from "@/lib/content";
import {
  constructMetadata,
  buildBreadcrumbListJsonLd,
  buildFaqPageJsonLd,
} from "@/lib/seo";
import type { Faq } from "@/content/schemas/faq";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { CeremonyCard } from "@/components/content/CeremonyCard";
import { CeremonyReviewsSection } from "@/components/ceremonies/CeremonyReviewsSection";
import { OrnamentDivider } from "@/components/ornaments/OrnamentDivider";
import { Accordion } from "@/components/ui/Accordion";
import CtaBlock from "@/components/whatsapp/CtaBlock";

export const metadata = constructMetadata({
  title: "Featured Vedic Wedding Ceremonies & Real Case Studies",
  description:
    "Explore real Vedic wedding ceremonies and case studies across India. Discover how our Gurukul Acharyas coordinate inter-tradition customs, resort logistics, and bilingual rituals.",
  pathname: "/ceremonies",
  image: "/images/ceremonies/ceremony-mandap-lawn.avif",
});

const CASE_STUDY_FAQS: Faq[] = [
  {
    id: "cs-inter-tradition",
    question: "Can your Acharyas blend two different regional wedding traditions?",
    answer:
      "Yes. Many couples we serve combine two lineages — such as Maharashtrian & North Indian, or Gujarati & South Indian. We design a unified Vidhi sequence that respects both families' core customs.",
    category: "Ceremonies",
  },
  {
    id: "cs-resort-fire",
    question: "How do you handle Agni Kund / Havan setup at luxury hotels and resorts?",
    answer:
      "We coordinate directly with venue banquet teams on smokeless dry samidha, brass havan kund placement, and fire-safety compliance so indoor or lawn ceremonies proceed smoothly.",
    category: "Ceremonies",
  },
  {
    id: "cs-nri-guests",
    question: "Do you provide bilingual explanations for international or NRI guests?",
    answer:
      "Yes. Our Acharyas narrate the meaning of every mantra and vow in crisp English alongside Hindi or regional languages, and provide a printed Vivah Patrika guide.",
    category: "Ceremonies",
  },
];

export default function CeremoniesListingPage() {
  const ceremonies = getAllCeremonies();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Ceremonies" },
  ];

  const breadcrumbsJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Ceremonies", url: "/ceremonies" },
  ]);

  const faqJsonLd = buildFaqPageJsonLd(CASE_STUDY_FAQS);

  const faqAccordion = CASE_STUDY_FAQS.map((f) => ({
    id: f.id,
    title: f.question,
    content: f.answer,
  }));

  return (
    <>
      <JsonLd data={[breadcrumbsJsonLd, faqJsonLd]} />

      <div className="bg-[#FAF6EE] py-3.5 border-b border-gold/25">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      {/* Hero + Case Studies Grid */}
      <section className="bg-[#FAF6EE] py-14 sm:py-20 border-b border-gold/20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <OrnamentDivider variant="lotus" className="mb-3 !justify-start" />
            <p className="eyebrow mt-2 mb-2">Sacred Celebrations</p>
            <h1 className="font-heading font-normal text-4xl sm:text-5xl text-charcoal leading-[1.14] mb-4">
              Featured Wedding{" "}
              <span className="italic text-vermilion font-normal">
                Case Studies
              </span>
            </h1>
            <p className="text-ink-muted text-base sm:text-lg leading-relaxed font-body">
              Every couple brings a unique cultural background, venue setting, and family vision. Explore how our initiated Acharyas crafted authentic, unhurried Vedic ceremonies for real families.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ceremonies.map((ceremony) => (
              <CeremonyCard key={ceremony.slug} ceremony={ceremony} />
            ))}
          </div>
        </div>
      </section>

      {/* Verified Family Reviews */}
      <section className="bg-[#FFFDF8] py-14 sm:py-18 border-b border-gold/20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <CeremonyReviewsSection
            slug="wedding-ceremony"
            ceremonyTitle="Custom Ceremonies"
          />
        </div>
      </section>

      {/* Case Study FAQs */}
      <section className="bg-[#FAF6EE] py-14 sm:py-18 border-b border-gold/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <OrnamentDivider variant="lotus-diya" className="mb-3" />
            <h2 className="font-heading font-normal text-3xl sm:text-4xl text-charcoal mt-2 mb-2">
              Custom Ceremony Questions
            </h2>
            <p className="text-ink-muted text-sm sm:text-base font-body">
              How we handle blended traditions, hotel havan permissions, and bilingual guests.
            </p>
          </div>
          <Accordion items={faqAccordion} defaultOpenId={faqAccordion[0]?.id} />
        </div>
      </section>

      <CtaBlock
        eyebrow="BESPOKE CEREMONY PLANNING"
        heading="Planning a Custom Wedding"
        headingAccent="For Your Family?"
        subheading="Whether you require blended regional traditions, NRI guest coordination, or resort fire permissions, our Acharyas bring decades of experience."
        context="Ceremonies Gallery"
      />
    </>
  );
}
