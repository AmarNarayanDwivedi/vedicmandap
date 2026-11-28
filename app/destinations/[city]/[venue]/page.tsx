import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  getAllVenues,
  getVenueBySlug,
  getDestinationBySlug,
  getTierAVenues,
  getRelatedVenues,
  getAcharyaBySlug,
  getCeremonyBySlug,
  getAllServices,
  getVenueScore,
} from "@/lib/content";
import {
  constructMetadata,
  buildVenueJsonLd,
  buildBreadcrumbListJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { DirectAnswer } from "@/components/content/DirectAnswer";
import { VenueFactTable } from "@/components/destinations/VenueFactTable";
import { RelatedVenues } from "@/components/destinations/RelatedVenues";
import { AcharyaCard } from "@/components/content/AcharyaCard";
import { CeremonyCard } from "@/components/content/CeremonyCard";
import { VedicCenterBackground } from "@/components/ui/VedicCenterBackground";
import { FaqList } from "@/components/content/FaqList";
import CtaBlock from "@/components/whatsapp/CtaBlock";
import { Building, ArrowRight, Car, Train } from "lucide-react";

interface VenuePageProps {
  params: Promise<{ city: string; venue: string }>;
}

// Strictly generate pages ONLY for Tier A venues (fallback to all venues with noindex when 0 Tier A exist)
export async function generateStaticParams() {
  const tierAVenues = getTierAVenues();
  const venues = tierAVenues.length > 0 ? tierAVenues : getAllVenues();
  return venues.map((v) => ({
    city: v.citySlug,
    venue: v.slug,
  }));
}

export async function generateMetadata({ params }: VenuePageProps) {
  const { city, venue: venueSlug } = await params;
  const venue = getVenueBySlug(venueSlug);
  const destination = getDestinationBySlug(city);
  if (!venue || !destination) return {};

  const scoreData = getVenueScore(venue.slug);
  const isTierA = scoreData?.tier === "A";

  const title = venue.seo?.title || `Vedic Wedding Ceremonies at ${venue.name}, ${destination.name}`;
  const description =
    venue.seo?.description ||
    `Authentic Vedic wedding ceremonies and verified havan suitability at ${venue.name} in ${venue.area}, ${destination.name}.`;

  return constructMetadata({
    title,
    description,
    pathname: `/destinations/${city}/${venue.slug}`,
    noindex: venue.placeholder || !isTierA,
  });
}

export default async function StandaloneVenuePage({ params }: VenuePageProps) {
  const { city, venue: venueSlug } = await params;
  const venue = getVenueBySlug(venueSlug);
  const destination = getDestinationBySlug(city);

  // Security Gate: strictly forbid rendering standalone page if not Tier A
  const scoreData = getVenueScore(venueSlug);
  if (!venue || !destination || scoreData?.tier !== "A") {
    notFound();
  }

  const relatedVenuesList = getRelatedVenues(venue, 3);
  const relevantServices = getAllServices().slice(0, 3);

  const acharyas = (venue.ourExperience?.acharyaSlugs || [])
    .map((s) => getAcharyaBySlug(s))
    .filter((a): a is NonNullable<typeof a> => a !== undefined);

  const caseStudies = (venue.ourExperience?.caseStudySlugs || [])
    .map((s) => getCeremonyBySlug(s))
    .filter((c): c is NonNullable<typeof c> => c !== undefined);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Destinations", href: "/destinations" },
    { label: destination.name, href: `/destinations/${destination.slug}` },
    { label: venue.name },
  ];

  const venueJsonLd = buildVenueJsonLd(venue);
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Destinations", url: "/destinations" },
    { name: destination.name, url: `/destinations/${destination.slug}` },
    { name: venue.name, url: `/destinations/${destination.slug}/${venue.slug}` },
  ]);

  const whatsappContext = `a wedding at ${venue.name}, ${destination.name}`;

  return (
    <>
      <JsonLd data={[venueJsonLd, breadcrumbJsonLd]} />

      <div className="bg-[#FAF6EE]/75 backdrop-blur-xs py-8 border-b border-sand/50">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      <div className="py-16 md:py-24 bg-transparent relative overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 relative z-10">
          {/* Header & Direct Answer */}
          <div className="max-w-3xl mb-12">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold mb-3">
              <Building className="w-4 h-4" />
              <span>{venue.venueType} &bull; {venue.area}, {destination.name}</span>
            </div>

            <h1 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl text-charcoal tracking-tight mb-6">
              Vedic Wedding Ceremonies at {venue.name}, {destination.name}
            </h1>

            <DirectAnswer
              text={`Vetted ceremony guide for couples planning a sacred Vedic wedding ceremony at ${venue.name} in ${venue.area}, ${destination.name}. Verified protocols for Vivah Homa, mandap options, and experienced Acharyas who have officiated at this property.`}
            />
          </div>

          {/* Photos Showcase */}
          {venue.photos && venue.photos.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {venue.photos.slice(0, 3).map((photo, i) => (
                <div
                  key={i}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden bg-sand/30 shadow-xs"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt || venue.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    priority={i === 0}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Verified Overview */}
          <section className="mb-16 max-w-4xl">
            <h2 className="font-heading font-semibold text-2xl md:text-3xl text-charcoal mb-4">
              Property & Ritual Overview
            </h2>
            <div className="prose-editorial">
              <p className="text-base md:text-lg text-charcoal/80 leading-relaxed font-body">
                {venue.overview}
              </p>
            </div>
          </section>

          {/* Ceremony Suitability & Fact Table */}
          <section className="mb-16">
            <h2 className="font-heading font-semibold text-2xl md:text-3xl text-charcoal mb-2">
              Ceremony Rules & Verified Fact Sheet
            </h2>
            <p className="text-sm text-charcoal/70 mb-4 max-w-2xl">
              Each fact below is verified through direct on-site inspection or venue management confirmation to ensure uninterrupted sacred rites.
            </p>
            <VenueFactTable venue={venue} />
          </section>

          {/* Logistics & Access */}
          {venue.logistics && (
            <section className="mb-16 p-8 rounded-2xl bg-warm-white border border-sand/80 shadow-xs max-w-4xl">
              <h2 className="font-heading font-semibold text-2xl text-charcoal mb-6">
                Logistics, Arrival & Parking
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <Car className="w-5 h-5 text-gold shrink-0 mt-1" />
                  <div>
                    <h3 className="font-heading font-semibold text-base text-charcoal mb-1">
                      Road Access & Valet
                    </h3>
                    <p className="text-sm text-charcoal/70">
                      {venue.logistics.access} &bull; {venue.logistics.parking}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Train className="w-5 h-5 text-gold shrink-0 mt-1" />
                  <div>
                    <h3 className="font-heading font-semibold text-base text-charcoal mb-1">
                      Transit Connectivity
                    </h3>
                    <p className="text-sm text-charcoal/70">
                      {venue.logistics.nearestStationOrAirport}
                    </p>
                  </div>
                </div>
              </div>

              {venue.logistics.notes && venue.logistics.notes !== "unknown" && (
                <div className="mt-6 pt-4 border-t border-sand/50 text-xs text-charcoal/60">
                  <strong>Coordination Note:</strong> {venue.logistics.notes}
                </div>
              )}
            </section>
          )}

          {/* Our Experience / Past Case Studies */}
          {caseStudies.length > 0 && (
            <section className="mb-20 pt-12 border-t border-sand">
              <h2 className="font-heading font-semibold text-2xl md:text-3xl text-charcoal mb-6">
                Past Ceremonies at {venue.name}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {caseStudies.map((c) => (
                  <CeremonyCard key={c.slug} ceremony={c} />
                ))}
              </div>
            </section>
          )}

          {/* Acharyas Who Have Served There */}
          {acharyas.length > 0 && (
            <section className="mb-20 pt-12 border-t border-sand">
              <h2 className="font-heading font-semibold text-2xl md:text-3xl text-charcoal mb-6">
                Acharyas Familiar With This Property
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {acharyas.map((a) => (
                  <AcharyaCard key={a.slug} acharya={a} />
                ))}
              </div>
            </section>
          )}

          {/* Venue FAQs */}
          {venue.faqs && venue.faqs.length > 0 && (
            <section className="mb-20 max-w-3xl">
              <h2 className="font-heading font-semibold text-2xl md:text-3xl text-charcoal mb-6">
                Frequently Asked Questions for {venue.name}
              </h2>
              <FaqList
                faqs={venue.faqs.map((f, i) => ({
                  id: `venue-faq-${i}`,
                  question: f.question,
                  answer: f.answer,
                  category: "Venue Suitability",
                }))}
              />
            </section>
          )}

          {/* Related Services */}
          <section className="mb-20 pt-12 border-t border-sand">
            <h2 className="font-heading font-semibold text-2xl md:text-3xl text-charcoal mb-6">
              Vedic Ceremonies Conducted at {venue.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relevantServices.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/weddings/${svc.slug}`}
                  className="p-6 rounded-xl bg-warm-white border border-sand hover:border-gold transition-all group flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-heading font-semibold text-lg text-charcoal group-hover:text-gold transition-colors mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-charcoal/60">{svc.duration}</p>
                  </div>
                  <div className="mt-4 flex items-center text-xs font-semibold text-gold gap-1">
                    <span>View Ceremony Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Related Venues in Same City */}
          <RelatedVenues
            venues={relatedVenuesList}
            citySlug={destination.slug}
          />

          {/* Closing Context-Aware CTA */}
          <div className="mt-16">
            <CtaBlock
              heading={`Book an Acharya for ${venue.name}`}
              subheading={`Planning your wedding at ${venue.name}? Contact our experienced Acharya team on WhatsApp to reserve your auspicious date and coordinate sacred havan setup.`}
              context={whatsappContext}
            />
          </div>
        </div>
      </div>
    </>
  );
}
