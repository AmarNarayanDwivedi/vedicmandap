import { notFound } from "next/navigation";
import Image from "next/image";
import {
  getAllAcharyas,
  getAcharyaBySlug,
  getAllCeremonies,
} from "@/lib/content";
import {
  constructMetadata,
  buildPersonJsonLd,
  buildBreadcrumbListJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import CtaButton from "@/components/whatsapp/CtaButton";
import CtaBlock from "@/components/whatsapp/CtaBlock";
import { CeremonyCard } from "@/components/content/CeremonyCard";
import { Award, BookOpen, Globe2, MapPin, CalendarCheck2 } from "lucide-react";

interface AcharyaPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const acharyas = getAllAcharyas();
  return acharyas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: AcharyaPageProps) {
  const { slug } = await params;
  const acharya = getAcharyaBySlug(slug);
  if (!acharya) return {};

  return constructMetadata({
    title: acharya.seo.title,
    description: acharya.seo.description,
    pathname: `/acharyas/${acharya.slug}`,
    noindex: acharya.placeholder || !acharya.indexable,
  });
}

export default async function AcharyaProfilePage({ params }: AcharyaPageProps) {
  const { slug } = await params;
  const acharya = getAcharyaBySlug(slug);

  if (!acharya) {
    notFound();
  }

  // Related ceremonies performed by this acharya
  const allCeremonies = getAllCeremonies();
  const relatedCeremonies = allCeremonies.filter((c) =>
    c.acharyaSlugs?.includes(acharya.slug)
  );

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Acharyas", href: "/acharyas" },
    { label: acharya.name },
  ];

  const personJsonLd = buildPersonJsonLd(acharya);
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Acharyas", url: "/acharyas" },
    { name: acharya.name, url: `/acharyas/${acharya.slug}` },
  ]);

  return (
    <>
      <JsonLd data={[personJsonLd, breadcrumbJsonLd]} />

      <div className="bg-[#FAF6EE]/75 backdrop-blur-xs py-8 border-b border-sand/50">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      <div className="py-16 md:py-24 bg-transparent relative overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
            {/* Portrait & Core Stats */}
            <div className="lg:col-span-5 bg-warm-white p-6 rounded-2xl border border-sand/80 shadow-xs">
              <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-sand/30 mb-6">
                <Image
                  src={acharya.photo.src}
                  alt={acharya.photo.alt || acharya.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              <div className="space-y-4">
                {acharya.statsVerified && (
                  <div className="flex items-center gap-3 text-sm text-[#2B2723]">
                    <CalendarCheck2 className="w-5 h-5 text-[#7A1E1A] shrink-0" />
                    <span><strong>{acharya.yearsOfExperience}+ Years</strong> of Vedic Priesthood</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm text-[#2B2723]">
                  <BookOpen className="w-5 h-5 text-[#7A1E1A] shrink-0" />
                  <span><strong>Traditions:</strong> {acharya.traditions.join(", ")}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#2B2723]">
                  <Globe2 className="w-5 h-5 text-[#7A1E1A] shrink-0" />
                  <span><strong>Languages:</strong> {acharya.languages.join(", ")}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#2B2723]">
                  <MapPin className="w-5 h-5 text-[#7A1E1A] shrink-0" />
                  <span><strong>Regions Served:</strong> {acharya.regionsServed.join(", ")}</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-sand/50">
                <CtaButton
                  text={`Enquire for ${acharya.name}`}
                  context={acharya.name}
                  className="w-full text-center py-3 rounded-md bg-vermilion hover:bg-vermilion/90 text-white font-medium text-sm transition-colors shadow-xs"
                />
              </div>
            </div>

            {/* Biography & Credentials */}
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold mb-2 block">
                Acharya Profile
              </span>
              <h1 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl text-charcoal tracking-tight mb-2">
                {acharya.name}
              </h1>
              <p className="text-base text-charcoal/60 mb-8 font-medium">
                {acharya.title}
              </p>

              <div className="prose-editorial mb-12">
                <p className="text-base md:text-lg text-charcoal/80 leading-relaxed">
                  {acharya.bio}
                </p>
              </div>

              {/* Shastric Credentials */}
              <div className="mb-12">
                <h2 className="font-heading font-semibold text-2xl text-charcoal mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-gold" />
                  <span>Credentials & Shastric Education</span>
                </h2>
                <ul className="space-y-3">
                  {acharya.credentials.map((cred, idx) => (
                    <li
                      key={idx}
                      className="p-4 rounded-xl bg-warm-white border border-sand/70 text-sm text-charcoal/80 flex items-start gap-3"
                    >
                      <span className="w-2 h-2 rounded-full bg-gold shrink-0 mt-2" />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ceremonies Conducted (only when statsVerified) */}
              {acharya.statsVerified && acharya.ceremoniesPerformed > 0 && (
                <div className="p-6 rounded-2xl bg-white border border-[#DFD2BC] shadow-xs">
                  <h2 className="font-heading font-semibold text-xl text-[#1F1D1A] mb-2">
                    Ceremonies Officiated
                  </h2>
                  <p className="text-sm text-[#2B2723]">
                    {acharya.name} has presided over more than <strong>{acharya.ceremoniesPerformed}</strong> traditional Vedic ceremonies across {acharya.regionsServed.join(", ")}.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Related Case Studies */}
          {relatedCeremonies.length > 0 && (
            <section className="mb-20 pt-12 border-t border-sand">
              <div className="mb-8">
                <h2 className="font-heading font-semibold text-3xl text-charcoal mb-2">
                  Weddings Officiated by {acharya.name}
                </h2>
                <p className="text-charcoal/70 text-sm">
                  Real ceremonies guided with authentic Vedic rituals and bilingual translations.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedCeremonies.map((c) => (
                  <CeremonyCard key={c.slug} ceremony={c} />
                ))}
              </div>
            </section>
          )}

          <CtaBlock
            heading={`Check Availability for ${acharya.name}`}
            subheading="Planning a ceremony in Pune, Mumbai, Goa, or abroad? Chat directly with our coordination team on WhatsApp to confirm dates."
            context={acharya.name}
          />
        </div>
      </div>
    </>
  );
}
