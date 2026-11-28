import React from "react";
import Link from "next/link";
import { LotusIcon, DiyaIcon } from "@/components/ui/icons";
import { MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

interface AllLocationsInterlinkProps {
  currentSlug: string;
  poojaSlug?: string;
  poojaTitle?: string;
}

const PUNE_LOCALITIES = [
  { name: "Wakad", slug: "wakad", desc: "IT Corridor / High Density" },
  { name: "Hinjewadi", slug: "hinjewadi", desc: "Tech Parks (Phase 1, 2, 3)" },
  { name: "Baner", slug: "baner", desc: "Prime Residential & Commercial" },
  { name: "Kothrud", slug: "kothrud", desc: "Cultural & Traditional Hub" },
  { name: "Viman Nagar", slug: "viman-nagar", desc: "Airport / High-Net-Worth Zone" },
  { name: "Kharadi", slug: "kharadi", desc: "EON IT Park / Mega Townships" },
  { name: "Magarpatta", slug: "magarpatta", desc: "Cybercity & Residential City" },
  { name: "Hadapsar", slug: "hadapsar", desc: "Amanora / SP Infocity Corridors" },
  { name: "Pimple Saudagar", slug: "pimple-saudagar", desc: "Dense Residential Hub" },
  { name: "Aundh", slug: "aundh", desc: "Established Prime Locality" },
  { name: "Pashan", slug: "pashan", desc: "Residential Corridor" },
  { name: "PCMC", slug: "pcmc", desc: "Pimpri-Chinchwad Core" },
  { name: "Pimpri", slug: "pimpri", desc: "Commercial & Residential" },
  { name: "Chinchwad", slug: "chinchwad", desc: "Residential & Commercial" },
  { name: "Ravet", slug: "ravet", desc: "Fastest Growing PCMC Hub" },
  { name: "Shivaji Nagar", slug: "shivaji-nagar", desc: "Central Pune Hub" },
  { name: "Deccan Gymkhana", slug: "deccan", desc: "Traditional Central Pune" },
  { name: "Koregaon Park", slug: "koregaon-park", desc: "Premium Upscale Pune" },
  { name: "Kalyani Nagar", slug: "kalyani-nagar", desc: "Premium IT & Residential" },
  { name: "Pune Camp", slug: "camp", desc: "Cantonment & Historic" },
  { name: "Bavdhan", slug: "bavdhan", desc: "Chandani Chowk / West Pune" },
  { name: "Warje", slug: "warje", desc: "Mumbai-Bangalore Highway Zone" },
  { name: "Katraj", slug: "katraj", desc: "South Pune & Temples" },
  { name: "Sinhagad Road", slug: "sinhagad-road", desc: "Dense Residential Corridor" },
  { name: "Kondhwa", slug: "kondhwa", desc: "South-East Residential Zone" },
];

const NEARBY_CITIES = [
  { name: "Pune", slug: "pune", tag: "Primary Hub" },
  { name: "Mumbai", slug: "mumbai", tag: "Metro Corridor" },
  { name: "Lonavala", slug: "lonavala", tag: "Hill Station Wedding" },
  { name: "Mulshi", slug: "mulshi", tag: "Lakeside Resort Rites" },
  { name: "Alibaug", slug: "alibaug", tag: "Coastal Destination" },
  { name: "Mahabaleshwar", slug: "mahabaleshwar", tag: "Heritage Highland Rites" },
  { name: "Nashik", slug: "nashik", tag: "Holy Godavari Mandaps" },
  { name: "Kolhapur", slug: "kolhapur", tag: "Mahalakshmi Shodasha" },
  { name: "Satara / Wai", slug: "satara-wai", tag: "Krishna River Ghath" },
  { name: "Shirdi", slug: "shirdi", tag: "Sacred Pilgrim Rites" },
  { name: "Goa", slug: "goa", tag: "Beachside Vedic Mandap" },
  { name: "Udaipur", slug: "udaipur", tag: "Palace Destination" },
];

export function AllLocationsInterlink({ currentSlug, poojaSlug, poojaTitle }: AllLocationsInterlinkProps) {
  const getHref = (locSlug: string) =>
    poojaSlug ? `/destinations/${locSlug}/poojas/${poojaSlug}` : `/destinations/${locSlug}`;

  return (
    <section id="local-coverage-section" className="py-14 sm:py-16 border-t border-[#E2D5BE]/70 bg-[#FFFDF8]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <LotusIcon size={18} className="text-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-dark">
                Local Coverage
              </span>
            </div>
            <h2 className="font-heading font-normal text-2xl sm:text-3xl md:text-4xl text-charcoal tracking-tight">
              {poojaTitle ? `${poojaTitle} Across Pune & Nearby Cities` : "Vedic Wedding Pooja Across Pune & Nearby Cities"}
            </h2>
            <p className="text-xs sm:text-sm text-charcoal/70 mt-1.5 font-body">
              Our Gurukul-trained Acharyas travel across all Pune localities and major destination wedding hubs with complete pure samagri.
            </p>
          </div>
        </Reveal>

        {/* 1. Pune Localities (25 Areas) */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-4 h-4 text-gold" />
            <h3 className="font-heading text-lg sm:text-xl text-charcoal font-medium">
              Pune City &amp; PCMC Localities (25 Areas)
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {PUNE_LOCALITIES.map((loc) => {
              const isCurrent = currentSlug === loc.slug;
              return (
                <Link
                  key={loc.slug}
                  href={getHref(loc.slug)}
                  className={`p-3 rounded-2xl border text-xs transition-all duration-200 block ${isCurrent
                      ? "bg-gold/15 border-gold text-charcoal font-semibold shadow-2xs"
                      : "bg-[#FAF6EE]/80 border-[#E8DFD3] text-charcoal/80 hover:bg-white hover:border-gold/60 hover:text-charcoal shadow-2xs"
                    }`}
                >
                  <span className="font-medium block text-charcoal">{loc.name}</span>
                  <span className="text-[10px] text-charcoal/60 block mt-0.5 truncate">
                    {loc.desc}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* 2. Destination Cities & Regional Hubs */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <DiyaIcon size={16} className="text-gold" />
            <h3 className="font-heading text-lg sm:text-xl text-charcoal font-medium">
              Popular Nearby Destination Cities &amp; Regions
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {NEARBY_CITIES.map((city) => {
              const isCurrent = currentSlug === city.slug;
              return (
                <Link
                  key={city.slug}
                  href={getHref(city.slug)}
                  className={`p-3 rounded-2xl border text-xs transition-all duration-200 block text-center ${isCurrent
                      ? "bg-gold/15 border-gold text-charcoal font-semibold shadow-2xs"
                      : "bg-[#FAF6EE]/80 border-[#E8DFD3] text-charcoal/80 hover:bg-white hover:border-gold/60 hover:text-charcoal shadow-2xs"
                    }`}
                >
                  <span className="font-medium block text-charcoal">{city.name}</span>
                  <span className="text-[10px] text-emerald-700 block mt-0.5">
                    {city.tag}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
