import { notFound } from "next/navigation";
import Link from "next/link";
import siteConfig from "@/content/site.json";
import {
  getAllDestinations,
  getDestinationBySlug,
  getFaqsByIds,
  getAcharyaBySlug,
} from "@/lib/content";
import {
  constructMetadata,
  buildBreadcrumbListJsonLd,
  buildFaqPageJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { FaqList } from "@/components/content/FaqList";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { LocationTopIntroSection } from "@/components/destinations/LocationTopIntroSection";
import { LocationHeroPackages } from "@/components/destinations/LocationHeroPackages";
import { CeremonyVidhiSteps } from "@/components/destinations/CeremonyVidhiSteps";
import { StaticFamilyReviews } from "@/components/destinations/StaticFamilyReviews";
import { SingleLeadPanditCard } from "@/components/destinations/SingleLeadPanditCard";
import { UpcomingPoojasSection } from "@/components/destinations/UpcomingPoojasSection";
import { AllLocationsInterlink } from "@/components/destinations/AllLocationsInterlink";
import { MobileStickyBar } from "@/components/destinations/MobileStickyBar";
import { DestinationStickyBookingCard } from "@/components/destinations/DestinationStickyBookingCard";
import { LocationSeoGuideSection } from "@/components/destinations/LocationSeoGuideSection";
import { Reveal } from "@/components/motion/Reveal";
import { LotusIcon } from "@/components/ui/icons";

interface CityPageProps {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  const destinations = getAllDestinations();
  return destinations.map((d) => ({ city: d.slug }));
}

export async function generateMetadata({ params }: CityPageProps) {
  const { city } = await params;
  const destination = getDestinationBySlug(city);
  if (!destination) return {};

  const isIndexable = destination.indexable && !destination.placeholder;

  return constructMetadata({
    title: destination.seo.title,
    description: destination.seo.description,
    pathname: `/destinations/${destination.slug}`,
    noindex: !isIndexable,
  });
}

export default async function CityHubPage({ params }: CityPageProps) {
  const { city } = await params;
  const destination = getDestinationBySlug(city);

  if (!destination) {
    notFound();
  }

  const localFaqsAsFaq = (destination.localFaqs || []).map((f) => ({
    ...f,
    category: destination.name,
  }));
  const sharedFaqs = destination.faqIds ? getFaqsByIds(destination.faqIds) : [];
  const faqs = localFaqsAsFaq.length > 0 ? localFaqsAsFaq : sharedFaqs;

  const leadAcharya =
    destination.acharyaSlugs && destination.acharyaSlugs.length > 0
      ? getAcharyaBySlug(destination.acharyaSlugs[0])
      : undefined;

  const nearbyDestinations = (destination.nearbyCitySlugs || [])
    .map((slug) => getDestinationBySlug(slug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d))
    .map((d) => ({ slug: d.slug, name: d.name }));

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Destinations", href: "/destinations" },
    { label: destination.name },
  ];

  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Destinations", url: "/destinations" },
    { name: destination.name, url: `/destinations/${destination.slug}` },
  ]);

  const faqJsonLd = faqs.length > 0 ? buildFaqPageJsonLd(faqs) : null;

  // Rich Schema.org Service & AggregateOffer for Google SERP pricing snippets
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Vedic Wedding Ceremony (Vivah Pooja) in ${destination.name}`,
    description: `Authentic Vedic Vivah ceremony conducted by Gurukul Acharyas in ${destination.name}. Includes Saptapadi, Vivah Homa, Kanyadaan and pure samagri.`,
    provider: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.domain,
    },
    areaServed: {
      "@type": "City",
      name: destination.name,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: 11000,
      highPrice: 21000,
      offerCount: 3,
    },
  };

  const jsonLdData = faqJsonLd
    ? [breadcrumbJsonLd, faqJsonLd, serviceJsonLd]
    : [breadcrumbJsonLd, serviceJsonLd];

  const whatsAppLink = buildWhatsAppLink({
    pageContext: `Weddings in ${destination.name}`,
    customText: `Namaste! I would like to plan a Vedic wedding ceremony in ${destination.name}. Could you please share details on Acharya availability and muhurat?`,
  });

  return (
    <>
      <JsonLd data={jsonLdData} />

      {/* Breadcrumb Bar */}
      <div className="bg-[#FAF6EE]/80 backdrop-blur-xs py-3 border-b border-[#E2D5BE]/70">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        </div>

          <div className="bg-transparent relative pb-16">
            {/* ────────────────────────────────────────────────────────
            1. TOP HERO SECTION (Matches Reference Screenshot)
        ──────────────────────────────────────────────────────── */}
            <section className="pt-6 sm:pt-8 pb-4 sm:pb-6">
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
                  <LocationTopIntroSection
                    locationName={destination.name}
                    heroSubtitle={destination.heroSubtitle}
                    overview={destination.overview}
                    whyVedicWeddingsHere={destination.whyVedicWeddingsHere}
                    localitiesServed={destination.localitiesServed}
                  />
                </div>
            </section>

            {/* ────────────────────────────────────────────────────────
            MAIN 2-COLUMN SECTION: Content on Left + Sticky Booking Card on Right
            Sticks cleanly through Packages, Vidhi steps, Reviews, Pandit, FAQs & Upcoming Poojas!
        ──────────────────────────────────────────────────────── */}
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
                  <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start relative">
                    {/* LEFT COLUMN: All ceremony content (flex-1) */}
                    <div className="flex-1 min-w-0 space-y-10 sm:space-y-12">
                      {/* 2. PACKAGES & QUICK BOOKING */}
                      <LocationHeroPackages
                        locationName={destination.name}
                        locationState={destination.state}
                        whatsappNumber={siteConfig.whatsappNumber}
                      />

                      {/* 3. SACRED CEREMONY VIDHI (6 Core Steps) */}
                      <CeremonyVidhiSteps locationName={destination.name} />

                      {/* 4. STATIC CUSTOMER REVIEWS */}
                      <StaticFamilyReviews
                        locationName={destination.name}
                        reviews={destination.localReviews}
                      />

                      {/* 5. SINGLE LEAD PANDIT JI (Dedicated Profile) */}
                      <SingleLeadPanditCard
                        locationName={destination.name}
                        whatsappNumber={siteConfig.whatsappNumber}
                        acharya={leadAcharya}
                      />

                      {/* 5B. DEEP LOCAL SEO GUIDE, VENUES & LOGISTICS */}
                      <LocationSeoGuideSection
                        destination={destination}
                        nearbyDestinations={nearbyDestinations}
                      />

              {/* 6. FREQUENTLY ASKED QUESTIONS */}
              <Reveal>
                <section className="rounded-3xl border border-[#DFD2BC] bg-white p-6 sm:p-8 lg:p-10 shadow-sm space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <LotusIcon size={18} className="text-[#B45309]" />
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A5B13]">
                        Ceremony Queries
                      </span>
                    </div>
                    <h2 className="font-heading font-normal text-2xl sm:text-3xl md:text-4xl text-[#1F1D1A] mb-6">
                      Frequently Asked Questions in {destination.name}
                    </h2>

                    <FaqList faqs={faqs} />
                  </div>

                  {/* Horizontal Consultation Strip */}
                  <div className="rounded-2xl bg-[#FAF6EE] border border-[#DFD2BC] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-[#9A5B13] shrink-0">
                        <LotusIcon size={20} className="text-[#9A5B13]" />
                      </div>
                      <div>
                        <h3 className="font-heading font-medium text-lg sm:text-xl text-[#1F1D1A] leading-snug">
                          Need Custom Muhurat or <span className="text-[#8F2420]">Samagri Guidance</span> in {destination.name}?
                        </h3>
                        <p className="text-xs sm:text-sm text-[#2B2723] leading-relaxed font-body mt-0.5">
                          Connect directly with our senior Acharya concierge for lagna timings and ceremony customization at no extra charge.
                        </p>
                      </div>
                    </div>

                    <Link
                      href={whatsAppLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-5 rounded-full bg-vermilion hover:bg-[#8F2420] text-white text-xs sm:text-sm font-medium transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm whitespace-nowrap shrink-0 self-start sm:self-auto"
                    >
                      <span>Connect on WhatsApp</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </section>
              </Reveal>

                            {/* 7. UPCOMING POOJAS INTERLINKING (Griha Pravesh, Sagai, etc.) */}
                            <UpcomingPoojasSection
                              locationName={destination.name}
                              citySlug={destination.slug}
                            />
                          </div>

                          {/* RIGHT COLUMN: Sticky Quick-Booking Card */}
                          <aside
                            aria-label="Quick Booking Card"
                            className="w-full lg:w-[320px] xl:w-[340px] shrink-0 sticky top-24 self-start"
                          >
                            <DestinationStickyBookingCard
                              locationName={destination.name}
                              whatsappNumber={siteConfig.whatsappNumber}
                            />
                          </aside>
                        </div>
                    </div>

                    {/* ────────────────────────────────────────────────────────
            8. ALL LOCATIONS & PUNE LOCALITIES INTERLINKING (Local Coverage - Full Width)
        ──────────────────────────────────────────────────────── */}
                    <AllLocationsInterlink currentSlug={destination.slug} />

                    {/* ────────────────────────────────────────────────────────
            8. MOBILE PERSISTENT QUICK-BAR (CRO Feature)
        ──────────────────────────────────────────────────────── */}
                    <MobileStickyBar
                      locationName={destination.name}
                      whatsappNumber={siteConfig.whatsappNumber}
                    />
                </div>
              </>
              );
}
