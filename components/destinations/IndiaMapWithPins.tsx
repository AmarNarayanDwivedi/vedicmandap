"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LocationPinIcon, ArrowRightIcon } from "@/components/ui/icons";

type RegionKey = "All" | "Pune Central & East" | "West Pune & PCMC" | "Sahyadri & State" | "Pan-India";

interface ServedLocation {
  slug: string;
  name: string;
  region: Exclude<RegionKey, "All">;
  dispatch: string;
  note: string;
  poster: string;
}

const LOCATIONS: ServedLocation[] = [
  // Pune Central, South & East (15)
  { slug: "pune", name: "Pune (Primary Base)", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "Home wadas, society halls & city mandaps", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "kothrud", name: "Kothrud", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "Traditional family wadas & residential halls", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "deccan", name: "Deccan Gymkhana", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "Heritage bungalows & classic mandaps", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "shivaji-nagar", name: "Shivaji Nagar", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "Central Pune lawns & family residences", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "camp", name: "Pune Camp", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "Club lawns & boutique hotel ceremonies", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "koregaon-park", name: "Koregaon Park", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "5-star ballrooms & garden mandaps", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "kalyani-nagar", name: "Kalyani Nagar", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "Upscale residences & banquet venues", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "viman-nagar", name: "Viman Nagar", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "Airport corridor hotels & home poojas", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "kharadi", name: "Kharadi", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "East Pune townships & luxury lawns", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "magarpatta", name: "Magarpatta", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "Township clubhouses & family ceremonies", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "hadapsar", name: "Hadapsar", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "Banquet halls & residential griha pravesh", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "warje", name: "Warje", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "West-south residential societies & halls", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "katraj", name: "Katraj", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "South Pune family homes & mangal karyalayas", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "sinhagad-road", name: "Sinhagad Road", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "Riverside lawns & traditional ceremonies", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "kondhwa", name: "Kondhwa", region: "Pune Central & East", dispatch: "Same-Day Dispatch", note: "Hillside resorts & residential venues", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },

  // West Pune & PCMC (11)
  { slug: "baner", name: "Baner", region: "West Pune & PCMC", dispatch: "Same-Day Dispatch", note: "Boutique banquets & high-rise home poojas", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "wakad", name: "Wakad", region: "West Pune & PCMC", dispatch: "Same-Day Dispatch", note: "IT corridor residences & wedding lawns", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "hinjewadi", name: "Hinjewadi", region: "West Pune & PCMC", dispatch: "Same-Day Dispatch", note: "Township clubhouses & resort weddings", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "aundh", name: "Aundh", region: "West Pune & PCMC", dispatch: "Same-Day Dispatch", note: "Classic bungalows & family mandaps", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "pashan", name: "Pashan", region: "West Pune & PCMC", dispatch: "Same-Day Dispatch", note: "Serene green-belt homes & lawns", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "bavdhan", name: "Bavdhan", region: "West Pune & PCMC", dispatch: "Same-Day Dispatch", note: "Hill-view resorts & residential societies", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "pimple-saudagar", name: "Pimple Saudagar", region: "West Pune & PCMC", dispatch: "Same-Day Dispatch", note: "Family societies & community halls", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "pcmc", name: "PCMC Hub", region: "West Pune & PCMC", dispatch: "Same-Day Dispatch", note: "Full Pimpri-Chinchwad Acharya coverage", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "pimpri", name: "Pimpri", region: "West Pune & PCMC", dispatch: "Same-Day Dispatch", note: "Mangal karyalayas & home rituals", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "chinchwad", name: "Chinchwad", region: "West Pune & PCMC", dispatch: "Same-Day Dispatch", note: "Traditional temples & family ceremonies", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },
  { slug: "ravet", name: "Ravet", region: "West Pune & PCMC", dispatch: "Same-Day Dispatch", note: "Expressway-side lawns & new homes", poster: "/images/destinations/Pune Fort at Golden Hour.avif" },

  // Sahyadri, Konkan & Maharashtra Getaways (9)
  { slug: "lonavala", name: "Lonavala", region: "Sahyadri & State", dispatch: "Dedicated Travel", note: "Hilltop villa & resort destination vivah", poster: "/images/destinations/vedic-wedding-pooja.avif" },
  { slug: "mulshi", name: "Mulshi", region: "Sahyadri & State", dispatch: "Dedicated Travel", note: "Lakeside mandaps & nature retreats", poster: "/images/destinations/vedic-wedding-pooja.avif" },
  { slug: "mahabaleshwar", name: "Mahabaleshwar", region: "Sahyadri & State", dispatch: "Multi-Day Team", note: "Heritage hill-station wedding celebrations", poster: "/images/destinations/vedic-wedding-pooja.avif" },
  { slug: "alibaug", name: "Alibaug", region: "Sahyadri & State", dispatch: "Multi-Day Team", note: "Coastal villa & sunset mandap ceremonies", poster: "/images/destinations/Alibaug Sunset Terrace Postcard.avif" },
  { slug: "mumbai", name: "Mumbai", region: "Sahyadri & State", dispatch: "Dedicated Team", note: "Sea-facing hotels & heritage club venues", poster: "/images/destinations/Mumbai Sunset_ A Regal Coastal Postcard.avif" },
  { slug: "nashik", name: "Nashik", region: "Sahyadri & State", dispatch: "Multi-Day Team", note: "Vineyard resorts & sacred Godavari rites", poster: "/images/destinations/Nashik Ghats at Golden Hour.avif" },
  { slug: "satara-wai", name: "Satara & Wai", region: "Sahyadri & State", dispatch: "Dedicated Travel", note: "Krishna valley ghats & ancestral wadas", poster: "/images/destinations/vedic-wedding-pooja.avif" },
  { slug: "kolhapur", name: "Kolhapur", region: "Sahyadri & State", dispatch: "Multi-Day Team", note: "Royal heritage lawns & Mahalaxmi region", poster: "/images/destinations/vedic-wedding-pooja.avif" },
  { slug: "shirdi", name: "Shirdi", region: "Sahyadri & State", dispatch: "Dedicated Travel", note: "Devotional family poojas & wedding halls", poster: "/images/destinations/vedic-wedding-pooja.avif" },

  // Pan-India Heritage & Destination Cities (7)
  { slug: "udaipur", name: "Udaipur", region: "Pan-India", dispatch: "Destination Team", note: "Palace courtyards & Lake Pichola mandaps", poster: "/images/destinations/Udaipur Sunset Palace Panorama.avif" },
  { slug: "jaipur", name: "Jaipur", region: "Pan-India", dispatch: "Destination Team", note: "Royal havelis & heritage fort weddings", poster: "/images/destinations/Jaipur Golden Hour Palace Postcard.avif" },
  { slug: "goa", name: "Goa", region: "Pan-India", dispatch: "Destination Team", note: "Beachfront resorts & intimate sunset pheras", poster: "/images/destinations/Goa Sunset Coastal Travel Poster.avif" },
  { slug: "delhi", name: "Delhi NCR", region: "Pan-India", dispatch: "Destination Team", note: "Farmhouse mandaps & grand hotel ceremonies", poster: "/images/destinations/Delhi Monuments at Golden Hour.avif" },
  { slug: "bengaluru", name: "Bengaluru", region: "Pan-India", dispatch: "Destination Team", note: "Garden palace venues & South-North rites", poster: "/images/destinations/Bengaluru Golden Hour Garden Postcard.avif" },
  { slug: "rishikesh", name: "Rishikesh", region: "Pan-India", dispatch: "Destination Team", note: "Ganga bank spiritual vivah & ashram rites", poster: "/images/destinations/Rishikesh Golden Hour Riverside Poster.avif" },
  { slug: "varanasi", name: "Varanasi", region: "Pan-India", dispatch: "Destination Team", note: "Sacred Kashi ghats & ancestral Vedic sanskar", poster: "/images/destinations/Golden Varanasi Ghats at Sunset.avif" },
];

