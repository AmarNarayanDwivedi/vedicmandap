import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import type { Ceremony } from "@/content/schemas/ceremony";

interface CeremonyCardProps {
  ceremony: Ceremony;
}

export function CeremonyCard({ ceremony }: CeremonyCardProps) {
  const firstImage = ceremony.gallery?.[0];
  const formattedDate = ceremony.date
    ? new Date(ceremony.date).toLocaleDateString("en-IN", { year: "numeric", month: "short" })
    : null;

  return (
    <Link
      href={`/ceremonies/${ceremony.slug}`}
      className="group flex flex-col justify-between bg-warm-white border border-sand/70 rounded-2xl overflow-hidden hover:border-gold/50 hover:shadow-md transition-all duration-200"
      aria-label={`Case study: ${ceremony.title}`}
    >
      <div>
        {/* Image Slot */}
        <div className="aspect-[16/10] relative bg-sand/30 overflow-hidden flex items-center justify-center" data-replace="true" data-slot={`ceremony-${ceremony.slug}`}>
          {firstImage?.src ? (
            <Image
              src={firstImage.src}
              alt={firstImage.alt || ceremony.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="text-center p-4">
              <span className="text-xs font-medium text-gold/70">Ceremony Documentation Photo</span>
            </div>
          )}

          {/* Floating tradition badge */}
          {ceremony.tradition && (
            <div className="absolute top-3 left-3 bg-warm-white/90 backdrop-blur-sm border border-gold/30 px-3 py-1 rounded-full text-xs font-medium text-charcoal">
              {ceremony.tradition}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center gap-3 text-xs text-charcoal/60 mb-2.5">
            {ceremony.city && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                {ceremony.city}
              </span>
            )}
            {formattedDate && (
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-gold" />
                {formattedDate}
              </span>
            )}
          </div>

          <h3 className="font-heading font-medium text-2xl text-charcoal group-hover:text-gold transition-colors leading-snug mb-3">
            {ceremony.title}
          </h3>

          {ceremony.outcome && (
            <p className="text-sm text-charcoal/70 line-clamp-2 leading-relaxed font-body">
              {ceremony.outcome}
            </p>
          )}
        </div>
      </div>

      <div className="p-6 pt-0">
        <div className="flex items-center justify-between pt-4 border-t border-sand/50 text-sm font-medium text-charcoal group-hover:text-gold transition-colors">
          <span>Read Ceremony Story</span>
          <div className="w-8 h-8 rounded-full bg-sand/40 group-hover:bg-vermilion group-hover:text-white flex items-center justify-center transition-colors">
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>
    </Link>
  );
}
