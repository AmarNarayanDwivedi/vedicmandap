import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  getAllTraditions,
  getTraditionBySlug,
  getAcharyaBySlug,
} from "@/lib/content";
import {
  constructMetadata,
  buildBreadcrumbListJsonLd,
  buildCanonicalUrl,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { Accordion } from "@/components/ui/Accordion";
import { SingleLeadPanditCard } from "@/components/destinations/SingleLeadPanditCard";
import { OrnamentDivider } from "@/components/ornaments/OrnamentDivider";
import { CeremonyReviewsSection } from "@/components/ceremonies/CeremonyReviewsSection";
import { CeremonyMobileBar } from "@/components/ceremonies/CeremonyMobileBar";
import { TraditionDetailInteractive } from "@/components/traditions/TraditionDetailInteractive";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import {
  ShieldCheckIcon,
  LotusIcon,
  GlobeIcon,
  ArrowRightIcon,
  LocationPinIcon,
} from "@/components/ui/icons";
import siteConfig from "@/content/site.json";

interface TraditionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const traditions = getAllTraditions();
  return traditions.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: TraditionPageProps) {
  const { slug } = await params;
  const tradition = getTraditionBySlug(slug);
  if (!tradition) return {};

  return constructMetadata({
    title: tradition.seo.title,
    description: tradition.seo.description,
    pathname: `/traditions/${tradition.slug}`,
    image: tradition.image?.src || "/images/hero/og-default.avif",
    noindex: tradition.placeholder || !tradition.indexable,
  });
}

const CITIES_BY_TRADITION: Record<string, { slug: string; name: string }[]> = {
  maharashtrian: [
    { slug: "pune", name: "Pune" },
    { slug: "kothrud", name: "Kothrud" },
    { slug: "mumbai", name: "Mumbai" },
    { slug: "lonavala", name: "Lonavala" },
    { slug: "mulshi", name: "Mulshi" },
    { slug: "nashik", name: "Nashik" },
    { slug: "kolhapur", name: "Kolhapur" },
  ],
  "north-indian": [
    { slug: "delhi", name: "Delhi NCR" },
    { slug: "jaipur", name: "Jaipur" },
    { slug: "udaipur", name: "Udaipur" },
    { slug: "pune", name: "Pune" },
    { slug: "mumbai", name: "Mumbai" },
    { slug: "goa", name: "Goa" },
    { slug: "varanasi", name: "Varanasi" },
  ],
  marwari: [
    { slug: "jaipur", name: "Jaipur" },
    { slug: "udaipur", name: "Udaipur" },
    { slug: "mumbai", name: "Mumbai" },
    { slug: "pune", name: "Pune" },
    { slug: "delhi", name: "Delhi NCR" },
    { slug: "lonavala", name: "Lonavala" },
  ],
  gujarati: [
    { slug: "mumbai", name: "Mumbai" },
    { slug: "pune", name: "Pune" },
    { slug: "alibaug", name: "Alibaug" },
    { slug: "goa", name: "Goa" },
    { slug: "udaipur", name: "Udaipur" },
    { slug: "lonavala", name: "Lonavala" },
  ],
  "south-indian": [
    { slug: "bengaluru", name: "Bengaluru" },
    { slug: "pune", name: "Pune" },
    { slug: "mumbai", name: "Mumbai" },
    { slug: "goa", name: "Goa" },
    { slug: "baner", name: "Baner" },
    { slug: "viman-nagar", name: "Viman Nagar" },
  ],
};

