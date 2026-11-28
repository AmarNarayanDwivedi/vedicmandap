import { getAllDestinations } from "@/lib/content";
import {
  constructMetadata,
  buildBreadcrumbListJsonLd,
  buildFaqPageJsonLd,
} from "@/lib/seo";
import type { Faq } from "@/content/schemas/faq";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import {
  LocationHubExperience,
  type EnrichedLocationItem,
} from "@/components/location/LocationHubExperience";
import { CeremonyReviewsSection } from "@/components/ceremonies/CeremonyReviewsSection";
import { OrnamentDivider } from "@/components/ornaments/OrnamentDivider";
import { Accordion } from "@/components/ui/Accordion";
import CtaBlock from "@/components/whatsapp/CtaBlock";
import siteConfig from "@/content/site.json";

export const metadata = constructMetadata({
  title: "42 Served Wedding Locations — Pune, Sahyadri & Pan-India | Vedic Mandap",
  description:
    "Explore all 42 wedding and pooja locations served by Vedic Mandap: 26 Pune & PCMC neighborhoods, 9 Sahyadri & Maharashtra retreats, and 7 Pan-India heritage cities.",
  pathname: "/location",
  image: "/images/destinations/Udaipur Sunset Palace Panorama.avif",
});

const PAN_INDIA_SLUGS = new Set([
  "udaipur",
  "jaipur",
  "goa",
  "delhi",
  "bengaluru",
  "rishikesh",
  "varanasi",
]);

const SAHYADRI_STATE_SLUGS = new Set([
  "lonavala",
  "mulshi",
  "mahabaleshwar",
  "alibaug",
  "mumbai",
  "nashik",
  "satara-wai",
  "kolhapur",
  "shirdi",
]);

const WEST_PUNE_SLUGS = new Set([
  "wakad",
  "hinjewadi",
  "baner",
  "aundh",
  "pashan",
  "bavdhan",
  "pimple-saudagar",
  "pcmc",
  "pimpri",
  "chinchwad",
  "ravet",
]);

const POSTER_BY_SLUG: Record<string, string> = {
  udaipur: "/images/destinations/Udaipur Sunset Palace Panorama.avif",
  jaipur: "/images/destinations/Jaipur Golden Hour Palace Postcard.avif",
  goa: "/images/destinations/Goa Sunset Coastal Travel Poster.avif",
  delhi: "/images/destinations/Delhi Monuments at Golden Hour.avif",
  bengaluru: "/images/destinations/Bengaluru Golden Hour Garden Postcard.avif",
  rishikesh: "/images/destinations/Rishikesh Golden Hour Riverside Poster.avif",
  varanasi: "/images/destinations/Golden Varanasi Ghats at Sunset.avif",
  mumbai: "/images/destinations/Mumbai Sunset_ A Regal Coastal Postcard.avif",
  alibaug: "/images/destinations/Alibaug Sunset Terrace Postcard.avif",
  nashik: "/images/destinations/Nashik Ghats at Golden Hour.avif",
  pune: "/images/destinations/Pune Fort at Golden Hour.avif",
};

const GRADIENT_BY_ZONE: Record<EnrichedLocationItem["zone"], string> = {
  "Pan-India Heritage": "from-vermilion via-amber-500 to-gold",
  "Sahyadri & State": "from-emerald-600 via-gold to-vermilion",
  "West Pune & PCMC": "from-amber-500 via-vermilion to-gold",
  "Central & East Pune": "from-vermilion via-rose-500 to-gold",
};

const LOCATION_FAQS: Faq[] = [
  {
    id: "loc-pune-dispatch",
    question: "Do Acharyas travel to homes and society halls across all of Pune & PCMC?",
    answer:
      "Yes. We provide punctual same-day Acharya dispatch across 26 Pune and PCMC localities — including Kothrud, Baner, Wakad, Hinjewadi, Koregaon Park, Viman Nagar, Kharadi, Hadapsar, and Pimpri-Chinchwad.",
    category: "Locations",
  },
  {
    id: "loc-destination-travel",
    question: "How does Acharya travel work for Lonavala, Mulshi, Udaipur, or Goa weddings?",
    answer:
      "For Sahyadri retreats and Pan-India destination cities, our Acharyas travel directly to your resort or palace venue with complete dry samagri and coordinate with your wedding planner on mandap setup and muhurat timing.",
    category: "Locations",
  },
  {
    id: "loc-regional-match",
    question: "Can we request a Marathi, North Indian, Gujarati, or South Indian Acharya in any city?",
    answer:
      "Yes. Regardless of whether your wedding is in Pune, Mumbai, Goa, or Udaipur, we assign an initiated Acharya fluent in your exact regional tradition and family language.",
    category: "Locations",
  },
];

