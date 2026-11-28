import React from "react";
import Link from "next/link";
import { MapPin, Calendar, ShieldCheck, Building2, Compass } from "lucide-react";
import { LotusIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/motion/Reveal";
import type { Destination } from "@/content/schemas/destination";

interface LocationSeoGuideSectionProps {
  destination: Destination;
  nearbyDestinations: { slug: string; name: string }[];
}

export function LocationSeoGuideSection({
  destination,
  nearbyDestinations,
}: LocationSeoGuideSectionProps) {
  const {
    name,
    logistics,
    seasonNotes,
    popularVenues,
    longFormSections,
    traditionsCommonHere,
    languagesAvailable,
  } = destination;

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* 1. Local Venue, Travel & Muhurat Logistics */}
      <Reveal>
        <section className="rounded-3xl border border-[#DFD2BC] bg-white p-6 sm:p-8 lg:p-10 shadow-sm space-y-6">
          <div className="max-w-2xl text-left">
            <div className="flex items-center gap-2 mb-2">
              <LotusIcon size={18} className="text-[#B45309]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A5B13]">
                Local Venue &amp; Ceremony Logistics
              </span>
            </div>
            <h2 className="font-heading font-normal text-2xl sm:text-3xl text-[#1F1D1A] tracking-tight">
              Planning Your Wedding Mandap &amp; Havan in {name}
            </h2>
            <p className="text-xs sm:text-sm text-[#3F3A34] mt-1.5 font-body leading-relaxed">
              {seasonNotes}
            </p>
          </div>

          {/* 3-Column Logistics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-[#E2D5BE] space-y-2">
              <div className="flex items-center gap-2 text-[#9A5B13] font-bold text-xs uppercase tracking-wider">
                <MapPin size={15} />
                <span>Acharya Arrival &amp; Travel</span>
              </div>
              <p className="text-xs sm:text-sm text-[#2B2723] leading-relaxed font-body">
                {logistics.travel}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-[#E2D5BE] space-y-2">
              <div className="flex items-center gap-2 text-[#9A5B13] font-bold text-xs uppercase tracking-wider">
                <Calendar size={15} />
                <span>Peak Muhurat Climate</span>
              </div>
              <p className="text-xs sm:text-sm text-[#2B2723] leading-relaxed font-body">
                {logistics.season}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-[#E2D5BE] space-y-2">
              <div className="flex items-center gap-2 text-[#9A5B13] font-bold text-xs uppercase tracking-wider">
                <ShieldCheck size={15} />
                <span>Havan &amp; Venue Compliance</span>
              </div>
              <p className="text-xs sm:text-sm text-[#2B2723] leading-relaxed font-body">
                {logistics.permissions}
              </p>
            </div>
          </div>

          {/* Popular Venues in Location */}
          {popularVenues && popularVenues.length > 0 && (
            <div className="pt-2 space-y-4">
              <div className="flex items-center gap-2">
                <Building2 size={16} className="text-[#9A5B13]" />
                <h3 className="font-heading text-lg sm:text-xl text-[#1F1D1A] font-medium">
                  Popular Wedding Venue Zones &amp; Mandap Settings in {name}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {popularVenues.map((venue, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#E2D5BE] shadow-2xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-base font-semibold text-[#1F1D1A]">
                        {venue.name}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FAF6EE] border border-[#DFD2BC] text-[10px] font-bold text-[#9A5B13] shrink-0">
                        {venue.type}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold text-[#8F2420]">
                      {venue.area}
                    </p>
                    <p className="text-xs text-[#2B2723] leading-relaxed font-body">
                      {venue.havanNotes}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Traditions & Languages Bar */}
          <div className="pt-4 border-t border-[#EFE7D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-bold text-[#4A433B] uppercase tracking-wider text-[10px] mr-1">
                Traditions Served:
              </span>
              {traditionsCommonHere.map((t) => (
                <Link
                  key={t}
                  href={`/traditions/${t}`}
                  className="px-2.5 py-0.5 rounded-full bg-[#FAF6EE] border border-[#DFD2BC] text-[#2B2723] hover:border-gold hover:text-[#7A1E1A] capitalize font-medium transition-colors"
                >
                  {t.replace(/-/g, " ")}
                </Link>
              ))}
            </div>
            <div className="text-[#3F3A34] font-medium">
              Languages: <span className="text-[#1F1D1A] font-semibold">{languagesAvailable.join(" · ")}</span>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 2. Deep Long-Form Local SEO Guide Sections */}
      {longFormSections && longFormSections.length > 0 && (
        <Reveal>
          <section className="rounded-3xl border border-[#DFD2BC] bg-white p-6 sm:p-8 lg:p-10 shadow-sm space-y-8">
            {longFormSections.map((section, idx) => (
              <article
                key={idx}
                className={idx > 0 ? "pt-7 border-t border-[#E8DFD3] space-y-3" : "space-y-3"}
              >
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#9A5B13] block">
                  {section.eyebrow}
                </span>
                <h2 className="font-heading font-normal text-xl sm:text-2xl text-[#7A1E1A] tracking-tight leading-snug">
                  {section.heading}
                </h2>
                <div className="space-y-3.5 text-sm sm:text-[15px] text-[#2B2723] leading-relaxed font-body">
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              </article>
            ))}
          </section>
        </Reveal>
      )}

      {/* 3. Contextual Nearby Areas Interlink */}
      {nearbyDestinations.length > 0 && (
        <Reveal>
          <section className="rounded-2xl border border-[#E2D5BE]/80 bg-[#FFFDF8] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
            <div className="flex items-center gap-2.5">
              <Compass size={18} className="text-gold shrink-0" />
              <div>
                <h3 className="font-heading text-base sm:text-lg text-charcoal font-medium">
                  Also Conducting Vedic Weddings Near {name}
                </h3>
                <p className="text-xs text-charcoal/65 font-body">
                  Explore nearby Acharya availability and venue logistics:
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {nearbyDestinations.map((near) => (
                <Link
                  key={near.slug}
                  href={`/destinations/${near.slug}`}
                  className="px-3.5 py-1.5 rounded-full bg-[#FAF6EE] border border-[#E2D5BE] hover:border-gold text-xs font-medium text-charcoal hover:text-[#7A1E1A] transition-colors"
                >
                  Pandit in {near.name} &rarr;
                </Link>
              ))}
            </div>
          </section>
        </Reveal>
      )}
    </div>
  );
}
