import { notFound } from "next/navigation";
import Image from "next/image";
import {
  getAllCeremonies,
  getCeremonyBySlug,
  getAcharyaBySlug,
} from "@/lib/content";
import {
  constructMetadata,
  buildBreadcrumbListJsonLd,
  buildFaqPageJsonLd,
} from "@/lib/seo";
import type { Faq } from "@/content/schemas/faq";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { AcharyaCard } from "@/components/content/AcharyaCard";
import { FaqList } from "@/components/content/FaqList";
import { CeremonyReviewsSection } from "@/components/ceremonies/CeremonyReviewsSection";
import { DestinationStickyBookingCard } from "@/components/destinations/DestinationStickyBookingCard";
import siteConfig from "@/content/site.json";
import { LotusIcon } from "@/components/ui/icons";
import { MapPin, Calendar, CheckCircle2 } from "lucide-react";

interface CeremonyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const ceremonies = getAllCeremonies();
  return ceremonies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: CeremonyPageProps) {
  const { slug } = await params;
  const ceremony = getCeremonyBySlug(slug);
  if (!ceremony) return {};

  return constructMetadata({
    title: `${ceremony.title} — Vedic Wedding Case Study`,
    description: `Case study: ${ceremony.title} in ${ceremony.city}. Discover how our Acharyas handled ${ceremony.requirements} with authentic Vedic rituals.`,
    pathname: `/ceremonies/${ceremony.slug}`,
    noindex: ceremony.placeholder || !ceremony.indexable,
  });
}

