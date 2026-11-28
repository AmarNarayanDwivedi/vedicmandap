import { notFound } from "next/navigation";
import Link from "next/link";
import siteConfig from "@/content/site.json";
import {
  getAllDestinations,
  getDestinationBySlug,
  getAcharyaBySlug,
  getLocationPoojaContent,
} from "@/lib/content";
import {
  getAllLocationPoojas,
  getLocationPoojaBySlug,
} from "@/lib/location-poojas";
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
import { PoojaSeoGuideSection } from "@/components/destinations/PoojaSeoGuideSection";
import { Reveal } from "@/components/motion/Reveal";
import { LotusIcon } from "@/components/ui/icons";

interface LocationPoojaPageProps {
  params: Promise<{ city: string; pooja: string }>;
}

export async function generateStaticParams() {
  const destinations = getAllDestinations();
  const poojas = getAllLocationPoojas();

  const paths: { city: string; pooja: string }[] = [];
  for (const dest of destinations) {
    for (const pooja of poojas) {
      paths.push({ city: dest.slug, pooja: pooja.slug });
    }
  }
  return paths;
}

export async function generateMetadata({ params }: LocationPoojaPageProps) {
  const { city, pooja: poojaSlug } = await params;
  const destination = getDestinationBySlug(city);
  const pooja = getLocationPoojaBySlug(poojaSlug);
  if (!destination || !pooja) return {};

  const isIndexable = destination.indexable && !destination.placeholder;
  const customContent = getLocationPoojaContent(pooja.slug, destination.slug);
  const title =
    customContent?.seo.title ||
    pooja.seoTitleTemplate.replace(/\{locationName\}/g, destination.name);
  const description =
    customContent?.seo.description ||
    pooja.seoDescTemplate.replace(/\{locationName\}/g, destination.name);

  return constructMetadata({
    title,
    description,
    pathname: `/destinations/${destination.slug}/poojas/${pooja.slug}`,
    noindex: !isIndexable,
  });
}

