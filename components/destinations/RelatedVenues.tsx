import type { Venue } from "@/content/schemas";
import { VenueCard } from "./VenueCard";

interface RelatedVenuesProps {
  venues: Venue[];
  citySlug: string;
}

export function RelatedVenues({ venues }: RelatedVenuesProps) {
  if (!venues || venues.length === 0) return null;

  return (
    <section className="my-16 pt-12 border-t border-sand">
      <div className="mb-8">
        <h2 className="font-heading font-semibold text-3xl text-charcoal mb-2">
          Related Venues in the Area
        </h2>
        <p className="text-charcoal/70 text-sm max-w-2xl">
          Explore comparable ceremony properties in the region vetted for Vedic rites and guest hospitality.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {venues.map((venue) => (
          <VenueCard key={venue.slug} venue={venue} />
        ))}
      </div>
    </section>
  );
}