export default async function TraditionDetailPage({
  params,
}: TraditionPageProps) {
  const { slug } = await params;
  const tradition = getTraditionBySlug(slug);

  if (!tradition) {
    notFound();
  }

  const allTraditions = getAllTraditions().filter(
    (t) => t.slug !== tradition.slug && !t.placeholder
  );

  const acharyas = (tradition.acharyaSlugs || [])
    .map((s) => getAcharyaBySlug(s))
    .filter((a): a is NonNullable<typeof a> => a !== undefined);
  const leadAcharya = acharyas[0] || getAcharyaBySlug("acharya-sharma");

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Traditions", href: "/traditions" },
    { label: tradition.name },
  ];

  const canonicalUrl = buildCanonicalUrl(`/traditions/${tradition.slug}`);

  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Traditions", url: "/traditions" },
    { name: tradition.name, url: `/traditions/${tradition.slug}` },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: tradition.seo.title,
    description: tradition.seo.description,
    image: tradition.image?.src
      ? `${siteConfig.domain}${tradition.image.src}`
      : undefined,
    inLanguage: "en-IN",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.domain,
    },
    about: {
      "@type": "Thing",
      name: `${tradition.name} Wedding Rituals`,
      description: tradition.overview,
    },
  };

  const faqJsonLd =
    tradition.faqs && tradition.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: tradition.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${tradition.name} Ceremony Coordination`,
    description: `Authentic Vedic ${tradition.name} ceremony performed by initiated Gurukul Acharyas with complete samagri and bilingual guidance.`,
    provider: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.domain,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };

  const accordionFaqs = (tradition.faqs || []).map((faq, idx) => ({
    id: `faq-${idx}`,
    title: faq.question,
    content: <p className="leading-relaxed">{faq.answer}</p>,
  }));

  const popularCities =
    CITIES_BY_TRADITION[tradition.slug] || CITIES_BY_TRADITION.maharashtrian;

  const whatsAppLink = buildWhatsAppLink({
    pageContext: tradition.name,
    customText: `Namaste Acharya Ji! I would like to enquire about a ${tradition.name} ceremony. Please share Acharya availability and muhurat guidance.`,
  });

  const leftBottomContent = (
    <>
      {/* SINGLE LEAD ACHARYA (Rich Single-Scholar Showcase) */}
      {leadAcharya && (
        <SingleLeadPanditCard
          locationName={tradition.name}
          whatsappNumber={siteConfig.whatsappNumber}
          acharya={leadAcharya}
          sectionSubtitle={`Dedicated Gurukul-initiated scholar specializing in ${tradition.name} with clear bilingual guidance.`}
          consultMessage={`Namaste ${leadAcharya.name}, I would like to consult with you regarding our ${tradition.name} ceremony and Shubh Muhurat.`}
        />
      )}

      {/* FAMILY REVIEWS */}
      <CeremonyReviewsSection
        slug="wedding-ceremony"
        ceremonyTitle={tradition.name}
      />

      {/* POPULAR CITIES & CROSS-TRADITION / FUSION SWITCHER */}
      <section className="rounded-3xl border border-[#DFD2BC] bg-[#FFFDF8] p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-vermilion block mb-1">
            Where We Officiate This Lineage
          </span>
          <h2 className="font-heading font-normal text-2xl text-charcoal mb-3">
            Popular Cities for {tradition.name}
          </h2>
          <div className="flex flex-wrap gap-2">
            {popularCities.map((city) => (
              <Link
                key={city.slug}
                href={`/destinations/${city.slug}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF6EE] border border-gold/40 hover:border-vermilion text-xs font-medium text-charcoal hover:text-vermilion transition-colors"
              >
                <LocationPinIcon size={12} className="text-vermilion" />
                <span>{city.name}</span>
              </Link>
            ))}
            <Link
              href="/location"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-vermilion/10 border border-vermilion/30 text-xs font-semibold text-vermilion hover:bg-vermilion hover:text-white transition-colors"
            >
              <span>All 42 Locations →</span>
            </Link>
          </div>
        </div>

        <div className="pt-5 border-t border-gold/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gold-dark mb-1">
              Explore Other Lineages or Plan a Fusion Wedding
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              {allTraditions.map((other) => (
                <Link
                  key={other.slug}
                  href={`/traditions/${other.slug}`}
                  className="text-xs px-3 py-1 rounded-full bg-[#FAF6EE] border border-gold/35 hover:border-vermilion text-charcoal"
                >
                  {other.name.replace(" Wedding Traditions", "")}
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/traditions#fusion-builder"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-vermilion hover:bg-vermilion-dk text-white text-xs font-semibold shrink-0 self-start sm:self-center"
          >
            <span>Fusion Builder</span>
            <ArrowRightIcon size={12} />
          </Link>
        </div>
      </section>

      {/* FAQs */}
      {accordionFaqs.length > 0 && (
        <section
          id="faqs"
          className="rounded-3xl border border-[#DFD2BC] bg-[#FFFDF8] p-6 sm:p-8 shadow-sm scroll-mt-24"
        >
          <div className="text-center mb-8">
            <OrnamentDivider variant="lotus-diya" className="mb-3" />
            <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal mt-2 mb-1">
              Frequently Asked Questions
            </h2>
            <p className="text-charcoal/80 text-sm font-body">
              Common questions on planning an authentic {tradition.name} ceremony.
            </p>
          </div>
          <Accordion items={accordionFaqs} defaultOpenId={accordionFaqs[0]?.id} />
        </section>
      )}
    </>
  );

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd,
          articleJsonLd,
          serviceJsonLd,
          ...(faqJsonLd ? [faqJsonLd] : []),
        ]}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-[#FAF6EE]/80 backdrop-blur-xs py-3 border-b border-[#E2D5BE]/70">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      {/* Outer bg-transparent so SiteBackdrop Sacred Image Shines Through */}
      <div className="bg-transparent pb-24 lg:pb-20 relative">
        {/* 1. COMPACT EDITORIAL HERO SHEET */}
        <section className="pt-8 pb-8 sm:pb-10">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-[#FFFDF8]/92 backdrop-blur-sm border border-[#DFD2BC] p-6 sm:p-8 lg:p-10 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-gold/40 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                      <LotusIcon size={12} className="text-gold-dark" />
                      <span>{tradition.region}</span>
                    </span>
                    {tradition.shastricRoot && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-gold/30 text-xs font-medium text-charcoal">
                        <ShieldCheckIcon size={12} className="text-gold-dark" />
                        <span>{tradition.shastricRoot}</span>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-gold/30 text-xs text-ink-muted">
                      <GlobeIcon size={12} className="text-gold-dark" />
                      <span>{tradition.languages.join(" · ")}</span>
                    </span>
                  </div>

                  <div>
                    <h1 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[48px] text-charcoal leading-[1.12]">
                      {tradition.name}
                    </h1>
                    {tradition.devanagari && (
                      <p className="text-sm sm:text-base text-gold-dark font-devanagari mt-1">
                        {tradition.devanagari}
                      </p>
                    )}
                  </div>

                  <p className="text-ink-muted text-base sm:text-lg leading-relaxed font-body">
                    {tradition.overview}
                  </p>

                  {tradition.quickAnswer && (
                    <p className="text-charcoal text-sm leading-relaxed font-body pl-4 border-l-2 border-gold">
                      {tradition.quickAnswer}
                    </p>
                  )}
                </div>

                {/* Arched Tradition Photography */}
                <div className="lg:col-span-4">
                  <div className="relative aspect-[4/4.2] rounded-t-[130px] rounded-b-2xl overflow-hidden border-2 border-gold/55 shadow-md bg-sand/30">
                    <Image
                      src={tradition.image.src}
                      alt={tradition.image.alt}
                      fill
                      priority
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 100vw, 400px"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. INTERACTIVE 2-COLUMN CONVERSION EXPERIENCE */}
        <TraditionDetailInteractive
          traditionName={tradition.name}
          traditionSlug={tradition.slug}
          historicalBackground={tradition.historicalBackground}
          ritualDetails={tradition.ritualDetails || []}
          attireDetails={tradition.attireDetails}
          planningGuide={tradition.planningGuide}
          whatsappNumber={siteConfig.whatsappNumber}
          leftBottomContent={leftBottomContent}
        />
      </div>

      {/* Mobile Sticky Quick-Book Bar */}
      <CeremonyMobileBar
        title={tradition.name}
        startingPrice={{ amount: 11000, currency: "INR" }}
        whatsAppLink={whatsAppLink}
      />
    </>
  );
}