export default async function LocationPoojaPage({ params }: LocationPoojaPageProps) {
  const { city, pooja: poojaSlug } = await params;
  const destination = getDestinationBySlug(city);
  const pooja = getLocationPoojaBySlug(poojaSlug);

  if (!destination || !pooja) {
    notFound();
  }

  const customContent = getLocationPoojaContent(pooja.slug, destination.slug);

  const faqs = customContent?.localFaqs
    ? customContent.localFaqs.map((f) => ({ ...f, category: destination.name }))
    : pooja.getFaqs(destination.name);
  const reviews = customContent?.localReviews || pooja.getReviews(destination.name);

  const nearbyDestinations = (destination.nearbyCitySlugs || [])
    .map((slug) => getDestinationBySlug(slug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d))
    .map((d) => ({ slug: d.slug, name: d.name }));

  const leadAcharya =
    destination.acharyaSlugs && destination.acharyaSlugs.length > 0
      ? getAcharyaBySlug(destination.acharyaSlugs[0])
      : undefined;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Destinations", href: "/destinations" },
    { label: destination.name, href: `/destinations/${destination.slug}` },
    { label: pooja.shortTitle },
  ];

  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Destinations", url: "/destinations" },
    { name: destination.name, url: `/destinations/${destination.slug}` },
    {
      name: pooja.title,
      url: `/destinations/${destination.slug}/poojas/${pooja.slug}`,
    },
  ]);

  const faqJsonLd = faqs.length > 0 ? buildFaqPageJsonLd(faqs) : null;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${pooja.title} in ${destination.name}`,
    description:
      customContent?.seo.description ||
      pooja.seoDescTemplate.replace(/\{locationName\}/g, destination.name),
    provider: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.domain,
    },
    areaServed: {
      "@type": "City",
      name: destination.name,
    },
    availableLanguage: customContent?.languagesAvailable || [
      "English",
      "Hindi",
      "Marathi",
    ],
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: pooja.lowPrice,
      highPrice: pooja.highPrice,
      offerCount: pooja.packages.length,
    },
  };

  const jsonLdData = faqJsonLd
    ? [breadcrumbJsonLd, faqJsonLd, serviceJsonLd]
    : [breadcrumbJsonLd, serviceJsonLd];

  const whatsAppLink = buildWhatsAppLink({
    pageContext: `${pooja.title} in ${destination.name}`,
    customText: `Namaste! I would like to book ${pooja.title} in ${destination.name}. Could you please share details on Acharya availability and auspicious muhurat?`,
  });

  const overview =
    customContent?.overview ||
    pooja.overviewTemplate.replace(/\{locationName\}/g, destination.name);
  const detail =
    customContent?.localContext ||
    pooja.detailTemplate.replace(/\{locationName\}/g, destination.name);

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
        {/* 1. TOP HERO SECTION */}
        <section className="pt-6 sm:pt-8 pb-4 sm:pb-6">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <LocationTopIntroSection
              locationName={destination.name}
              heroSubtitle={
                customContent?.heroSubtitle || `${pooja.nativeTitle} · ${pooja.heroSubtitle}`
              }
              overview={overview}
              whyVedicWeddingsHere={detail}
              localitiesServed={destination.localitiesServed}
              heroImageSrc={pooja.heroImage.src}
              heroImageAlt={`${pooja.heroImage.alt} in ${destination.name}`}
              heroBadgeText={`${pooja.badgeLabel} · ${destination.name}`}
              heading={`${pooja.h1Prefix} ${destination.name}`}
              sectionHeading={`${pooja.sectionHeadingPrefix} ${destination.name}`}
              quickSummaryText={
                customContent?.directAnswer ||
                `Book authentic ${pooja.title} (${pooja.nativeTitle}) in ${destination.name} starting at ${pooja.stickyCard.startingPrice}. Conducted by Gurukul-trained Acharyas with clear bilingual explanations and transparent dakshina.`
              }
              alsoKnownAsText={
                customContent?.alsoKnownAs ||
                `${pooja.title} in ${destination.name}, ${pooja.shortTitle} Pandit ${destination.name}, ${pooja.nativeTitle} ${destination.name}`
              }
              primaryDeity={
                pooja.slug === "muhurat-and-kundali-matching"
                  ? "Navagraha, Lord Ganesha & Brihaspati"
                  : pooja.slug === "satyanarayan-katha-pooja"
                  ? "Bhagwan Shri Satyanarayan (Vishnu) & Maa Lakshmi"
                  : "Lord Ganesha, Navagraha & Kuladevata"
              }
              primaryPurpose={pooja.heroSubtitle.replace(/[()]/g, "")}
              weddingPageHref={`/destinations/${destination.slug}`}
            />
          </div>
        </section>

        {/* MAIN 2-COLUMN SECTION: Content on Left + Sticky Booking Card on Right */}
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start relative">
            {/* LEFT COLUMN: All ceremony content (flex-1) */}
            <div className="flex-1 min-w-0 space-y-10 sm:space-y-12">
              {/* 2. PACKAGES & QUICK BOOKING */}
              <LocationHeroPackages
                locationName={destination.name}
                locationState={destination.state}
                whatsappNumber={siteConfig.whatsappNumber}
                packages={pooja.packages}
                poojaTitle={pooja.title}
                step3Label={pooja.step3Label}
                samagriTitle={pooja.samagriBanner.title}
                samagriDescription={pooja.samagriBanner.description}
                muhuratTitle={pooja.muhuratBanner.title}
                muhuratDescription={pooja.muhuratBanner.description}
                muhuratButtonText={pooja.muhuratBanner.buttonText}
              />

              {/* 3. SACRED CEREMONY VIDHI (6 Core Steps) */}
              <CeremonyVidhiSteps
                locationName={destination.name}
                sectionTitle={`${pooja.vidhiHeadingPrefix} ${destination.name}`}
                sectionSubtitle={pooja.vidhiSubtitle}
                steps={pooja.vidhiSteps}
              />

              {/* 4. STATIC CUSTOMER REVIEWS */}
              <StaticFamilyReviews
                locationName={destination.name}
                reviews={reviews}
                subtitle={pooja.reviewsSubtitle}
              />

              {/* 5. SINGLE LEAD PANDIT JI (Dedicated Profile) */}
              <SingleLeadPanditCard
                locationName={destination.name}
                whatsappNumber={siteConfig.whatsappNumber}
                acharya={leadAcharya}
                sectionSubtitle={pooja.panditSubtitle}
                consultMessage={`Namaste, I would like to consult regarding ${pooja.title} in ${destination.name}.`}
              />

              {/* 5B. DEEP LOCAL SEO GUIDE, ZONES & SAMAGRI CHECKLIST */}
              {customContent && (
                <PoojaSeoGuideSection
                  locationName={destination.name}
                  poojaTitle={pooja.title}
                  poojaSlug={pooja.slug}
                  content={customContent}
                  nearbyDestinations={nearbyDestinations}
                />
              )}

              {/* 6. FREQUENTLY ASKED QUESTIONS */}
              <Reveal>
                <section className="rounded-3xl border border-[#E2D5BE]/70 bg-[#FAF6EE]/60 p-6 sm:p-8 lg:p-10 shadow-xs space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <LotusIcon size={18} className="text-gold" />
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-dark">
                        Ceremony Queries
                      </span>
                    </div>
                    <h2 className="font-heading font-normal text-2xl sm:text-3xl md:text-4xl text-charcoal mb-6">
                      Frequently Asked Questions in {destination.name}
                    </h2>

                    <FaqList faqs={faqs} />
                  </div>

                  {/* Horizontal Consultation Strip */}
                  <div className="rounded-2xl bg-[#FFFDF8] border border-[#E2D5BE] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center text-gold shrink-0">
                        <LotusIcon size={20} className="text-gold" />
                      </div>
                      <div>
                        <h3 className="font-heading font-medium text-lg sm:text-xl text-charcoal leading-snug">
                          Need Custom Muhurat or <span className="text-vermilion">Samagri Guidance</span> in {destination.name}?
                        </h3>
                        <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed font-body mt-0.5">
                          Connect directly with our senior Acharya concierge for {pooja.shortTitle} timings and customization at no extra charge.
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

              {/* 7. WEDDING & OTHER AUSPICIOUS POOJAS INTERLINKING */}
              <UpcomingPoojasSection
                locationName={destination.name}
                citySlug={destination.slug}
                currentPoojaSlug={pooja.slug}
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
                serviceTitle={pooja.stickyCard.serviceTitle}
                startingPrice={pooja.stickyCard.startingPrice}
                originalPrice={pooja.stickyCard.originalPrice}
                discountBadge={pooja.stickyCard.discountBadge}
                checkmarks={pooja.stickyCard.checkmarks}
                whatsappMessage={`Namaste Pandit Ji, I am looking to book ${pooja.title} (starting ${pooja.stickyCard.startingPrice}) in ${destination.name}. Please share Acharya availability and muhurat timings.`}
              />
            </aside>
          </div>
        </div>

        {/* 8. ALL LOCATIONS & PUNE LOCALITIES INTERLINKING */}
        <AllLocationsInterlink
          currentSlug={destination.slug}
          poojaSlug={pooja.slug}
          poojaTitle={pooja.title}
        />

        {/* 9. MOBILE PERSISTENT QUICK-BAR */}
        <MobileStickyBar
          locationName={destination.name}
          whatsappNumber={siteConfig.whatsappNumber}
          serviceLabel={`${pooja.shortTitle} in ${destination.name}`}
          startingPriceText={`From ${pooja.stickyCard.startingPrice}`}
          whatsappMessage={`Namaste Pandit Ji, I want to book ${pooja.title} in ${destination.name}. Please share availability and muhurat.`}
        />
      </div>
    </>
  );
}
