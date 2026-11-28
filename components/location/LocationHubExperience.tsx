"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { m, AnimatePresence } from "motion/react";
import { Search, X, Sparkles, Compass, Clock, ShieldCheck } from "lucide-react";
import {
  LocationPinIcon,
  ArrowRightIcon,
  LotusIcon,
  DiyaIcon,
} from "@/components/ui/icons";
import { motionTokens } from "@/lib/motion/tokens";

export interface EnrichedLocationItem {
  slug: string;
  name: string;
  state: string;
  zone:
    | "Pan-India Heritage"
    | "Sahyadri & State"
    | "West Pune & PCMC"
    | "Central & East Pune";
  dispatchBadge: string;
  accentGradient: string;
  poster: string;
  subtitle: string;
  overview: string;
  localities: string[];
}

interface LocationHubExperienceProps {
  locations: EnrichedLocationItem[];
}

type FilterKey =
  | "All"
  | "Pan-India Heritage"
  | "Sahyadri & State"
  | "West Pune & PCMC"
  | "Central & East Pune";

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: "All", label: "All 42 Locations" },
  { key: "Pan-India Heritage", label: "Pan-India Heritage (7)" },
  { key: "Sahyadri & State", label: "Sahyadri & State (9)" },
  { key: "West Pune & PCMC", label: "West Pune & PCMC (11)" },
  { key: "Central & East Pune", label: "Central & East Pune (15)" },
];

