import Link from "next/link";
import Image from "next/image";
import { getAllServices, getAllTraditions } from "@/lib/content";
import {
  constructMetadata,
  buildBreadcrumbListJsonLd,
  buildFaqPageJsonLd,
} from "@/lib/seo";
import type { Faq } from "@/content/schemas/faq";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { OrnamentDivider } from "@/components/ornaments/OrnamentDivider";
import PlanCeremonyButton from "@/components/layout/PlanCeremonyButton";
import { Accordion } from "@/components/ui/Accordion";
import CtaBlock from "@/components/whatsapp/CtaBlock";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Clock } from "lucide-react";
import {
  ArrowRightIcon,
  ShieldCheckIcon,
  LotusIcon,
  DiyaIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

export const metadata = constructMetadata({
  title: "Vedic Wedding Ceremonies & Sacred Vivah Rituals | All 5 Phases",
  description:
    "Explore the complete Vedic wedding journey: Muhurat & Kundali Matching, Sagai Engagement, Pre-Wedding Poojas, Vivah Homa & Saptapadi, and Griha Pravesh across India.",
  pathname: "/weddings",
  image: "/images/services/service-vivah.avif",
});

const PHASE_ORDER = [
  "muhurat-and-kundali-matching",
  "engagement-ceremony",
  "pre-wedding-poojas",
  "wedding-ceremony",
  "post-wedding-ceremonies",
];

const PHASE_IMAGES: Record<string, string> = {
  "muhurat-and-kundali-matching": "/images/services/service-muhurat.avif",
  "engagement-ceremony": "/images/services/service-engagement.avif",
  "pre-wedding-poojas": "/images/services/service-pre-wedding.avif",
  "wedding-ceremony": "/images/services/service-vivah.avif",
  "post-wedding-ceremonies": "/images/services/service-post-wedding.avif",
};

const PHASE_LABELS: Record<string, { phase: string; highlights: string[] }> = {
  "muhurat-and-kundali-matching": {
    phase: "Phase I · Astrological Foundation",
    highlights: ["Janma Kundali & Gun Milan", "Auspicious Shubh Lagna Window", "Family Gotra Alignment"],
  },
  "engagement-ceremony": {
    phase: "Phase II · Formal Betrothal",
    highlights: ["Ganesh Pujan & Sankalpa", "Vagdan & Ring Exchange", "Auspicious Lagna Patrika"],
  },
  "pre-wedding-poojas": {
    phase: "Phase III · Purification & Blessings",
    highlights: ["Mandap Ropan & Matrika Pujan", "Haldi & Graha Shanti", "Kuldevata Invocation"],
  },
  "wedding-ceremony": {
    phase: "Phase IV · The Main Vivah Sanskar",
    highlights: ["Antarpat & Kanyadaan", "Vivah Homa & Panigrahana", "Saptapadi & Ashirvad"],
  },
  "post-wedding-ceremonies": {
    phase: "Phase V · Welcome & Prosperity",
    highlights: ["Griha Pravesh at Threshold", "Satyanarayan Katha", "Lakshmi-Narayan Blessings"],
  },
};

interface RitualShowcaseItem {
  slug: string;
  targetHref: string;
  name: string;
  sanskrit: string;
  stage: string;
  summary: string;
  image: string;
  alt: string;
}

const CORE_RITUALS: RitualShowcaseItem[] = [
  {
    slug: "ganesh-pujan",
    targetHref: "/weddings/pre-wedding-poojas",
    name: "Ganesh Pujan",
    sanskrit: "श्री गणेश पूजन",
    stage: "Opening Invocation",
    summary:
      "Every auspicious rite opens by invoking Vighnaharta Ganesha with Sankalpa, Panchopachara worship, and modak naivedya to clear all obstacles.",
    image: "/images/services/service-pre-wedding.avif",
    alt: "Ganesh Pujan ritual offerings with kalash, turmeric, and flowers",
  },
  {
    slug: "antarpat",
    targetHref: "/weddings/wedding-ceremony",
    name: "Antarpat & Mangalashtaka",
    sanskrit: "अंतरपट व मंगलाष्टक",
    stage: "Auspicious Union",
    summary:
      "A sacred silk veil separates bride and groom as eight Mangalashtaka verses are chanted, dropping at the exact Shubh Muhurat.",
    image: "/images/ceremonies/ceremony-antarpat.avif",
    alt: "Antarpat silk curtain ritual during a traditional Vedic wedding",
  },
  {
    slug: "kanyadaan",
    targetHref: "/weddings/wedding-ceremony",
    name: "Kanyadaan & Hastamelap",
    sanskrit: "कन्यादान व हस्तमेलाप",
    stage: "Sacred Entrustment",
    summary:
      "The bride's parents entrust her hand to the groom in the presence of Agni and elders, uniting both families in Dharma, Artha, and Kama.",
    image: "/images/ceremonies/ceremony-hastamelap.avif",
    alt: "Hastamelap and Kanyadaan ritual uniting the bride and groom's hands",
  },
  {
    slug: "vivah-homa",
    targetHref: "/weddings/wedding-ceremony",
    name: "Vivah Homa",
    sanskrit: "विवाह होम",
    stage: "Sacred Fire Witness",
    summary:
      "Pure A2 cow ghee, samidha, and aromatic herbs are offered into the consecrated Agni Kund as the eternal witness to the couple's vows.",
    image: "/images/ceremonies/ceremony-mandap-lawn.avif",
    alt: "Vivah Homa sacred fire ceremony in a floral wedding mandap",
  },
  {
    slug: "mangalsutra",
    targetHref: "/weddings/wedding-ceremony",
    name: "Mangalsutra Dharan",
    sanskrit: "मंगलसूत्र धारण",
    stage: "Covenant of Protection",
    summary:
      "Amidst Vedic benedictions, the groom ties the sacred Mangalsutra with three knots symbolizing lifelong devotion, harmony, and mutual care.",
    image: "/images/services/service-vivah.avif",
    alt: "Mangalsutra Dharan and sacred wedding rites before the holy fire",
  },
  {
    slug: "saptapadi",
    targetHref: "/weddings/wedding-ceremony",
    name: "Saptapadi (Seven Vows)",
    sanskrit: "सप्तपदी",
    stage: "Heart of the Vivah",
    summary:
      "The couple takes seven sacred steps together around Agni, each step accompanied by a Vedic vow explained in clear Hindi and English.",
    image: "/images/ceremonies/ceremony-saptapadi.avif",
    alt: "Bride and groom taking the seven Saptapadi steps around the sacred fire",
  },
  {
    slug: "griha-pravesh",
    targetHref: "/weddings/post-wedding-ceremonies",
    name: "Griha Pravesh",
    sanskrit: "गृह प्रवेश",
    stage: "Threshold Blessing",
    summary:
      "Welcoming the newlywed couple into their new home with a copper kalash at the threshold, Aarati, and Satyanarayan blessings.",
    image: "/images/services/service-post-wedding.avif",
    alt: "Griha Pravesh post-wedding welcome ceremony with brass kalash",
  },
];

const WEDDING_FAQS: Faq[] = [
  {
    id: "wedding-duration",
    question: "How long does a complete Vedic Vivah ceremony take?",
    answer:
      "A traditional Vedic Vivah typically takes 2.5 to 3.5 hours depending on your family's regional tradition (Maharashtrian, North Indian, Gujarati, Marwari, or South Indian). We align every step with your Shubh Muhurat so the ceremony feels unhurried yet punctual.",
    category: "Weddings",
  },
  {
    id: "wedding-bilingual",
    question: "Do your Acharyas explain the Sanskrit mantras in Hindi and English?",
    answer:
      "Yes. Every ceremony includes clear, warm bilingual narration in English and Hindi (plus Marathi or Gujarati on request) so both elders and younger guests understand the meaning of Kanyadaan, Hastamelap, and all seven Saptapadi vows.",
    category: "Weddings",
  },
  {
    id: "wedding-samagri",
    question: "Is pure puja samagri included, or do families arrange it separately?",
    answer:
      "We can provide a complete, itemized Shastric Samagri kit — including pure cow ghee, mango/peepal samidha, havan herbs, kalash essentials, and fresh garlands — or share a verified checklist 10 days prior if your family prefers to source items locally.",
    category: "Weddings",
  },
  {
    id: "wedding-travel",
    question: "Can you conduct destination weddings outside Pune and Mumbai?",
    answer:
      "Yes. Alongside same-day Acharya dispatch across Pune and nearby Sahyadri retreats (Lonavala, Mulshi, Mahabaleshwar, Alibaug), our Gurukul Acharyas travel across India for destination weddings in Udaipur, Jaipur, Goa, Delhi NCR, Bengaluru, Rishikesh, and Varanasi.",
    category: "Weddings",
  },
  {
    id: "wedding-booking",
    question: "How early should we book an Acharya and verify our Shubh Muhurat?",
    answer:
      "We recommend consulting at least 2 to 4 months prior to your wedding season dates so we can match Kundalis, lock the auspicious lagna window, and assign an Acharya from your exact regional Vedic lineage.",
    category: "Weddings",
  },
];

export default function WeddingsHubPage() {
  const allServices = getAllServices();
  const orderedServices = PHASE_ORDER.map((slug) =>
    allServices.find((s) => s.slug === slug)
  ).filter((s): s is NonNullable<typeof s> => Boolean(s));

  const traditions = getAllTraditions().filter((t) => !t.placeholder);
  const waLink = buildWhatsAppLink({ pageContext: "Weddings Hub" });

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Weddings" },
  ];

  const breadcrumbsJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Weddings", url: "/weddings" },
  ]);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Vedic Wedding Ceremonies & Sacred Vivah Phases",
    itemListElement: orderedServices.map((service, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: service.title,
      url: `https://vedicpooja.com/weddings/${service.slug}`,
    })),
  };

  const faqJsonLd = buildFaqPageJsonLd(WEDDING_FAQS);

  const faqAccordionItems = WEDDING_FAQS.map((f, idx) => ({
    id: `wedding-faq-${idx}`,
    title: f.question,
    content: f.answer,
  }));

  return (
    <>
      <JsonLd data={[breadcrumbsJsonLd, itemListJsonLd, faqJsonLd]} />

      {/* ────────────────────────────────────────────
          BREADCRUMBS BAR
      ──────────────────────────────────────────── */}
      <div className="bg-[#FAF6EE] py-3.5 border-b border-gold/25">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      {/* ────────────────────────────────────────────
          1. EDITORIAL HERO — Warm Ivory with Corner Ornament & Vivah Arch
      ──────────────────────────────────────────── */}
      <section className="relative bg-[#FAF6EE] border-b border-gold/25 overflow-hidden py-12 sm:py-16 lg:py-20">
        {/* Top-Left Illustrated Lotus Corner Ornament */}
        <div
          className="hidden sm:block absolute inset-y-3 left-3 z-0 pointer-events-none opacity-45"
          aria-hidden="true"
        >
          <img
            src="/images/ornaments/corners/small corner with lotus and solid border.avif"
            alt=""
            className="h-full w-auto max-w-none object-contain object-left -scale-x-100 mix-blend-multiply"
          />
        </div>

        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: H1, Answer Capsule & Quick Phase Jump */}
            <div className="lg:col-span-7 sm:pl-10 lg:pl-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFDF8] border border-gold/40 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark mb-4">
                <DiyaIcon size={14} className="text-gold-dark" />
                <span>Complete Vedic Vivah Continuum</span>
              </div>

              <h1 className="font-heading font-normal text-3xl sm:text-5xl lg:text-[52px] text-charcoal leading-[1.12] mb-5 text-balance">
                The Sacred Vedic{" "}
                <span className="italic text-vermilion font-normal">
                  Wedding Journey
                </span>
              </h1>

              <p className="text-charcoal text-base sm:text-lg font-body leading-relaxed mb-4 max-w-2xl">
                In Vedic philosophy, marriage is a sacred Samskara uniting two souls, two families, and cosmic energies across five harmonious ceremonial stages — from Muhurat selection to Griha Pravesh.
              </p>
              <p className="text-ink-muted text-sm sm:text-base font-body leading-relaxed mb-7 max-w-2xl">
                Every ceremony is presided over by Gurukul-initiated Acharyas with pure samagri, unhurried Sanskrit chanting, and warm Hindi &amp; English explanations for your entire family.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 mb-8">
                <PlanCeremonyButton />
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-gold/70 bg-[#FFFDF8] hover:bg-gold/10 text-charcoal text-sm font-medium transition-all shadow-2xs"
                >
                  <WhatsAppIcon size={17} className="text-[#1FA463]" />
                  <span>Consult Senior Acharya</span>
                </a>
              </div>

              {/* Quick Phase Jump Links */}
              <div className="pt-5 border-t border-gold/25">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark mb-2.5">
                  Explore the 5 Ceremonial Phases
                </p>
                <div className="flex flex-wrap gap-2">
                  {orderedServices.map((s, idx) => (
                    <a
                      key={s.slug}
                      href={`#phase-${s.slug}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFDF8] border border-gold/35 hover:border-vermilion text-xs font-medium text-charcoal hover:text-vermilion transition-colors"
                    >
                      <span className="font-mono text-[10px] text-gold-dark font-semibold">
                        0{idx + 1}
                      </span>
                      <span>{s.shortTitle || s.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Arched Vivah Photography */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[420px] aspect-[4/5]">
                <div
                  className="absolute inset-0 -top-3 -right-3 rounded-t-[160px] rounded-b-2xl border border-gold/45 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative w-full h-full rounded-t-[156px] rounded-b-2xl overflow-hidden border-2 border-gold/60 shadow-xl bg-[#FFFDF8]">
                  <Image
                    src="/images/services/service-vivah.avif"
                    alt="Sacred Vedic Vivah Homa ceremony with couple and Acharya"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 90vw, 420px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent" />
                  <div className="absolute bottom-4 inset-x-4 text-[#FFFDF8]">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gold-light font-semibold mb-1">
                      16 Samskaras · Vivah Sanskar
                    </p>
                    <p className="font-heading text-xl leading-snug">
                      Authentic Rites, Bilingual Clarity &amp; Pure Samagri
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────
          2. THE 5 CEREMONIAL PHASES (Alternating Editorial Splits, No Boxy Cards)
      ──────────────────────────────────────────── */}
      <section className="w-full bg-[#FFFDF8] py-16 sm:py-22 border-b border-gold/20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <OrnamentDivider variant="lotus" className="mb-3" />
            <p className="eyebrow mt-2 mb-2">Chronological Wedding Continuum</p>
            <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[42px] text-charcoal leading-[1.18] mb-3">
              Five Sacred Phases of Your Wedding
            </h2>
            <p className="text-ink-muted text-sm sm:text-base font-body leading-relaxed">
              From astrological alignment to welcoming the newlyweds home, each phase is tailored to your family&apos;s ancestral lineage.
            </p>
          </div>

          <div className="divide-y divide-gold/25">
            {orderedServices.map((service, index) => {
              const isReversed = index % 2 === 1;
              const imgSrc = PHASE_IMAGES[service.slug] || "/images/services/service-vivah.avif";
              const meta = PHASE_LABELS[service.slug];
              return (
                <article
                  key={service.slug}
                  id={`phase-${service.slug}`}
                  className="py-12 sm:py-16 first:pt-0 last:pb-0 scroll-mt-24"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                    {/* Image Column */}
                    <div
                      className={`lg:col-span-5 ${
                        isReversed ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <Link
                        href={`/weddings/${service.slug}`}
                        className="group block relative aspect-[4/3] rounded-2xl overflow-hidden border border-gold/45 shadow-md"
                      >
                        <Image
                          src={imgSrc}
                          alt={service.heroImage?.alt || service.title}
                          fill
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                          sizes="(max-width: 1024px) 100vw, 520px"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#FFFDF8]/95 border border-gold/50 text-xs font-heading font-semibold text-charcoal shadow-xs">
                          Phase 0{index + 1}
                        </span>
                      </Link>
                    </div>

                    {/* Editorial Content Column */}
                    <div
                      className={`lg:col-span-7 space-y-4 ${
                        isReversed ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                        {meta?.phase || `Phase 0${index + 1}`}
                      </p>

                      <h3 className="font-heading font-normal text-2xl sm:text-3xl lg:text-[34px] text-charcoal leading-tight">
                        <Link
                          href={`/weddings/${service.slug}`}
                          className="hover:text-vermilion transition-colors"
                        >
                          {service.title}
                        </Link>
                      </h3>

                      <p className="text-ink-muted text-sm sm:text-base leading-relaxed font-body max-w-2xl">
                        {service.summary}
                      </p>

                      {/* Key Ritual Highlights */}
                      {meta?.highlights && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {meta.highlights.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-gold/35 text-xs font-medium text-charcoal"
                            >
                              <LotusIcon size={12} className="text-gold-dark" />
                              <span>{item}</span>
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Metadata Strip + Link */}
                      <div className="pt-4 border-t border-gold/20 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-5 text-xs text-charcoal font-medium">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-gold-dark" />
                            <span>{service.duration}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <ShieldCheckIcon size={14} className="text-gold-dark" />
                            <span>{service.acharyaCount} Initiated Acharya(s)</span>
                          </span>
                          {service.startingPrice && (
                            <span className="text-gold-dark font-semibold">
                              From ₹{service.startingPrice.amount.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>

                        <Link
                          href={`/weddings/${service.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-vermilion hover:text-vermilion-dk transition-colors group"
                        >
                          <span>Explore Complete Guide</span>
                          <ArrowRightIcon
                            size={14}
                            className="group-hover:translate-x-1 transition-transform"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────
          3. THE 7 SACRED VIVAH RITUALS (With Ritual Photography)
      ──────────────────────────────────────────── */}
      <section className="w-full bg-[#F4EDE0] border-b border-gold/25 py-16 sm:py-22 relative overflow-hidden">
        <div
          className="absolute -right-24 -top-24 w-[420px] h-[420px] opacity-15 pointer-events-none"
          aria-hidden="true"
        >
          <img
            src="/images/ornaments/mandala.avif"
            alt=""
            className="w-full h-full object-contain mix-blend-multiply"
          />
        </div>

        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="eyebrow mb-2">Essential Vedic Rites &amp; Vidhi</p>
              <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[42px] text-charcoal leading-[1.18] mb-3">
                Seven Sacred Rituals of the Vivah Mandap
              </h2>
              <p className="text-ink-muted text-sm sm:text-base font-body leading-relaxed">
                Explore the spiritual meaning, sequence, and samagri behind every pivotal moment around the sacred fire.
              </p>
            </div>
            <Link
              href="/weddings/wedding-ceremony"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-vermilion hover:text-vermilion-dk transition-colors shrink-0"
            >
              <span>Explore Main Vivah Ceremony</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {CORE_RITUALS.map((ritual, idx) => (
              <Link
                key={ritual.slug}
                href={ritual.targetHref}
                className="group flex flex-col"
              >
                <div className="relative aspect-[4/3] rounded-t-[90px] rounded-b-xl overflow-hidden border border-gold/50 group-hover:border-vermilion shadow-sm transition-all duration-300 bg-[#FFFDF8]">
                  <Image
                    src={ritual.image}
                    alt={ritual.alt}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/15 to-transparent" />
                  <span className="absolute top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#FFFDF8]/95 border border-gold/50 text-[10px] font-semibold uppercase tracking-wider text-charcoal">
                    0{idx + 1} · {ritual.stage}
                  </span>
                  <div className="absolute bottom-3 inset-x-3 text-center">
                    <p className="font-devanagari text-xs text-gold-light mb-0.5">
                      {ritual.sanskrit}
                    </p>
                    <h3 className="font-heading text-lg sm:text-xl text-[#FFFDF8] leading-tight group-hover:text-gold-light transition-colors">
                      {ritual.name}
                    </h3>
                  </div>
                </div>

                <div className="pt-3.5 px-1 flex-1 flex flex-col justify-between gap-2">
                  <p className="text-xs sm:text-[13px] text-ink-muted leading-relaxed font-body">
                    {ritual.summary}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-vermilion group-hover:text-vermilion-dk transition-colors">
                    <span>Read Vidhi &amp; Meaning</span>
                    <ArrowRightIcon size={12} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────
          4. REGIONAL TRADITIONS & PACKAGES BRIDGE
      ──────────────────────────────────────────── */}
      <section className="w-full bg-[#FFFDF8] border-b border-gold/20 py-14 sm:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="eyebrow">Ancestral Lineages Across India</p>
              <h2 className="font-heading font-normal text-2xl sm:text-3xl lg:text-[36px] text-charcoal leading-tight">
                Tailored to Your Regional Vedic Tradition
              </h2>
              <p className="text-ink-muted text-sm sm:text-base font-body leading-relaxed">
                Whether your family follows Smarta Marathi Mangalashtaka, Shukla Yajurveda North Indian Pheras, Gujarati Hastamelap, Marwari Toran rites, or South Indian Apastamba sutras, we assign an Acharya fluent in your exact lineage and language.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                {traditions.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/traditions/${t.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF6EE] border border-gold/40 hover:border-vermilion text-xs sm:text-sm font-medium text-charcoal hover:text-vermilion transition-colors"
                  >
                    <LotusIcon size={13} className="text-gold-dark" />
                    <span>{t.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-gold/25 lg:pl-10 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
                Transparent Concierge Planning
              </p>
              <h3 className="font-heading text-2xl text-charcoal">
                Compare Ceremony Packages &amp; Inclusions
              </h3>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                View itemized packages covering Acharya dakshina, assistant scholars, pure A2 cow-ghee samagri, and pan-India travel logistics.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-vermilion hover:bg-vermilion-dk text-warm-white text-xs sm:text-sm font-medium transition-colors"
                >
                  <span>View Wedding Packages</span>
                  <ArrowRightIcon size={14} />
                </Link>
                <Link
                  href="/location"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold/50 bg-[#FAF6EE] hover:border-gold text-charcoal text-xs sm:text-sm font-medium transition-colors"
                >
                  <span>42 Served Locations</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────
          5. WEDDING CEREMONY FAQs
      ──────────────────────────────────────────── */}
      <section className="w-full bg-[#FAF6EE] border-b border-gold/20 py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <OrnamentDivider variant="lotus-diya" className="mb-3" />
            <h2 className="font-heading font-normal text-3xl sm:text-4xl text-charcoal leading-[1.2] mt-2 mb-3">
              Wedding Ceremony Questions
            </h2>
            <p className="text-ink-muted text-sm sm:text-base font-body">
              Answers on timing, bilingual narration, samagri, and pan-India Acharya travel.
            </p>
          </div>

          <Accordion items={faqAccordionItems} defaultOpenId="wedding-faq-0" />
        </div>
      </section>

      {/* ────────────────────────────────────────────
          6. DIRECT ACHARYA ENQUIRY CTA
      ──────────────────────────────────────────── */}
      <CtaBlock
        eyebrow="DIRECT ACHARYA CONCIERGE"
        heading="Plan Your Sacred Wedding"
        headingAccent="With Confidence"
        subheading="Speak directly with our senior Acharya team on WhatsApp to confirm auspicious muhurat dates and tailor the ceremony to your family's tradition."
        context="Weddings Hub"
      />
    </>
  );
}
