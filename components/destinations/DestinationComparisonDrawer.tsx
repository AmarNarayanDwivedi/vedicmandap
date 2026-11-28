"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { DestinationItem } from "./DestinationData";
import { X, ArrowRight, Check, Compass, Calendar, Plane, Flame, BookOpen } from "lucide-react";
import { LocationPinIcon, WhatsAppIcon } from "@/components/ui/icons";

interface DestinationComparisonDrawerProps {
  selectedDestinations: DestinationItem[];
  onRemove: (slug: string) => void;
  onClearAll: () => void;
  onOpenEnquiry: (dest: DestinationItem) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function DestinationComparisonDrawer({
  selectedDestinations,
  onRemove,
  onClearAll,
  onOpenEnquiry,
  isOpen,
  onClose,
}: DestinationComparisonDrawerProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || selectedDestinations.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-charcoal/60 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="comparison-dialog-title"
    >
      <div
        className="relative w-full max-w-5xl bg-warm-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-gold/40 max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="p-4 sm:p-6 border-b border-sand bg-ivory flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Compass size={18} className="text-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-darker">
                Destination Intelligence
              </span>
            </div>
            <h2 id="comparison-dialog-title" className="font-heading text-xl sm:text-2xl text-charcoal font-normal">
              Compare Pune Locations &amp; Destinations
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs text-charcoal/60 hover:text-vermilion underline transition-colors cursor-pointer"
            >
              Clear All ({selectedDestinations.length})
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-sand/40 hover:bg-sand flex items-center justify-center text-charcoal transition-colors cursor-pointer"
              aria-label="Close comparison"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Scrollable comparison matrix */}
        <div className="overflow-x-auto overflow-y-auto p-4 sm:p-6 flex-grow">
          <div className="min-w-[600px]">
            {/* Cards row */}
            <div
              className="grid gap-4 mb-6"
              style={{
                gridTemplateColumns: `repeat(${selectedDestinations.length}, minmax(0, 1fr))`,
              }}
            >
              {selectedDestinations.map((city) => (
                <div
                  key={city.slug}
                  className="relative p-3 rounded-2xl bg-white border border-gold/30 shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => onRemove(city.slug)}
                    className="absolute top-2 right-2 z-10 w-6 h-6 rounded-full bg-charcoal/60 hover:bg-charcoal text-white flex items-center justify-center text-xs transition-colors cursor-pointer"
                    aria-label={`Remove ${city.name} from comparison`}
                  >
                    ✕
                  </button>
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-2.5">
                    <Image
                      src={`/images/destinations/${city.poster}`}
                      alt={city.name}
                      fill
                      className="object-cover"
                      sizes="300px"
                    />
                  </div>
                  <h3 className="font-heading text-lg text-charcoal font-medium">
                    {city.name}
                  </h3>
                  <span className="text-xs text-charcoal/60 block mb-2">
                    {city.state} • {city.category}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {city.hasPage ? (
                      <Link
                        href={`/destinations/${city.slug}`}
                        className="py-1.5 px-3 rounded-lg bg-sand/30 hover:bg-gold/20 text-charcoal text-xs font-medium text-center border border-sand transition-colors flex items-center justify-center gap-1"
                      >
                        <span>View Guide</span>
                        <ArrowRight size={12} className="text-vermilion" />
                      </Link>
                    ) : (
                      <span className="py-1 px-2 rounded text-[11px] text-charcoal/60 bg-sand/20 text-center">
                        Traveling Acharya Hub
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(city)}
                      className="py-1.5 px-3 rounded-lg bg-[#1FA463] hover:bg-[#198750] text-white text-xs font-medium text-center transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <WhatsAppIcon size={12} color="#FFFDF8" />
                      <span>Enquire for {city.name}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Comparison Rows */}
            <div className="space-y-4 text-xs sm:text-sm">
              {/* Row 1: Wedding Atmosphere */}
              <div className="p-3.5 rounded-xl bg-ivory/60 border border-sand/60">
                <div className="flex items-center gap-1.5 font-semibold text-charcoal mb-2">
                  <Compass size={14} className="text-gold" />
                  <span>Wedding Atmosphere &amp; Vibe</span>
                </div>
                <div
                  className="grid gap-4"
                  style={{
                    gridTemplateColumns: `repeat(${selectedDestinations.length}, minmax(0, 1fr))`,
                  }}
                >
                  {selectedDestinations.map((c) => (
                    <div key={c.slug} className="text-charcoal/80 leading-relaxed">
                      {c.tagline}
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 2: Ideal Season */}
              <div className="p-3.5 rounded-xl bg-white border border-sand/60">
                <div className="flex items-center gap-1.5 font-semibold text-charcoal mb-2">
                  <Calendar size={14} className="text-gold" />
                  <span>Ideal Season &amp; Weather</span>
                </div>
                <div
                  className="grid gap-4"
                  style={{
                    gridTemplateColumns: `repeat(${selectedDestinations.length}, minmax(0, 1fr))`,
                  }}
                >
                  {selectedDestinations.map((c) => (
                    <div key={c.slug} className="text-charcoal/80 font-medium">
                      {c.idealSeason}
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 3: Outdoor Havan / Sacred Fire Permissions */}
              <div className="p-3.5 rounded-xl bg-ivory/60 border border-sand/60">
                <div className="flex items-center gap-1.5 font-semibold text-charcoal mb-2">
                  <Flame size={14} className="text-vermilion" />
                  <span>Sacred Agni &amp; Havan Guidelines</span>
                </div>
                <div
                  className="grid gap-4"
                  style={{
                    gridTemplateColumns: `repeat(${selectedDestinations.length}, minmax(0, 1fr))`,
                  }}
                >
                  {selectedDestinations.map((c) => (
                    <div key={c.slug} className="text-charcoal/80 leading-relaxed text-xs">
                      {c.havanPermissions}
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 4: Travel & Connectivity */}
              <div className="p-3.5 rounded-xl bg-white border border-sand/60">
                <div className="flex items-center gap-1.5 font-semibold text-charcoal mb-2">
                  <Plane size={14} className="text-gold" />
                  <span>Travel Connectivity &amp; Transit</span>
                </div>
                <div
                  className="grid gap-4"
                  style={{
                    gridTemplateColumns: `repeat(${selectedDestinations.length}, minmax(0, 1fr))`,
                  }}
                >
                  {selectedDestinations.map((c) => (
                    <div key={c.slug} className="text-charcoal/80 leading-relaxed text-xs">
                      {c.travelLogistics}
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 5: Common Traditions Accommodated */}
              <div className="p-3.5 rounded-xl bg-ivory/60 border border-sand/60">
                <div className="flex items-center gap-1.5 font-semibold text-charcoal mb-2">
                  <BookOpen size={14} className="text-gold" />
                  <span>Traditions Regularly Accommodated</span>
                </div>
                <div
                  className="grid gap-4"
                  style={{
                    gridTemplateColumns: `repeat(${selectedDestinations.length}, minmax(0, 1fr))`,
                  }}
                >
                  {selectedDestinations.map((c) => (
                    <div key={c.slug} className="flex flex-wrap gap-1">
                      {c.traditions.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded text-[11px] bg-sand/30 border border-sand/60 text-charcoal/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-sand bg-ivory flex items-center justify-between shrink-0">
          <p className="text-xs text-charcoal/60">
            Comparing verified logistical and Shastric criteria for informed family planning.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-charcoal text-white text-xs font-semibold hover:bg-charcoal/90 transition-colors cursor-pointer"
          >
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
}

