import React from "react";
import Link from "next/link";
import { MapPin, Calendar, ShieldCheck, Building2, Compass, CheckCircle2, Sparkles } from "lucide-react";
import { LotusIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/motion/Reveal";
import type { LocationPoojaContent } from "@/content/schemas/location-pooja";

interface PoojaSeoGuideSectionProps {
  locationName: string;
  poojaTitle: string;
  poojaSlug: string;
  content: LocationPoojaContent;
  nearbyDestinations: { slug: string; name: string }[];
}

export function PoojaSeoGuideSection({
  locationName,
  poojaTitle,
  poojaSlug,
  content,
  nearbyDestinations,
}: PoojaSeoGuideSectionProps) {
  const {
    directAnswer,
    logistics,
    seasonNotes,
    popularZones,
    samagriComparison,
    longFormSections,
    languagesAvailable,
  } = content;

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* 0. Direct Answer Box (Featured Snippet & AI Overview Optimization) */}
      <Reveal>
        <section className="rounded-3xl border border-[#D4A96A]/50 bg-gradient-to-br from-[#FFFDF8] to-[#FAF6EE] p-6 sm:p-8 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-[#D97706]" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A5B13]">
              Quick Overview · {locationName}
            </span>
          </div>
          <h2 className="font-heading font-normal text-xl sm:text-2xl text-[#7A1E1A]">
            {poojaTitle} in {locationName}: Cost, Muhurat &amp; Vidhi Summary
          </h2>
          <p className="text-sm sm:text-[15px] text-[#2B2723] leading-relaxed font-body">
            {directAnswer}
          </p>
        </section>
      </Reveal>

      {/* 1. Local Residential Zones, Dispatch & Society Havan Compliance */}
      <Reveal>
        <section className="rounded-3xl border border-[#E2D5BE]/70 bg-[#FFFDF8] p-6 sm:p-8 lg:p-10 shadow-xs space-y-6">
          <div className="max-w-2xl text-left">
            <div className="flex items-center gap-2 mb-2">
              <LotusIcon size={18} className="text-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-dark">
                Local Society &amp; Havan Logistics
              </span>
            </div>
            <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal tracking-tight">
              Planning {poojaTitle} &amp; Vastu Homa in {locationName}
            </h2>
            <p className="text-xs sm:text-sm text-charcoal/75 mt-1.5 font-body leading-relaxed">
              {seasonNotes}
            </p>
          </div>

          {/* 3-Column Logistics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-[#E8DFD3] space-y-2">
              <div className="flex items-center gap-2 text-gold-dark font-semibold text-xs uppercase tracking-wider">
                <MapPin size={15} />
                <span>Acharya Arrival &amp; Dispatch</span>
              </div>
              <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed font-body">
                {logistics.travel}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-[#E8DFD3] space-y-2">
              <div className="flex items-center gap-2 text-gold-dark font-semibold text-xs uppercase tracking-wider">
                <Calendar size={15} />
                <span>Peak Muhurat Seasons</span>
              </div>
              <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed font-body">
                {logistics.season}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-[#E8DFD3] space-y-2">
              <div className="flex items-center gap-2 text-gold-dark font-semibold text-xs uppercase tracking-wider">
                <ShieldCheck size={15} />
                <span>Society &amp; Smoke Safety</span>
              </div>
              <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed font-body">
                {logistics.permissions}
              </p>
            </div>
          </div>

          {/* Popular Residential Zones */}
          {popularZones && popularZones.length > 0 && (
            <div className="pt-2 space-y-4">
              <div className="flex items-center gap-2">
                <Building2 size={16} className="text-gold-dark" />
                <h3 className="font-heading text-lg sm:text-xl text-charcoal font-medium">
                  Residential Corridors &amp; Property Types Served in {locationName}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {popularZones.map((zone, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white border border-[#E8DFD3] shadow-2xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-base font-semibold text-[#1F1D1A]">
                        {zone.name}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FAF6EE] border border-[#DFD2BC] text-[10px] font-bold text-[#9A5B13] shrink-0">
                        {zone.type}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold text-[#8F2420]">
                      {zone.area}
                    </p>
                    <p className="text-xs text-[#2B2723] leading-relaxed font-body">
                      {zone.havanNotes}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Samagri Comparison Table (Structured Data for Google & Bing Snippets) */}
          <div className="pt-4 border-t border-[#EFE7D8] space-y-4">
            <h3 className="font-heading text-lg sm:text-xl text-charcoal font-medium">
              Samagri Checklist in {locationName}: What Our Pandit Brings vs. Family Arranges
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-[#E2D5BE] space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7A1E1A] block">
                  Brought by Our Gurukul Acharya
                </span>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#2B2723] font-body">
                  {samagriComparison.panditBrings.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-[#15803D] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DFD3] space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#9A5B13] block">
                  Arranged Fresh by Family
                </span>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#2B2723] font-body">
                  {samagriComparison.familyArranges.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-[#D97706] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Languages Bar */}
          <div className="pt-4 border-t border-[#EFE7D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="text-[#3F3A34] font-medium">
              Languages Available:{" "}
              <span className="text-[#1F1D1A] font-semibold">
                {languagesAvailable.join(" · ")}
              </span>
            </div>
            <span className="text-[11px] text-charcoal/60">
              Verified Local Guide · Updated {content.reviewedAt}
            </span>
          </div>
        </section>
      </Reveal>

      {/* 2. Deep Long-Form Local SEO Guide Sections (2,500+ Words Total) */}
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
                  Also Conducting {poojaTitle} Near {locationName}
                </h3>
                <p className="text-xs text-charcoal/65 font-body">
                  Explore nearby Acharya availability and local society logistics:
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {nearbyDestinations.map((near) => (
                <Link
                  key={near.slug}
                  href={`/destinations/${near.slug}/poojas/${poojaSlug}`}
                  className="px-3.5 py-1.5 rounded-full bg-[#FAF6EE] border border-[#E2D5BE] hover:border-gold text-xs font-medium text-charcoal hover:text-[#7A1E1A] transition-colors"
                >
                  {poojaTitle} in {near.name} &rarr;
                </Link>
              ))}
            </div>
          </section>
        </Reveal>
      )}
    </div>
  );
}
