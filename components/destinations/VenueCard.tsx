import Link from "next/link";
import Image from "next/image";
import type { Venue } from "@/content/schemas";
import { getVenueScore } from "@/lib/content";

interface VenueCardProps {
  venue: Venue;
  variant?: "standard" | "featured";
}

export function VenueCard({ venue, variant = "standard" }: VenueCardProps) {
  const scoreData = getVenueScore(venue.slug);
  const isTierA = scoreData?.tier === "A";
  const rules = venue.ceremonyRules;
  const photo = venue.photos?.[0];

  if (variant === "featured") {
    return (
      <Link
        href={isTierA ? `/destinations/${venue.citySlug}/${venue.slug}` : `#venues-table`}
        className="group block rounded-2xl bg-[#FAF7F2] border border-[#E7DFD5] overflow-hidden hover:border-gold/60 hover:shadow-md transition-all duration-300"
      >
        <div className="relative aspect-[16/10] w-full bg-sand/30 overflow-hidden">
          {photo ? (
            <Image
              src={photo.src}
              alt={photo.alt || venue.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-sand/20">
              <span className="font-heading font-medium text-lg text-gold">{venue.name}</span>
            </div>
          )}
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <h3 className="font-heading font-medium text-base sm:text-lg text-charcoal group-hover:text-gold transition-colors truncate">
              {venue.name}
            </h3>
          </div>
          <p className="text-xs text-charcoal/65 capitalize mb-2">
            {venue.venueType} &bull; {venue.citySlug ? venue.citySlug.charAt(0).toUpperCase() + venue.citySlug.slice(1) : venue.area}
          </p>

          <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed line-clamp-2 mb-3">
            {venue.overview}
          </p>

          <div className="pt-2 border-t border-sand/40 flex items-center justify-end">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-sand/80 flex items-center justify-center text-charcoal/60 group-hover:border-gold group-hover:bg-gold group-hover:text-white transition-all shrink-0">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  const havanAllowed = rules?.havanAllowed;
  const havanBadge =
    havanAllowed === true
      ? { text: "Havan Permitted", class: "bg-green-50 text-green-800 border-green-200" }
      : havanAllowed === false
      ? { text: "No Havan", class: "bg-red-50 text-red-800 border-red-200" }
      : { text: "Confirm Havan", class: "bg-sand/40 text-charcoal/70 border-sand" };

  return (
    <div className="bg-warm-white border border-sand/70 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col h-full">
      {photo && (
        <div className="relative h-48 w-full bg-sand/30 overflow-hidden">
          <Image
            src={photo.src}
            alt={photo.alt || venue.name}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-3 right-3">
            <span className={`px-2.5 py-1 rounded text-xs font-medium border ${havanBadge.class}`}>
              {havanBadge.text}
            </span>
          </div>
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-2 mb-2">
            <span className="text-xs uppercase tracking-wider text-charcoal/60 font-medium">
              {venue.venueType} &bull; {venue.area}
            </span>
            <span className="text-xs text-charcoal/70">
              {venue.capacity.min}–{venue.capacity.max} guests
            </span>
          </div>

          <h3 className="font-heading font-semibold text-2xl text-charcoal mb-3">
            {venue.name}
          </h3>

          <p className="text-sm text-charcoal/80 leading-relaxed line-clamp-3 mb-4">
            {venue.overview}
          </p>
        </div>

        <div className="pt-4 border-t border-sand/50 flex items-center justify-between">
          <span className="text-xs text-charcoal/50">
            {rules?.indoorOutdoor ? rules.indoorOutdoor.toUpperCase() : "VERIFY SETTING"}
          </span>

          {isTierA ? (
            <Link
              href={`/destinations/${venue.citySlug}/${venue.slug}`}
              className="text-sm font-semibold text-gold hover:text-charcoal transition-colors inline-flex items-center gap-1"
            >
              Explore Venue &rarr;
            </Link>
          ) : (
            <span className="text-xs text-charcoal/60 italic">Details in comparison table</span>
          )}
        </div>
      </div>
    </div>
  );
}
