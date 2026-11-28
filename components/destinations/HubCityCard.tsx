"use client";

import Image from "next/image";
import Link from "next/link";
import { DestinationItem } from "./DestinationData";
import { ArrowRight, Compass, Calendar, Flame, Check } from "lucide-react";
import { WhatsAppIcon, LocationPinIcon } from "@/components/ui/icons";

interface HubCityCardProps {
  city: DestinationItem;
  isCompared: boolean;
  onToggleCompare: (city: DestinationItem) => void;
  onOpenEnquiry: (city: DestinationItem) => void;
}

export function HubCityCard({
  city,
  isCompared,
  onToggleCompare,
  onOpenEnquiry,
}: HubCityCardProps) {
  return (
    <article
      className="group relative rounded-3xl bg-warm-white border border-sand/80 overflow-hidden transition-all duration-300 hover:border-gold/60 hover:shadow-xl flex flex-col justify-between"
      style={{ boxShadow: "0 6px 20px rgba(31,29,26,0.04)" }}
    >
      {/* Top Media Block */}
      <div>
        <div className="relative aspect-[16/10] overflow-hidden bg-sand/30">
          <Link href={`/destinations/${city.slug}`} className="block w-full h-full" tabIndex={-1}>
            <Image
              src={`/images/destinations/${city.poster}`}
              alt={`Vedic wedding ceremony mandap in ${city.name}, ${city.state}`}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/15 to-transparent" />
          </Link>

          {/* Top Badges */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10 pointer-events-none">
            {/* Guide Badge */}
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-warm-white/95 backdrop-blur-xs text-[11px] font-semibold text-charcoal border border-sand/80 shadow-2xs pointer-events-auto">
              <span className="w-2 h-2 rounded-full bg-vermilion" />
              <span>Full City Guide</span>
            </span>

            {/* Compare Checkbox */}
            <button
              type="button"
              onClick={() => onToggleCompare(city)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border backdrop-blur-xs transition-all pointer-events-auto cursor-pointer ${
                isCompared
                  ? "bg-gold text-white border-gold shadow-xs"
                  : "bg-warm-white/90 text-charcoal/80 border-sand/80 hover:bg-white hover:text-charcoal"
              }`}
              aria-label={`${isCompared ? "Remove" : "Add"} ${city.name} to comparison`}
            >
              {isCompared ? <Check size={11} strokeWidth={3} /> : <span className="text-xs">+</span>}
              <span>{isCompared ? "Comparing" : "Compare"}</span>
            </button>
          </div>

          {/* Bottom City Name & State Overlay */}
          <div className="absolute bottom-3 left-4 right-4 z-10 pointer-events-none">
            <span className="text-[11px] uppercase tracking-wider text-gold-light font-semibold block mb-0.5">
              {city.distanceFromPune ? `${city.distanceFromPune} • ` : ""}{city.state}
            </span>
            <Link
              href={`/destinations/${city.slug}`}
              className="font-heading text-2xl sm:text-[26px] text-warm-white font-normal hover:text-gold-light transition-colors pointer-events-auto block"
            >
              {city.name}
            </Link>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* Tagline */}
          <p className="text-xs sm:text-sm font-medium text-vermilion leading-snug">
            {city.tagline}
          </p>

          {/* Overview Copy */}
          <p className="text-xs sm:text-sm text-charcoal/75 leading-relaxed font-body">
            {city.overview}
          </p>

          {/* Micro Logistics & Highlights Grid */}
          <div className="pt-3 border-t border-sand/60 space-y-2">
            <div className="flex items-start gap-2 text-xs text-charcoal/80">
              <Compass size={14} className="text-gold shrink-0 mt-0.5" />
              <span>
                <strong className="font-semibold text-charcoal">Venues: </strong>
                {city.venueStyles.join(", ")}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-charcoal/80">
              <Calendar size={14} className="text-gold shrink-0" />
              <span>
                <strong className="font-semibold text-charcoal">Ideal Season: </strong>
                {city.idealSeason}
              </span>
            </div>

            <div className="flex items-start gap-2 text-xs text-charcoal/80">
              <Flame size={14} className="text-vermilion shrink-0 mt-0.5" />
              <span className="truncate">
                <strong className="font-semibold text-charcoal">Traditions: </strong>
                {city.traditions.slice(0, 4).join(" • ")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-5 sm:p-6 pt-0 flex flex-col sm:flex-row items-center gap-2.5">
        <Link
          href={`/destinations/${city.slug}`}
          className="w-full sm:flex-1 py-2.5 px-4 rounded-xl bg-ivory hover:bg-gold/20 text-charcoal border border-sand hover:border-gold/50 text-xs font-semibold text-center transition-all flex items-center justify-center gap-1.5 group/btn"
        >
          <span>Explore {city.name} Guide</span>
          <ArrowRight size={13} className="text-vermilion group-hover/btn:translate-x-1 transition-transform" />
        </Link>

        <button
          type="button"
          onClick={() => onOpenEnquiry(city)}
          className="w-full sm:w-auto py-2.5 px-3.5 rounded-xl bg-warm-white hover:bg-[#1FA463]/10 text-charcoal hover:text-[#198750] border border-sand hover:border-[#1FA463]/40 text-xs font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          title={`Initiate enquiry for wedding ceremonies in ${city.name}`}
        >
          <WhatsAppIcon size={13} color="#1FA463" />
          <span>Quick Enquiry</span>
        </button>
      </div>
    </article>
  );
}

