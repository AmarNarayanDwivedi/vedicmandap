"use client";

import Image from "next/image";
import Link from "next/link";
import { DestinationItem } from "./DestinationData";
import { Check, MapPin, Car, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";

interface PanIndiaCityCardProps {
  city: DestinationItem;
  isCompared: boolean;
  onToggleCompare: (city: DestinationItem) => void;
  onOpenEnquiry: (city: DestinationItem) => void;
}

export function PanIndiaCityCard({
  city,
  isCompared,
  onToggleCompare,
  onOpenEnquiry,
}: PanIndiaCityCardProps) {
  const isPuneCity = city.region === "Pune City";

  return (
    <article
      className="group relative rounded-2xl bg-warm-white border border-sand/80 overflow-hidden transition-all duration-200 hover:border-gold/50 hover:shadow-md flex flex-col justify-between"
      style={{ boxShadow: "0 4px 14px rgba(31,29,26,0.03)" }}
    >
      <div>
        {/* Cover Thumbnail with direct page link */}
        <Link
          href={`/destinations/${city.slug}`}
          className="block relative aspect-[16/10] overflow-hidden bg-sand/30 cursor-pointer"
        >
          <Image
            src={`/images/destinations/${city.poster}`}
            alt={`Vedic wedding ceremony mandap in ${city.name}, ${city.state}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />

          {/* Category Badge */}
          <div className="absolute top-2.5 left-2.5 z-10">
            <span className="px-2 py-0.5 rounded-full bg-warm-white/95 text-[10px] font-semibold text-charcoal/80 border border-sand/70 shadow-2xs">
              {city.category}
            </span>
          </div>

          {/* Bottom Location Name & Distance Overlay */}
          <div className="absolute bottom-2.5 left-3 right-3 z-10 text-white">
            <span className="text-[10px] uppercase tracking-wider text-gold-light font-semibold block leading-tight">
              {city.distanceFromPune || (isPuneCity ? "Pune Locality" : city.state)}
            </span>
            <h3 className="font-heading text-lg sm:text-xl text-warm-white font-normal leading-snug group-hover:text-gold-light transition-colors">
              {city.name}
            </h3>
          </div>
        </Link>

        {/* Compare Checkbox Button */}
        <div className="absolute top-2.5 right-2.5 z-20">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleCompare(city);
            }}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border backdrop-blur-xs transition-all cursor-pointer ${isCompared
                ? "bg-gold text-white border-gold"
                : "bg-warm-white/90 text-charcoal/80 border-sand/70 hover:bg-white hover:text-charcoal"
              }`}
            aria-label={`${isCompared ? "Remove" : "Add"} ${city.name} to comparison`}
          >
            {isCompared ? <Check size={10} strokeWidth={3} /> : "+"}
            <span>{isCompared ? "Added" : "Compare"}</span>
          </button>
        </div>

        {/* Card Copy */}
        <div className="p-3.5 sm:p-4 space-y-2.5">
          <Link href={`/destinations/${city.slug}`} className="block group-hover:text-gold-dark transition-colors">
            <p className="text-xs text-charcoal/80 font-medium line-clamp-2 leading-relaxed">
              {city.tagline}
            </p>
          </Link>

          <div className="flex items-center gap-1.5 text-[11px] text-charcoal/65">
            {isPuneCity ? (
              <>
                <MapPin size={11} className="text-gold shrink-0" />
                <span className="truncate">Same-Day Gurukul Acharya Dispatch</span>
              </>
            ) : (
              <>
                <Car size={11} className="text-gold shrink-0" />
                <span className="truncate">Express Travel from Pune HQ</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons: View Guide + WhatsApp Plan */}
      <div className="p-3.5 sm:p-4 pt-0 grid grid-cols-2 gap-2">
        <Link
          href={`/destinations/${city.slug}`}
          className="py-2 px-2 rounded-xl bg-ivory hover:bg-gold/15 text-charcoal hover:text-gold-dark border border-sand hover:border-gold/40 text-[11px] font-semibold transition-all flex items-center justify-center gap-1 text-center"
        >
          <span>View Guide</span>
          <ArrowRight size={11} />
        </Link>
        <button
          type="button"
          onClick={() => onOpenEnquiry(city)}
          className="py-2 px-2 rounded-xl bg-ivory hover:bg-[#1FA463]/10 text-charcoal hover:text-[#198750] border border-sand hover:border-[#1FA463]/40 text-[11px] font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer"
        >
          <WhatsAppIcon size={12} color="#1FA463" />
          <span>Enquire</span>
        </button>
      </div>
    </article>
  );
}