export function LocationHubExperience({
  locations,
}: LocationHubExperienceProps) {
  const [query, setQuery] = useState("");
  const [activeZone, setActiveZone] = useState<FilterKey>("All");
  const [spotlight, setSpotlight] = useState<EnrichedLocationItem>(
    locations.find((l) => l.slug === "udaipur") || locations[0]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return locations.filter((loc) => {
      const matchesZone = activeZone === "All" || loc.zone === activeZone;
      if (!matchesZone) return false;
      if (!q) return true;
      return (
        loc.name.toLowerCase().includes(q) ||
        loc.state.toLowerCase().includes(q) ||
        loc.zone.toLowerCase().includes(q) ||
        loc.overview.toLowerCase().includes(q) ||
        loc.localities.some((sub) => sub.toLowerCase().includes(q))
      );
    });
  }, [locations, query, activeZone]);

  const heritageAndRetreats = filtered.filter(
    (l) => l.zone === "Pan-India Heritage" || l.zone === "Sahyadri & State"
  );
  const westPune = filtered.filter((l) => l.zone === "West Pune & PCMC");
  const centralEastPune = filtered.filter(
    (l) => l.zone === "Central & East Pune"
  );

  return (
    <>
      {/* ───────────────────────────────────────────────────────────
          1. ASYMMETRIC EDITORIAL HERO WITH 3-FRAME ANIMATED COLLAGE
      ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-[#FAF6EE] border-b border-gold/25 overflow-hidden py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Editorial Headline + Search */}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionTokens.duration.base,
                ease: motionTokens.easing.easeOutExpo,
              }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFDF8] border border-gold/45 shadow-2xs">
                <DiyaIcon size={14} className="text-gold-dark" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  42 Sacred Ceremony Locations Across India
                </span>
              </div>

              <h1 className="font-heading font-normal text-3xl sm:text-5xl lg:text-[52px] text-charcoal leading-[1.12] text-balance">
                Where Our Gurukul Acharyas{" "}
                <span className="italic text-vermilion font-normal">
                  Serve Your Family
                </span>
              </h1>

              <p className="text-ink-muted text-base sm:text-lg leading-relaxed font-body max-w-2xl">
                From heritage wadas in Kothrud and IT-corridor homes in Wakad &amp; Baner to Sahyadri lakeside retreats in Mulshi &amp; Lonavala and royal palace mandaps in Udaipur, Jaipur, Goa &amp; Varanasi — explore every location we serve in detail.
              </p>

              {/* Interactive Live Search */}
              <div className="max-w-xl">
                <div className="relative flex items-center">
                  <Search
                    size={18}
                    className="absolute left-4 text-gold-dark pointer-events-none"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search city, Pune locality, or venue (e.g. Udaipur, Kothrud, Lonavala, Baner)..."
                    aria-label="Search served wedding locations"
                    className="w-full pl-11 pr-12 py-3.5 rounded-2xl bg-[#FFFDF8] border border-gold/45 text-charcoal text-sm font-body shadow-xs hover:border-vermilion/60 focus:outline-none focus:ring-2 focus:ring-vermilion/30 transition-all placeholder:text-ink-muted/60"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear location search"
                      className="absolute right-3 w-7 h-7 rounded-full bg-sand/70 hover:bg-vermilion hover:text-white text-charcoal flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                {/* Quick Jump Chips */}
                <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
                  <span className="text-ink-muted font-medium">Popular:</span>
                  {["Pune", "Udaipur", "Mumbai", "Lonavala", "Kothrud", "Goa"].map(
                    (city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setQuery(city)}
                        className="px-2.5 py-0.5 rounded-full bg-[#FFFDF8] border border-gold/35 hover:border-vermilion hover:bg-vermilion hover:text-white text-charcoal font-medium transition-all duration-200 cursor-pointer"
                      >
                        {city}
                      </button>
                    )
                  )}
                </div>
              </div>
            </m.div>

            {/* Right Column: Staggered 3-Poster Heritage Collage */}
            <div className="lg:col-span-5 grid grid-cols-3 gap-3 sm:gap-4 items-center">
              {[
                {
                  src: "/images/destinations/Udaipur Sunset Palace Panorama.avif",
                  label: "Udaipur",
                  offset: "translate-y-4",
                  delay: 0.1,
                },
                {
                  src: "/images/destinations/Pune Fort at Golden Hour.avif",
                  label: "Pune Base",
                  offset: "-translate-y-4",
                  delay: 0.2,
                },
                {
                  src: "/images/destinations/Golden Varanasi Ghats at Sunset.avif",
                  label: "Varanasi",
                  offset: "translate-y-2",
                  delay: 0.3,
                },
              ].map((card) => (
                <m.button
                  key={card.label}
                  type="button"
                  onClick={() =>
                    setQuery(card.label === "Pune Base" ? "Pune" : card.label)
                  }
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: card.delay }}
                  whileHover={{ y: -8, scale: 1.03 }}
                  className={`group relative aspect-[3/4.6] rounded-t-full rounded-b-2xl overflow-hidden border-2 border-gold/55 hover:border-vermilion shadow-lg cursor-pointer transition-colors ${card.offset}`}
                >
                  <Image
                    src={card.src}
                    alt={`Vedic wedding ceremonies in ${card.label}`}
                    fill
                    priority
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 1024px) 30vw, 180px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent group-hover:from-vermilion/80 transition-colors duration-300" />
                  <span className="absolute bottom-3 inset-x-2 text-center font-heading text-xs sm:text-sm text-[#FFFDF8] tracking-wide">
                    {card.label}
                  </span>
                </m.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          2. STICKY FILTER BAR & LIVE SPOTLIGHT STRIP
      ─────────────────────────────────────────────────────────── */}
      <section className="bg-[#FFFDF8] border-b border-gold/25 py-6 sticky top-[64px] z-30 backdrop-blur-md bg-[#FFFDF8]/95">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter locations by region">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeZone === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveZone(tab.key)}
                  className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "text-white"
                      : "text-charcoal bg-[#FAF6EE] border border-gold/35 hover:border-vermilion"
                  }`}
                >
                  {isSelected && (
                    <m.span
                      layoutId="location-zone-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-vermilion to-[#D97706] shadow-xs z-0"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-ink-muted font-medium shrink-0">
            Showing <strong className="text-charcoal">{filtered.length}</strong> of{" "}
            <strong className="text-charcoal">{locations.length}</strong> served locations
          </p>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          3. LIVE INTERACTIVE SPOTLIGHT PREVIEW
      ─────────────────────────────────────────────────────────── */}
      <section className="bg-[#FFFDF8] py-10 border-b border-gold/20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <m.div
              key={spotlight.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-gradient-to-br from-[#FAF6EE] via-[#FFFDF8] to-[#F4EDE0] border border-gold/40 p-5 sm:p-8 shadow-sm"
            >
              <div className="lg:col-span-4 relative aspect-[16/10] rounded-2xl overflow-hidden border border-gold/45 shadow-md">
                <Image
                  src={spotlight.poster}
                  alt={`Vedic ceremonies in ${spotlight.name}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 420px"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#FFFDF8]/95 border border-gold/50 text-[10px] font-bold uppercase tracking-wider text-vermilion">
                  {spotlight.zone}
                </span>
              </div>

              <div className="lg:col-span-8 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-dark">
                    <Sparkles size={14} />
                    <span>Live Location Spotlight</span>
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold">
                    {spotlight.dispatchBadge}
                  </span>
                </div>

                <h2 className="font-heading text-2xl sm:text-3xl text-charcoal">
                  Vedic Weddings &amp; Poojas in{" "}
                  <span className="italic text-vermilion">
                    {spotlight.name}
                  </span>
                </h2>

                <p className="text-sm text-ink-muted leading-relaxed max-w-3xl">
                  {spotlight.overview}
                </p>

                {spotlight.localities.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark mr-1">
                      Areas &amp; Venues:
                    </span>
                    {spotlight.localities.slice(0, 6).map((area) => (
                      <span
                        key={area}
                        className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#FFFDF8] border border-gold/30 text-charcoal"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-2">
                  <Link
                    href={`/destinations/${spotlight.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-vermilion hover:bg-vermilion-dk text-white text-xs sm:text-sm font-semibold transition-all shadow-xs"
                  >
                    <span>Open Complete {spotlight.name} Guide</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          4. HERITAGE CITIES & SAHYADRI RETREATS (Colorful Hover Posters)
      ─────────────────────────────────────────────────────────── */}
      {heritageAndRetreats.length > 0 && (
        <section className="bg-[#FAF6EE] py-14 sm:py-20 border-b border-gold/20">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
            >
              <div>
                <p className="eyebrow mb-2">
                  Destination &amp; Weekend Mandaps
                </p>
                <h2 className="font-heading font-normal text-3xl sm:text-4xl text-charcoal">
                  Pan-India Heritage &amp;{" "}
                  <span className="italic text-vermilion">
                    Sahyadri Retreats
                  </span>
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-ink-muted max-w-md">
                Hover any destination to preview coverage, or click to explore local venues, travel logistics, and ceremony packages.
              </p>
            </m.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
              {heritageAndRetreats.map((loc, idx) => (
                <m.div
                  key={loc.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min((idx % 4) * 0.08, 0.3),
                  }}
                >
                  <Link
                    href={`/destinations/${loc.slug}`}
                    onMouseEnter={() => setSpotlight(loc)}
                    className="group relative flex flex-col h-full rounded-3xl overflow-hidden bg-[#FFFDF8] border border-gold/35 hover:border-transparent transition-all duration-300 shadow-xs hover:shadow-[0_18px_45px_rgba(180,50,43,0.18)] hover:-translate-y-2"
                  >
                    {/* Colorful Hover Gradient Ring */}
                    <div
                      className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none p-[2px] bg-gradient-to-br ${loc.accentGradient}`}
                    >
                      <div className="w-full h-full bg-[#FFFDF8] rounded-[22px]" />
                    </div>

                    {/* Poster Image */}
                    <div className="relative aspect-[4/4.6] overflow-hidden rounded-t-[22px] z-10">
                      <Image
                        src={loc.poster}
                        alt={`Vedic wedding ceremonies in ${loc.name}`}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent group-hover:from-vermilion/85 transition-colors duration-300" />

                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFFDF8]/95 text-[10px] font-bold uppercase tracking-wider text-charcoal group-hover:bg-vermilion group-hover:text-white transition-colors">
                        {loc.dispatchBadge}
                      </span>

                      <div className="absolute bottom-3 inset-x-4 text-[#FFFDF8]">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-gold-light font-semibold">
                          {loc.state}
                        </p>
                        <h3 className="font-heading text-2xl leading-tight">
                          {loc.name}
                        </h3>
                      </div>
                    </div>

                    {/* Editorial Details */}
                    <div className="relative z-10 p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                      <p className="text-xs text-ink-muted leading-relaxed line-clamp-2">
                        {loc.subtitle || loc.overview}
                      </p>
                      <div className="flex items-center justify-between pt-2 border-t border-gold/20">
                        <span className="text-[11px] font-semibold text-gold-dark group-hover:text-vermilion transition-colors">
                          {loc.localities.length > 0
                            ? `${loc.localities.length}+ Key Areas`
                            : "Full Ceremony Guide"}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-vermilion group-hover:translate-x-1 transition-transform">
                          <span>Explore</span>
                          <ArrowRightIcon size={12} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </m.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───────────────────────────────────────────────────────────
          5. PUNE & PCMC NEIGHBORHOOD ATLAS (26 Localities in Detail)
      ─────────────────────────────────────────────────────────── */}
      {(westPune.length > 0 || centralEastPune.length > 0) && (
        <section className="bg-[#FFFDF8] py-14 sm:py-20 border-b border-gold/20">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mb-12"
            >
              <p className="eyebrow mb-2">Same-Day Acharya Dispatch</p>
              <h2 className="font-heading font-normal text-3xl sm:text-4xl text-charcoal mb-3">
                Complete Pune &amp; PCMC{" "}
                <span className="italic text-vermilion">
                  Neighborhood Atlas
                </span>
              </h2>
              <p className="text-ink-muted text-sm sm:text-base font-body leading-relaxed">
                Every Pune neighborhood below has dedicated local Acharya coverage for home Griha Pravesh, society halls, heritage wadas, and banquet lawns.
              </p>
            </m.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
              {/* Central, South & East Pune */}
              {centralEastPune.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-gold/30">
                    <h3 className="font-heading text-xl sm:text-2xl text-charcoal">
                      Central, South &amp; East Pune
                    </h3>
                    <span className="text-xs font-semibold text-gold-dark bg-[#FAF6EE] px-3 py-1 rounded-full border border-gold/30">
                      {centralEastPune.length} Localities
                    </span>
                  </div>

                  <div className="divide-y divide-gold/20">
                    {centralEastPune.map((loc, idx) => (
                      <m.div
                        key={loc.slug}
                        initial={{ opacity: 0, x: -14 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.35, delay: (idx % 6) * 0.04 }}
                      >
                        <Link
                          href={`/destinations/${loc.slug}`}
                          onMouseEnter={() => setSpotlight(loc)}
                          className="group flex items-center justify-between gap-4 py-3.5 px-3 -mx-3 rounded-2xl hover:bg-gradient-to-r hover:from-vermilion/8 hover:via-amber-500/8 hover:to-gold/15 transition-all duration-200"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <LocationPinIcon
                                size={14}
                                className="text-vermilion shrink-0 group-hover:scale-125 transition-transform"
                              />
                              <span className="font-heading text-lg text-charcoal group-hover:text-vermilion transition-colors">
                                {loc.name}
                              </span>
                            </div>
                            <p className="text-xs text-ink-muted truncate mt-0.5 pl-5">
                              {loc.subtitle || loc.overview}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-dark group-hover:text-vermilion shrink-0">
                            <span>Guide</span>
                            <ArrowRightIcon
                              size={12}
                              className="group-hover:translate-x-1 transition-transform"
                            />
                          </span>
                        </Link>
                      </m.div>
                    ))}
                  </div>
                </div>
              )}

              {/* West Pune & PCMC */}
              {westPune.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-gold/30">
                    <h3 className="font-heading text-xl sm:text-2xl text-charcoal">
                      West Pune &amp; PCMC Corridor
                    </h3>
                    <span className="text-xs font-semibold text-gold-dark bg-[#FAF6EE] px-3 py-1 rounded-full border border-gold/30">
                      {westPune.length} Localities
                    </span>
                  </div>

                  <div className="divide-y divide-gold/20">
                    {westPune.map((loc, idx) => (
                      <m.div
                        key={loc.slug}
                        initial={{ opacity: 0, x: 14 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.35, delay: (idx % 6) * 0.04 }}
                      >
                        <Link
                          href={`/destinations/${loc.slug}`}
                          onMouseEnter={() => setSpotlight(loc)}
                          className="group flex items-center justify-between gap-4 py-3.5 px-3 -mx-3 rounded-2xl hover:bg-gradient-to-r hover:from-amber-500/8 hover:via-vermilion/8 hover:to-gold/15 transition-all duration-200"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <LocationPinIcon
                                size={14}
                                className="text-vermilion shrink-0 group-hover:scale-125 transition-transform"
                              />
                              <span className="font-heading text-lg text-charcoal group-hover:text-vermilion transition-colors">
                                {loc.name}
                              </span>
                            </div>
                            <p className="text-xs text-ink-muted truncate mt-0.5 pl-5">
                              {loc.subtitle || loc.overview}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-dark group-hover:text-vermilion shrink-0">
                            <span>Guide</span>
                            <ArrowRightIcon
                              size={12}
                              className="group-hover:translate-x-1 transition-transform"
                            />
                          </span>
                        </Link>
                      </m.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Empty Search Fallback */}
      {filtered.length === 0 && (
        <section className="bg-[#FFFDF8] py-16 text-center px-4">
          <p className="font-heading text-2xl text-charcoal mb-2">
            No matching location found for &ldquo;{query}&rdquo;
          </p>
          <p className="text-sm text-ink-muted mb-5">
            Our Acharyas travel across India for custom ceremonies — reset filters or message us directly.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveZone("All");
            }}
            className="px-5 py-2.5 rounded-full bg-vermilion text-white text-xs font-semibold cursor-pointer"
          >
            Show All 42 Locations
          </button>
        </section>
      )}

      {/* ───────────────────────────────────────────────────────────
          6. DISPATCH & SAMAGRI LOGISTICS STRIP (What Was Missing)
      ─────────────────────────────────────────────────────────── */}
      <section className="bg-[#F4EDE0] border-b border-gold/25 py-14 sm:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                eyebrow: "Pune & PCMC",
                title: "Same-Day Punctual Arrival",
                desc: "Acharyas arrive 30 minutes prior to Shubh Muhurat with neatly packed dry samagri across all 26 Pune & PCMC neighborhoods.",
              },
              {
                icon: Compass,
                eyebrow: "Sahyadri & Maharashtra",
                title: "Resort & Villa Teams",
                desc: "Dedicated multi-day Acharya teams for Lonavala, Mulshi, Mahabaleshwar, Alibaug, Nashik, and Mumbai destination mandaps.",
              },
              {
                icon: ShieldCheck,
                eyebrow: "Pan-India Heritage",
                title: "Turnkey Destination Brigades",
                desc: "Full Shastric coordination for palace & ghat weddings in Udaipur, Jaipur, Goa, Delhi NCR, Bengaluru, Rishikesh & Varanasi.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="pt-5 border-t border-gold/40 space-y-2.5"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    <Icon size={15} />
                    <span>{item.eyebrow}</span>
                  </div>
                  <h3 className="font-heading text-xl text-charcoal">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
