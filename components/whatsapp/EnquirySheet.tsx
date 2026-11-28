"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { buildWhatsAppLink, trackWhatsAppClick } from "@/lib/whatsapp";

// ── Ceremony Types ───────────────────────────────────────
export const ALL_CEREMONIES = [
  { id: "wedding", label: "Wedding (Vivah)" },
  { id: "haldi", label: "Haldi Ceremony" },
  { id: "mehendi", label: "Mehendi Pooja" },
  { id: "engagement", label: "Engagement (Sagai)" },
  { id: "muhurat", label: "Muhurat & Kundali" },
  { id: "grihapravesh", label: "Griha Pravesh" },
  { id: "ganesh-pujan", label: "Ganesh Pujan" },
  { id: "graha-shanti", label: "Graha Shanti" },
  { id: "satyanarayan", label: "Satyanarayan Pooja" },
  { id: "other", label: "Other Ritual" },
];

export const POPULAR_CITIES = ["Pune", "Mumbai", "Goa", "Delhi NCR", "Udaipur", "Bengaluru"];

// ── Inline SVG icons for form fields ──────────────────────
const IconCeremony = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-gold shrink-0" aria-hidden="true">
    <path d="M12 2C12 2 8 7 8 12c0 2.2 1.8 4 4 4s4-1.8 4-4c0-5-4-10-4-10Z"/>
    <path d="M7 21h10M12 16v5"/>
  </svg>
);
const IconCalendar = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-gold shrink-0" aria-hidden="true">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
  </svg>
);
const IconLocation = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-gold shrink-0" aria-hidden="true">
    <path d="M12 2C8.7 2 6 4.7 6 8c0 4.5 6 12 6 12s6-7.5 6-12c0-3.3-2.7-6-6-6Zm0 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"/>
  </svg>
);
const IconUser = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-gold shrink-0" aria-hidden="true">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);

