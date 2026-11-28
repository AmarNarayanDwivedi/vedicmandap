"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { m } from "motion/react";
import { Zap, Clock, Sparkles } from "lucide-react";
import { motionTokens } from "@/lib/motion/tokens";

interface LocationTopIntroSectionProps {
  locationName: string;
  heroSubtitle?: string;
  overview?: string;
  whyVedicWeddingsHere?: string;
  localitiesServed?: string[];
  heroImageSrc?: string;
  heroImageAlt?: string;
  heroBadgeText?: string;
  heading?: string;
  sectionHeading?: string;
  quickSummaryText?: string;
  alsoKnownAsText?: string;
  primaryDeity?: string;
  primaryPurpose?: string;
  weddingPageHref?: string;
}

export function LocationTopIntroSection({
  locationName,
  heroSubtitle,
  overview,
  whyVedicWeddingsHere,
  localitiesServed,
  heroImageSrc,
  heroImageAlt,
  heroBadgeText,
  heading,
  sectionHeading,
  quickSummaryText,
  alsoKnownAsText,
  primaryDeity,
  primaryPurpose,
  weddingPageHref,
}: LocationTopIntroSectionProps) {
  return (
    <m.div
      id="top-intro-section"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: motionTokens.duration.base, ease: motionTokens.easing.easeOutExpo }}
      className="rounded-3xl bg-white border border-[#E8DFD3] p-6 sm:p-8 lg:p-10 shadow-xs"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Portrait Wedding Photo (Slimmer width) */}
        <m.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: motionTokens.duration.hero, delay: 0.08, ease: motionTokens.easing.easeOutExpo }}
          className="lg:col-span-4 xl:col-span-3"
        >
          <div className="relative h-[480px] sm:h-[560px] lg:h-[620px] w-full rounded-2xl overflow-hidden border border-[#E2D5BE] shadow-sm group">
            <Image
              src={heroImageSrc || "/images/services/service-vivah.avif"}
              alt={heroImageAlt || `Vedic Wedding Ceremony Mandap in ${locationName}`}
              fill
              priority
              className="object-cover object-center group-hover:scale-102 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 380px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

            {/* Subtle Overlay Badge at bottom */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-white text-center">
              <span className="inline-block px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-xs text-[11px] font-medium tracking-wide uppercase text-white/90 border border-white/20">
                {heroBadgeText || `Authentic Vedic Lagna Vidhi · ${locationName}`}
              </span>
            </div>
          </div>
        </m.div>

        {/* Right Column: Title, Sacred Narrative & Quick Summary Card (Expanded Width) */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: motionTokens.duration.base, delay: 0.14, ease: motionTokens.easing.easeOutExpo }}
          className="lg:col-span-8 xl:col-span-9 space-y-6 text-left"
        >
          {/* Top Badges */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-vermilion text-xs font-semibold tracking-wide">
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>Limited Slots Today</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold tracking-wide">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Book in 2 mins</span>
            </span>
          </div>

          {/* Main Headings */}
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] text-[#7A1E1A] font-medium leading-[1.18] tracking-tight mb-2">
              {heading || `Book Pandit for Shubh Vivah in ${locationName}`}
            </h1>
            <p className="text-sm sm:text-base text-charcoal/75 font-body">
              {heroSubtitle || "(Hindu Wedding Ceremony / Shaadi Puja / Lagna Vidhi)"}
            </p>
            {weddingPageHref && (
              <div className="mt-3">
                <Link
                  href={weddingPageHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-vermilion hover:text-[#8F2420] underline underline-offset-4"
                >
                  <span>Planning a full wedding? Explore Shubh Vivah in {locationName} &rarr;</span>
                </Link>
              </div>
            )}
          </div>

          {/* Section Subhead & Sacred Narrative (Unique per location) */}
          <div className="space-y-4 text-xs sm:text-sm text-charcoal/80 leading-relaxed font-body">
            <h2 className="font-heading text-xl sm:text-2xl text-charcoal font-medium pt-1">
              {sectionHeading || `Shubh Vivah & Vedic Marriage Rites in ${locationName}`}
            </h2>

            {overview && (
              <p className="text-charcoal/90 font-medium">
                {overview}
              </p>
            )}

            {whyVedicWeddingsHere ? (
              <p>{whyVedicWeddingsHere}</p>
            ) : (
              <p>
                <strong className="text-[#D97706] font-semibold">Marriage</strong> called{" "}
                <strong className="text-[#D97706] font-semibold">Vivah Sanskar</strong> or{" "}
                <strong className="text-[#D97706] font-semibold">Lagna Vidhi</strong> in the{" "}
                <strong className="text-[#D97706] font-semibold">Vedic</strong> tradition is regarded as the most sacred and life-defining of the sixteen Samskaras prescribed in Hinduism. Every chant recited, every fire kindled, and every vow taken invokes the blessings of the Almighty, Pancha Bhuta, Navagrahas, and Pitru Devata.
              </p>
            )}

            <p>
              Our Gurukul-trained <strong className="text-[#D97706] font-semibold">Vedic Pandits</strong> in{" "}
              <strong className="text-[#D97706] font-semibold">{locationName}</strong> conduct every ceremony with pristine Sanskrit pronunciation, clear Marathi/Hindi/English explanations, and 100% pure samagri so families experience deep spiritual peace.
            </p>

            {localitiesServed && localitiesServed.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/55 mr-1">
                  Areas Covered:
                </span>
                {localitiesServed.map((loc, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 rounded-full bg-[#FAF6EE] border border-[#E2D5BE] text-[11px] font-medium text-charcoal/80"
                  >
                    {loc}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="h-px w-full bg-[#E8DFD3]" />

          {/* Quick Summary Card (Matches Reference Screenshot) */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFDF8] border border-[#E2D5BE] shadow-2xs space-y-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D97706]">
              <Sparkles className="w-4 h-4 text-[#D97706]" />
              <span>Quick Summary</span>
            </div>

            <p className="text-xs sm:text-sm text-charcoal/85 leading-relaxed font-body">
              {quickSummaryText || (
                <>
                  Book authentic <strong>Shubh Vivah (Hindu Wedding Ceremony / Shaadi Puja / Lagna Vidhi)</strong> services in <strong>{locationName}</strong> starting at <strong>₹11,000</strong>. Performed by highly experienced, verified Pandits. 100% genuine Puja Samagri included. Ideal for unite two souls in holy matrimony according to vedic traditions.
                </>
              )}
            </p>

            {/* Also Known As Tags */}
            <div className="pt-2 border-t border-[#E8DFD3]">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-charcoal/60 block mb-1">
                ALSO KNOWN AS
              </span>
              <p className="text-xs text-charcoal/70 leading-relaxed italic font-body">
                {alsoKnownAsText ||
                  `Wedding Pandit in ${locationName}, Pandit for Marriage in ${locationName}, Shubh Vivah, Marriage Puja, Wedding Ceremony · ${locationName} में शादी का पंडित, विवाह पंडित ${locationName}, शुभ विवाह · ${locationName} लग्नाचे गुरुजी, लग्न पंडित ${locationName}, शुभ विवाह`}
              </p>
            </div>

            {/* Meta Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#E8DFD3] text-xs">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-charcoal/50 block">
                  Primary Deity
                </span>
                <span className="font-medium text-charcoal">
                  {primaryDeity || "Lord Ganesha, Lord Shiva & Goddess Parvati"}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-charcoal/50 block">
                  Primary Purpose
                </span>
                <span className="font-medium text-charcoal">
                  {primaryPurpose || "Unite two souls in holy matrimony according to Vedic traditions"}
                </span>
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </m.div>
  );
}