export default function LocationHubPage() {
  const allDestinations = getAllDestinations();

  const enrichedLocations: EnrichedLocationItem[] = allDestinations.map((d) => {
    let zone: EnrichedLocationItem["zone"] = "Central & East Pune";
    let dispatchBadge = "Same-Day Dispatch";

    if (PAN_INDIA_SLUGS.has(d.slug)) {
      zone = "Pan-India Heritage";
      dispatchBadge = "Destination Brigade";
    } else if (SAHYADRI_STATE_SLUGS.has(d.slug)) {
      zone = "Sahyadri & State";
      dispatchBadge = "Dedicated Travel Team";
    } else if (WEST_PUNE_SLUGS.has(d.slug)) {
      zone = "West Pune & PCMC";
      dispatchBadge = "Same-Day Dispatch";
    }

    return {
      slug: d.slug,
      name: d.name,
      state: d.state || "Maharashtra",
      zone,
      dispatchBadge,
      accentGradient: GRADIENT_BY_ZONE[zone],
      poster:
        POSTER_BY_SLUG[d.slug] ||
        "/images/destinations/Pune Fort at Golden Hour.avif",
      subtitle: d.heroSubtitle || "",
      overview: d.overview,
      localities: d.localitiesServed || [],
    };
  });

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Locations" },
  ];

  const breadcrumbsJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Locations", url: "/location" },
  ]);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "All 42 Wedding & Pooja Locations Served by Vedic Mandap",
    numberOfItems: enrichedLocations.length,
    itemListElement: enrichedLocations.map((loc, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${loc.name} Vedic Wedding & Pooja Services`,
      url: `${siteConfig.domain}/destinations/${loc.slug}`,
    })),
  };

  const faqJsonLd = buildFaqPageJsonLd(LOCATION_FAQS);

  const faqAccordion = LOCATION_FAQS.map((f) => ({
    id: f.id,
    title: f.question,
    content: f.answer,
  }));

  return (
    <>
      <JsonLd data={[breadcrumbsJsonLd, itemListJsonLd, faqJsonLd]} />

      {/* Breadcrumbs Bar */}
      <div className="bg-[#FAF6EE] py-3.5 border-b border-gold/25">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      {/* Main Animated Location Hub */}
      <LocationHubExperience locations={enrichedLocations} />

      {/* Family Reviews */}
      <section className="bg-[#FFFDF8] py-14 sm:py-18 border-b border-gold/20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <CeremonyReviewsSection
            slug="wedding-ceremony"
            ceremonyTitle="Destination & Local Ceremonies"
          />
        </div>
      </section>

      {/* Location FAQs */}
      <section className="bg-[#FAF6EE] py-14 sm:py-18 border-b border-gold/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <OrnamentDivider variant="lotus-diya" className="mb-3" />
            <h2 className="font-heading font-normal text-3xl sm:text-4xl text-charcoal mt-2 mb-2">
              Location &amp; Travel Questions
            </h2>
            <p className="text-ink-muted text-sm sm:text-base font-body">
              Answers on Pune dispatch, outstation travel, and regional Acharya matching.
            </p>
          </div>
          <Accordion items={faqAccordion} defaultOpenId={faqAccordion[0]?.id} />
        </div>
      </section>

      <CtaBlock
        eyebrow="PAN-INDIA & PUNE WEDDING CONCIERGE"
        heading="Planning a Sacred Ceremony in"
        headingAccent="Any of Our 42 Locations?"
        subheading="Connect directly with our Gurukul Acharya desk for auspicious muhurat dates, local venue guidance, and pure turnkey samagri."
        context="Locations Hub"
      />
    </>
  );
}
