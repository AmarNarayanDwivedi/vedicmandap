"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { DestinationItem } from "./DestinationData";
import { buildWhatsAppLink, trackWhatsAppClick } from "@/lib/whatsapp";
import { WhatsAppIcon, LocationPinIcon, ShieldCheckIcon } from "@/components/ui/icons";
import { X, Calendar, Phone, Sparkles } from "lucide-react";

interface DestinationConciergeModalProps {
  destination: DestinationItem | null;
  onClose: () => void;
}

const CEREMONY_OPTIONS = [
  "Wedding Ceremony (Vivah Sanskar)",
  "Engagement Ceremony (Sagai / Tilak)",
  "Pre-Wedding Poojas (Ganesh, Haldi, Gauri)",
  "Muhurat & Kundali Consultation",
  "Complete Destination Turnkey Coordination",
];

export function DestinationConciergeModal({
  destination,
  onClose,
}: DestinationConciergeModalProps) {
  const [selectedCeremony, setSelectedCeremony] = useState(CEREMONY_OPTIONS[0]);
  const [approxDate, setApproxDate] = useState("");
  const [guestCount, setGuestCount] = useState("100-250 guests");
  const [userName, setUserName] = useState("");

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (destination) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [destination, onClose]);

  if (!destination) return null;

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const customText = `Namaste Vedic Mandap! We are planning a ${selectedCeremony} in ${destination.name}, ${destination.state}. Approximate date: ${approxDate || "Tentative / To be finalized"}, Guest count: ${guestCount}. Please share Acharya availability and Muhurat guidance.`;
    const link = buildWhatsAppLink({
      name: userName,
      cityVenue: `${destination.name}, ${destination.state}`,
      ceremonyType: selectedCeremony,
      approxDate,
      pageContext: `Destination Enquiry - ${destination.name}`,
      customText,
    });
    trackWhatsAppClick(`/destinations/${destination.slug}`, `modal_enquiry_${destination.slug}`);
    if (typeof window !== "undefined") {
      window.open(link, "_blank", "noopener,noreferrer");
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal/60 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-destination-title"
    >
      <div
        className="relative w-full max-w-2xl bg-warm-white rounded-3xl shadow-2xl border border-gold/40 overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Cover Backdrop */}
        <div className="relative h-44 sm:h-52 w-full overflow-hidden shrink-0">
          <Image
            src={`/images/destinations/${destination.poster}`}
            alt={`${destination.name} ceremony destination`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 672px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-black/20" />

          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-charcoal/60 hover:bg-charcoal text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>

          {/* Destination info over cover */}
          <div className="absolute bottom-4 left-5 right-5 z-10 text-white">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-vermilion/90 text-white text-[11px] font-medium tracking-wide uppercase mb-1">
              <LocationPinIcon size={12} color="#FFFDF8" />
              <span>{destination.state} • {destination.region} India</span>
            </div>
            <h2 id="modal-destination-title" className="font-heading text-2xl sm:text-3xl text-warm-white font-normal leading-tight">
              Plan Your Ceremony in {destination.name}
            </h2>
            <p className="text-white/80 text-xs sm:text-sm font-body truncate mt-0.5">
              {destination.tagline}
            </p>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-5 flex-grow">
          {/* Reassurance banner */}
          <div className="p-3.5 rounded-xl bg-ivory border border-sand flex items-start gap-3 text-xs sm:text-sm text-charcoal/80">
            <ShieldCheckIcon size={20} color="#B08D4F" className="shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-charcoal mb-0.5">Direct Gurukul Acharya Coordination</p>
              <p className="text-charcoal/70 text-xs leading-relaxed">
                Our initiated scholars travel nationwide with complete consecrated samagri kits, pure Vedic ghee, and bilingual Sanskrit-Hindi/English recitation.
              </p>
            </div>
          </div>

          <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                Select Ceremony Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CEREMONY_OPTIONS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedCeremony(c)}
                    className={`text-left p-2.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      selectedCeremony === c
                        ? "bg-gold/15 border-gold text-charcoal font-semibold shadow-2xs"
                        : "bg-white border-sand/80 text-charcoal/70 hover:border-gold/50"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Aditi Sharma"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-sand text-xs sm:text-sm text-charcoal focus:outline-none focus:ring-1 focus:ring-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                  Approximate Date / Month
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. December 2026 or Winter"
                    value={approxDate}
                    onChange={(e) => setApproxDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-sand text-xs sm:text-sm text-charcoal focus:outline-none focus:ring-1 focus:ring-gold"
                  />
                  <Calendar size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-charcoal/40 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                  Expected Guests
                </label>
                <select
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-sand text-xs sm:text-sm text-charcoal focus:outline-none focus:ring-1 focus:ring-gold"
                >
                  <option value="Intimate (Under 50 guests)">Intimate (Under 50 guests)</option>
                  <option value="50-150 guests">50-150 guests</option>
                  <option value="150-350 guests">150-350 guests</option>
                  <option value="Grand (350+ guests)">Grand (350+ guests)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                  Destination Highlights
                </label>
                <div className="px-3.5 py-2 rounded-xl bg-shade-sand/40 border border-sand/70 text-xs text-charcoal/75 leading-tight">
                  <span className="font-semibold block text-charcoal mb-0.5">Ideal Weather:</span>
                  {destination.idealSeason}
                </div>
              </div>
            </div>

            {/* Travel logistics note */}
            <p className="text-[11px] text-charcoal/60 italic leading-relaxed">
              📍 Transit notice: {destination.travelLogistics}
            </p>

            {/* Submit Action */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="submit"
                className="w-full sm:flex-1 py-3 px-5 rounded-full bg-[#1FA463] hover:bg-[#198750] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <WhatsAppIcon size={18} color="#FFFDF8" />
                <span>Initiate Concierge Chat on WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-3 rounded-full border border-sand text-xs font-medium text-charcoal/70 hover:bg-sand/30 transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