export default function EnquirySheet() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCeremonies, setSelectedCeremonies] = useState<string[]>(["wedding"]);
  const [approxDate, setApproxDate] = useState("");
  const [cityVenue, setCityVenue] = useState("");
  const [name, setName] = useState("");

  const firstFocusRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpen = (e?: Event) => {
      const customEvent = e as CustomEvent<{ ceremony?: string; city?: string; date?: string }>;
      if (customEvent?.detail) {
        if (customEvent.detail.ceremony) {
          setSelectedCeremonies([customEvent.detail.ceremony]);
        }
        if (customEvent.detail.city) {
          setCityVenue(customEvent.detail.city);
        }
        if (customEvent.detail.date) {
          setApproxDate(customEvent.detail.date);
        }
      }
      setIsOpen(true);
    };
    window.addEventListener("open-enquiry", handleOpen as EventListener);
    return () => window.removeEventListener("open-enquiry", handleOpen as EventListener);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => firstFocusRef.current?.focus(), 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setIsOpen(false); return; }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey ? document.activeElement === first : document.activeElement === last) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const toggleCeremony = (label: string) => {
    setSelectedCeremonies((prev) =>
      prev.includes(label)
        ? prev.length > 1
          ? prev.filter((c) => c !== label)
          : prev
        : [...prev, label]
    );
  };

  const todayStr = new Date().toISOString().split("T")[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ceremonyType = selectedCeremonies.join(", ");
    const link = buildWhatsAppLink({
      name,
      ceremonyType,
      approxDate,
      cityVenue,
    });
    trackWhatsAppClick(window.location.pathname, "enquiry_sheet_submit");
    window.open(link, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  const inputClass =
    "w-full pl-9 pr-3 py-2.5 border border-[#E2D5BE] rounded-xl bg-white text-charcoal placeholder-charcoal/40 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold text-sm transition-all";

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-charcoal/65 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Sheet */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-sheet-title"
        className="relative bg-[#FFFDF8] w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-[#D4A96A]/30"
      >
        {/* Background Texture */}
        <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
          <Image
            src="/images/hero/pop_up_bg.avif"
            alt="Ceremony popup background"
            fill
            className="object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF8]/95 via-[#FFFDF8]/90 to-[#FFFDF8]" />
        </div>

        {/* Drag handle (mobile) */}
        <div className="relative z-10 flex justify-center pt-3 pb-0 sm:hidden" aria-hidden="true">
          <div className="w-12 h-1 rounded-full bg-[#E2D5BE]" />
        </div>

        {/* Header */}
        <div className="relative z-10 px-6 pt-5 pb-4 border-b border-[#E2D5BE]/60">
          <div className="flex justify-between items-start">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark mb-1">
                <span>Vedic Mandap Concierge</span>
              </div>
              <h2
                id="enquiry-sheet-title"
                className="font-heading font-normal text-2xl text-charcoal leading-tight"
              >
                Plan Your Ceremony
              </h2>
              <p className="text-xs text-charcoal/65 mt-0.5">
                Select your ceremonies and dates to speak with our senior Acharyas.
              </p>
            </div>
            <button
              ref={firstFocusRef}
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full text-charcoal/40 hover:bg-[#EFE9DF] hover:text-charcoal transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              aria-label="Close"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Form body */}
        <div className="relative z-10 p-6 overflow-y-auto space-y-5">
          <form id="enquiry-form" onSubmit={handleSubmit} className="space-y-4">

            {/* 1. Ceremony Selection Pills (Interactive GUI) */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-charcoal/80 mb-2">
                <IconCeremony />
                <span>Select Ceremony (Select one or multiple)</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {ALL_CEREMONIES.map((c) => {
                  const isSelected = selectedCeremonies.includes(c.label);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleCeremony(c.label)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border cursor-pointer flex items-center gap-1.5 ${
                        isSelected
                          ? "bg-vermilion text-white border-vermilion shadow-xs scale-[1.02]"
                          : "bg-white text-charcoal/75 border-[#E2D5BE] hover:border-gold hover:text-charcoal hover:bg-gold/5"
                      }`}
                    >
                      {isSelected && (
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                      <span>{c.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Calendar Date Picker */}
            <div>
              <label htmlFor="approxDate" className="flex items-center gap-1.5 text-xs font-semibold text-charcoal/80 mb-1.5">
                <IconCalendar />
                <span>Approximate Date (Select from calendar)</span>
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <IconCalendar />
                </div>
                <input
                  type="date"
                  id="approxDate"
                  min={todayStr}
                  className={`${inputClass} cursor-pointer`}
                  value={approxDate}
                  onChange={(e) => setApproxDate(e.target.value)}
                />
              </div>
              <p className="text-[11px] text-charcoal/50 mt-1">
                You can pick your preferred date or auspicious muhurat window.
              </p>
            </div>

            {/* 3. City or Venue */}
            <div>
              <label htmlFor="cityVenue" className="flex items-center gap-1.5 text-xs font-semibold text-charcoal/80 mb-1.5">
                <IconLocation />
                <span>City or Venue</span>
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <IconLocation />
                </div>
                <input
                  type="text"
                  id="cityVenue"
                  placeholder="e.g. Pune, Mumbai, Goa, or venue name"
                  className={inputClass}
                  value={cityVenue}
                  onChange={(e) => setCityVenue(e.target.value)}
                />
              </div>
              {/* Quick city suggestions */}
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span className="text-[10px] uppercase tracking-wider text-charcoal/50 font-semibold mr-1">Popular:</span>
                {POPULAR_CITIES.map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setCityVenue(city)}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-[#F4EFE6] hover:bg-gold/20 text-charcoal/80 hover:text-charcoal transition-colors border border-[#E2D5BE]/60 cursor-pointer"
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Contact Name (Optional) */}
            <div>
              <label htmlFor="name" className="flex items-center gap-1.5 text-xs font-semibold text-charcoal/80 mb-1.5">
                <IconUser />
                <span>Your Name <span className="text-charcoal/40 font-normal">(Optional)</span></span>
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <IconUser />
                </div>
                <input
                  type="text"
                  id="name"
                  placeholder="e.g. Rahul Sharma"
                  className={inputClass}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

          </form>
        </div>

        {/* Footer Action — Single Clean Send Button */}
        <div className="px-6 py-4 bg-[#FAF6EE] border-t border-[#E2D5BE]/60 flex flex-col gap-2">
          <button
            form="enquiry-form"
            type="submit"
            id="enquiry-submit-btn"
            className="w-full flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 rounded-full text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.51 3.58 1.38 5.07L2 22l4.93-1.36A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2Z"/>
            </svg>
            <span className="font-heading tracking-wide">Submit Enquiry on WhatsApp</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-charcoal/50 text-center mt-0.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <span>Direct consultation with initiated Vedic scholars. No spam.</span>
          </p>
        </div>
      </div>
    </div>
  );
}