export default async function CeremonyCaseStudyPage({
  params,
}: CeremonyPageProps) {
  const { slug } = await params;
  const ceremony = getCeremonyBySlug(slug);

  if (!ceremony) {
    notFound();
  }

  const acharyas = (ceremony.acharyaSlugs || [])
    .map((s) => getAcharyaBySlug(s))
    .filter((a): a is NonNullable<typeof a> => a !== undefined);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Ceremonies", href: "/ceremonies" },
    { label: ceremony.title },
  ];

  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Ceremonies", url: "/ceremonies" },
    { name: ceremony.title, url: `/ceremonies/${ceremony.slug}` },
  ]);

  const caseFaqs: Faq[] = [
    {
      id: "cs-faq-1",
      question: `Can a similar ${ceremony.tradition} ceremony be arranged in ${ceremony.city}?`,
      answer: `Yes. Our Acharyas regularly conduct ${ceremony.tradition} ceremonies in ${ceremony.city} and nearby destination venues with complete samagri and bilingual narration.`,
      category: "Ceremonies",
    },
    {
      id: "cs-faq-2",
      question: "Are Sanskrit mantras translated for guests during the ceremony?",
      answer:
        "Yes, every key ritual — from Ganesh Pujan to Saptapadi — is explained warmly in Hindi and English so all guests stay connected.",
      category: "Ceremonies",
    },
  ];

  const faqJsonLd = buildFaqPageJsonLd(caseFaqs);

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd, faqJsonLd]} />

      {/* Breadcrumb Bar */}
      <div className="bg-[#FAF6EE] py-3 border-b border-gold/25">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      {/* Main High-Contrast Surface */}
      <div className="bg-[#FAF6EE] py-8 sm:py-12 pb-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start relative">
            {/* LEFT COLUMN */}
            <div className="flex-1 min-w-0 space-y-10">
              {/* Top Hero Card */}
              <section className="rounded-3xl bg-[#FFFDF8] border border-[#DFD2BC] p-6 sm:p-8 lg:p-10 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-gold/15 border border-gold/35 text-gold-dark text-xs font-semibold uppercase tracking-wider">
                    {ceremony.tradition} Tradition
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-ink-muted font-medium">
                    <MapPin className="w-3.5 h-3.5 text-gold-dark" />
                    <span>{ceremony.city}</span>
                  </div>
                  {ceremony.date && (
                    <div className="flex items-center gap-1.5 text-xs text-ink-muted font-medium">
                      <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                      <span>{ceremony.date}</span>
                    </div>
                  )}
                </div>

                <h1 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[44px] text-charcoal leading-[1.15]">
                  {ceremony.title}
                </h1>

                <p className="text-base text-ink-muted leading-relaxed font-body">
                  <strong className="text-charcoal">Guest Profile:</strong>{" "}
                  {ceremony.guestProfile}
                </p>
              </section>

              {/* Vision / Challenge / Solution */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-6 rounded-2xl bg-[#FFFDF8] border border-[#DFD2BC] shadow-xs">
                  <span className="text-xs font-mono uppercase tracking-wider text-gold-dark font-semibold mb-2 block">
                    01. Requirements
                  </span>
                  <h2 className="font-heading font-medium text-xl text-charcoal mb-2">
                    Family Vision
                  </h2>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {ceremony.requirements}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#FFFDF8] border border-[#DFD2BC] shadow-xs">
                  <span className="text-xs font-mono uppercase tracking-wider text-gold-dark font-semibold mb-2 block">
                    02. The Challenge
                  </span>
                  <h2 className="font-heading font-medium text-xl text-charcoal mb-2">
                    Ritual Complexity
                  </h2>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {ceremony.challenge}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#FFFDF8] border border-[#DFD2BC] shadow-xs">
                  <span className="text-xs font-mono uppercase tracking-wider text-gold-dark font-semibold mb-2 block">
                    03. The Solution
                  </span>
                  <h2 className="font-heading font-medium text-xl text-charcoal mb-2">
                    Sacred Resolution
                  </h2>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {ceremony.solution}
                  </p>
                </div>
              </section>

              {/* Outcome & Family Reflection */}
              <section className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] border border-[#DFD2BC] shadow-sm space-y-5">
                <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal flex items-center gap-2.5">
                  <CheckCircle2 className="w-6 h-6 text-[#1FA463]" />
                  <span>Ceremony Outcome</span>
                </h2>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {ceremony.outcome}
                </p>

                {ceremony.clientFeedback && (
                  <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-gold/35">
                    <span className="text-[11px] font-bold text-gold-dark uppercase tracking-wider block mb-1.5">
                      Family Reflection
                    </span>
                    <p className="text-sm text-charcoal italic font-body leading-relaxed">
                      &ldquo;{ceremony.clientFeedback}&rdquo;
                    </p>
                  </div>
                )}
              </section>

              {/* Gallery */}
              {ceremony.gallery && ceremony.gallery.length > 0 && (
                <section className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] border border-[#DFD2BC] shadow-sm space-y-5">
                  <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
                    Ceremony Highlights &amp; Mandap Setup
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {ceremony.gallery.map((img, i) => (
                      <div
                        key={i}
                        className="relative aspect-[4/3] rounded-xl overflow-hidden bg-sand/30 border border-gold/30"
                      >
                        <Image
                          src={img.src}
                          alt={img.alt || ceremony.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Officiating Acharyas */}
              {acharyas.length > 0 && (
                <section className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] border border-[#DFD2BC] shadow-sm space-y-5">
                  <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
                    Officiating Acharya Team
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {acharyas.map((a) => (
                      <AcharyaCard key={a.slug} acharya={a} />
                    ))}
                  </div>
                </section>
              )}

              {/* Reviews */}
              <CeremonyReviewsSection
                slug="wedding-ceremony"
                ceremonyTitle={ceremony.tradition}
              />

              {/* Case Study FAQs */}
              <section className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] border border-[#DFD2BC] shadow-sm space-y-5">
                <div className="flex items-center gap-2">
                  <LotusIcon size={17} className="text-gold-dark" />
                  <span className="text-[11px] font-bold uppercase tracking-widest text-gold-dark">
                    Planning Questions
                  </span>
                </div>
                <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
                  Frequently Asked Questions
                </h2>
                <FaqList faqs={caseFaqs} />
              </section>
            </div>

            {/* RIGHT COLUMN: Sticky Booking Card */}
            <aside
              aria-label="Quick Booking Card"
              className="w-full lg:w-[320px] xl:w-[340px] shrink-0 sticky top-24 self-start"
            >
              <DestinationStickyBookingCard
                locationName={ceremony.city}
                whatsappNumber={siteConfig.whatsappNumber}
                serviceTitle={`${ceremony.tradition} Wedding Ceremony`}
                whatsappMessage={`Namaste Acharya Ji, I saw the ${ceremony.title} case study and would like to plan a similar ${ceremony.tradition} ceremony in ${ceremony.city}.`}
              />
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