const REGIONS: RegionKey[] = [
  "All",
  "Pune Central & East",
  "West Pune & PCMC",
  "Sahyadri & State",
  "Pan-India",
];

const GROUP_ORDER: Exclude<RegionKey, "All">[] = [
  "Pune Central & East",
  "West Pune & PCMC",
  "Sahyadri & State",
  "Pan-India",
];

export default function IndiaMapWithPins() {
  const [selectedRegion, setSelectedRegion] = useState<RegionKey>("Pan-India");
  const [activeLoc, setActiveLoc] = useState<ServedLocation>(
    () => LOCATIONS.find((l) => l.region === "Pan-India") || LOCATIONS[0]
  );

  const visibleGroups =
    selectedRegion === "All"
      ? GROUP_ORDER
      : GROUP_ORDER.filter((g) => g === selectedRegion);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* ─────────────────────────────────────────────────────────
            LEFT COLUMN (lg:col-span-5): Editorial Summary & Live Spotlight
        ───────────────────────────────────────────────────────── */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
          <div>
            <p className="eyebrow mb-2">WHERE WE SERVE · 42 DESTINATIONS</p>
            <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[42px] text-charcoal leading-[1.16] mb-4">
              Sacred Ceremonies Across{" "}
              <span className="italic text-vermilion font-normal">
                Pune, Sahyadri &amp; India
              </span>
            </h2>
            <p className="text-ink-muted text-sm sm:text-base leading-relaxed font-body">
              Punctual same-day Acharya arrival across 26 Pune &amp; PCMC neighborhoods, dedicated travel teams for 9 Sahyadri &amp; Konkan retreats, and full ceremonial brigades for 7 Pan-India heritage cities.
            </p>
          </div>

          {/* Hairline-Separated Coverage Highlights (No Boxy Stats Card) */}
          <div className="py-4 border-y border-gold/30 grid grid-cols-3 gap-4">
            <div>
              <span className="font-heading text-2xl sm:text-[28px] text-charcoal block leading-none">
                26
              </span>
              <span className="text-[11px] font-medium text-ink-muted uppercase tracking-wider mt-1.5 block">
                Pune &amp; PCMC
              </span>
            </div>
            <div className="border-l border-gold/25 pl-4">
              <span className="font-heading text-2xl sm:text-[28px] text-gold-dark block leading-none">
                9
              </span>
              <span className="text-[11px] font-medium text-ink-muted uppercase tracking-wider mt-1.5 block">
                Sahyadri &amp; State
              </span>
            </div>
            <div className="border-l border-gold/25 pl-4">
              <span className="font-heading text-2xl sm:text-[28px] text-vermilion block leading-none">
                7
              </span>
              <span className="text-[11px] font-medium text-ink-muted uppercase tracking-wider mt-1.5 block">
                Pan-India Cities
              </span>
            </div>
          </div>

          {/* Active Location Spotlight */}
          <div className="pt-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark mb-2.5">
              Selected Destination Spotlight
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center bg-[#FFFDF8] border border-gold/40 rounded-2xl p-3.5 shadow-xs">
              <div className="relative w-full sm:w-28 aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden shrink-0 bg-sand/30">
                <Image
                  src={activeLoc.poster}
                  alt={`Vedic wedding ceremonies in ${activeLoc.name}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 120px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-1">
                  <LocationPinIcon size={14} className="text-vermilion shrink-0" />
                  <h3 className="font-heading text-lg text-charcoal truncate">
                    {activeLoc.name}
                  </h3>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed mb-2.5">
                  {activeLoc.note}
                </p>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-dark bg-gold/12 px-2.5 py-0.5 rounded-full">
                    {activeLoc.dispatch}
                  </span>
                  <Link
                    href={`/destinations/${activeLoc.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-vermilion hover:text-vermilion-dk transition-colors"
                  >
                    <span>View Guide</span>
                    <ArrowRightIcon size={12} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────
            RIGHT COLUMN (lg:col-span-7): Clean Scannable Location Directory
        ───────────────────────────────────────────────────────── */}
        <div className="lg:col-span-7 space-y-6">
          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-gold/25">
            {REGIONS.map((reg) => {
              const isActive = selectedRegion === reg;
              return (
                <button
                  key={reg}
                  type="button"
                  onClick={() => {
                    setSelectedRegion(reg);
                    if (reg !== "All") {
                      const firstMatch = LOCATIONS.find((l) => l.region === reg);
                      if (firstMatch) setActiveLoc(firstMatch);
                    }
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-150 cursor-pointer ${isActive
                      ? "bg-vermilion text-white shadow-2xs"
                      : "bg-[#FFFDF8] border border-gold/35 text-charcoal hover:border-gold"
                    }`}
                >
                  {reg === "All" ? "All Locations (42)" : reg}
                </button>
              );
            })}
          </div>

          {/* Grouped Interactive Directory (Zero Overlapping Pins) */}
          <div className="space-y-7">
            {visibleGroups.map((group) => {
              const items = LOCATIONS.filter((l) => l.region === group);
              return (
                <div key={group} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
                      {group}
                    </h3>
                    <span className="text-[11px] text-ink-muted font-medium">
                      {items.length} locations
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {items.map((loc) => {
                      const isSelected = activeLoc.slug === loc.slug;
                      return (
                        <Link
                          key={loc.slug}
                          href={`/destinations/${loc.slug}`}
                          onMouseEnter={() => setActiveLoc(loc)}
                          onFocus={() => setActiveLoc(loc)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 border ${isSelected
                              ? "bg-charcoal text-[#FAF6EE] border-charcoal shadow-xs"
                              : "bg-[#FFFDF8] text-charcoal border-gold/30 hover:border-vermilion hover:text-vermilion"
                            }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-gold-light" : "bg-vermilion/60"
                              }`}
                            aria-hidden="true"
                          />
                          <span>{loc.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Link to Complete Destinations Hub */}
          <div className="pt-4 border-t border-gold/25 flex items-center justify-between">
            <p className="text-xs text-ink-muted">
              Hover any location to preview coverage, or click to open its local ceremony guide.
            </p>
            <Link
              href="/location"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-vermilion hover:text-vermilion-dk transition-colors shrink-0"
            >
              <span>All Destinations</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
