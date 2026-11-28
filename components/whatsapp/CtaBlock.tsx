"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import siteConfig from "@/content/site.json";
import { buildWhatsAppLink, trackWhatsAppClick } from "@/lib/whatsapp";
import { WhatsAppIcon, ArrowRightIcon } from "@/components/ui/icons";
import { ALL_CEREMONIES, POPULAR_CITIES } from "@/components/whatsapp/EnquirySheet";
import { Phone, Mail, MapPin, Clock, ShieldCheck, MessageCircle } from "lucide-react";

export interface CtaBlockProps {
  eyebrow?: string;
  heading?: string;
  headingAccent?: string;
  subheading?: string;
  context?: string;
}

export default function CtaBlock({
  eyebrow = "DIRECT ACHARYA CONCIERGE",
  heading = "Enquiry & Contact",
  headingAccent = "Us",
  subheading = "Speak directly with initiated Gurukul scholars to reserve dates, verify muhurats, and receive an authentic shastric plan.",
  context = "Generic",
}: CtaBlockProps) {
  const [selectedCeremonies, setSelectedCeremonies] = useState<string[]>(["Wedding (Vivah)"]);
  const [approxDate, setApproxDate] = useState("");
  const [cityVenue, setCityVenue] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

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
      phone,
      ceremonyType,
      approxDate,
      cityVenue,
      pageContext: context,
    });
    trackWhatsAppClick(typeof window !== "undefined" ? window.location.pathname : "/", "inline_cta_enquiry_submit");
    if (typeof window !== "undefined") {
      window.open(link, "_blank", "noopener,noreferrer");
    }
  };

  const directWaLink = buildWhatsAppLink({ pageContext: "Direct Contact Concierge" });

  return (
    <div className="w-full bg-transparent border-t border-gold/25" id="enquiry-contact">
      {/* Content & Interactive GUI Container */}
      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10">
          {eyebrow && (
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark mb-2.5">
              {eyebrow}
            </p>
          )}

          <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[42px] text-charcoal leading-[1.2] mb-3 text-balance">
            {heading}{" "}
            {headingAccent && (
              <span className="italic text-vermilion font-normal">{headingAccent}</span>
            )}
          </h2>

          {subheading && (
            <p className="text-charcoal/75 text-sm sm:text-base leading-relaxed font-body">
              {subheading}
            </p>
          )}
        </div>

        {/* ── Interactive Enquiry Form Card ─────────────────── */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-gold/30 p-6 sm:p-8 lg:p-9 text-charcoal relative overflow-hidden">
          {/* Subtle decorative glow */}
          <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-gold/15 to-transparent pointer-events-none" />

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 1. Ceremony Selection (Interactive Chips GUI) */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2.5">
                <label className="text-xs sm:text-sm font-semibold text-charcoal flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold">
                    <path d="M12 2C12 2 8 7 8 12c0 2.2 1.8 4 4 4s4-1.8 4-4c0-5-4-10-4-10Z" />
                    <path d="M7 21h10M12 16v5" />
                  </svg>
                  <span>Select Ceremonies</span>
                </label>
                <span className="text-[11px] text-ink-muted">
                  Select one or multiple ceremonies you wish to conduct
                </span>
              </div>

              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {ALL_CEREMONIES.map((c) => {
                  const isSelected = selectedCeremonies.includes(c.label);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleCeremony(c.label)}
                      className={`px-3.5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border cursor-pointer flex items-center gap-1.5 ${isSelected
                        ? "bg-vermilion text-white border-vermilion shadow-xs scale-[1.02]"
                        : "bg-[#FAF6EE] text-charcoal/80 border-[#E2D5BE] hover:border-gold hover:bg-gold/10 hover:text-charcoal"
                        }`}
                    >
                      {isSelected && (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                      <span>{c.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Grid Row: Approximate Date + City + Name + Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 pt-2">
              {/* Date Picker */}
              <div>
                <label htmlFor="cta-approxDate" className="block text-xs sm:text-sm font-semibold text-charcoal mb-1.5 flex items-center gap-1.5">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold">
                    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" />
                  </svg>
                  <span>Approximate Date</span>
                </label>
                <input
                  type="date"
                  id="cta-approxDate"
                  min={todayStr}
                  className="w-full px-3.5 py-2.5 sm:py-3 border border-[#E2D5BE] rounded-xl bg-white text-charcoal focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold text-sm transition-all cursor-pointer shadow-2xs"
                  value={approxDate}
                  onChange={(e) => setApproxDate(e.target.value)}
                />
                <p className="text-[10px] text-charcoal/50 mt-1">
                  Select date from calendar
                </p>
              </div>

              {/* City or Venue */}
              <div>
                <label htmlFor="cta-cityVenue" className="block text-xs sm:text-sm font-semibold text-charcoal mb-1.5 flex items-center gap-1.5">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold">
                    <path d="M12 2C8.7 2 6 4.7 6 8c0 4.5 6 12 6 12s6-7.5 6-12c0-3.3-2.7-6-6-6Zm0 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" />
                  </svg>
                  <span>City or Venue</span>
                </label>
                <input
                  type="text"
                  id="cta-cityVenue"
                  placeholder="e.g. Pune, Mumbai, Goa"
                  className="w-full px-3.5 py-2.5 sm:py-3 border border-[#E2D5BE] rounded-xl bg-white text-charcoal placeholder-charcoal/40 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold text-sm transition-all shadow-2xs"
                  value={cityVenue}
                  onChange={(e) => setCityVenue(e.target.value)}
                />
                {/* Quick City Chips */}
                <div className="flex flex-wrap items-center gap-1 mt-1.5">
                  {POPULAR_CITIES.slice(0, 4).map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setCityVenue(city)}
                      className="text-[10px] px-2 py-0.5 rounded bg-[#F4EFE6] hover:bg-gold/20 text-charcoal/70 hover:text-charcoal transition-colors border border-[#E2D5BE]/60 cursor-pointer"
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name */}
              <div>
                <label htmlFor="cta-name" className="block text-xs sm:text-sm font-semibold text-charcoal mb-1.5 flex items-center gap-1.5">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                  </svg>
                  <span>Your Name <span className="text-charcoal/40 font-normal">(Optional)</span></span>
                </label>
                <input
                  type="text"
                  id="cta-name"
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-3.5 py-2.5 sm:py-3 border border-[#E2D5BE] rounded-xl bg-white text-charcoal placeholder-charcoal/40 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold text-sm transition-all shadow-2xs"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <p className="text-[10px] text-charcoal/50 mt-1">
                  To personalize your proposal
                </p>
              </div>

              {/* WhatsApp / Phone */}
              <div>
                <label htmlFor="cta-phone" className="block text-xs sm:text-sm font-semibold text-charcoal mb-1.5 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-gold" />
                  <span>WhatsApp / Phone</span>
                </label>
                <input
                  type="tel"
                  id="cta-phone"
                  placeholder="e.g. +91 98765 43210"
                  className="w-full px-3.5 py-2.5 sm:py-3 border border-[#E2D5BE] rounded-xl bg-white text-charcoal placeholder-charcoal/40 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold text-sm transition-all shadow-2xs"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <p className="text-[10px] text-charcoal/50 mt-1">
                  For direct callback / coordination
                </p>
              </div>
            </div>

            {/* Submit Row */}
            <div className="pt-4 border-t border-[#E2D5BE]/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-charcoal/65">
                <span className="w-2 h-2 rounded-full bg-[#1FA463] animate-pulse" />
                <span>
                  Selected: <strong className="text-charcoal font-semibold">{selectedCeremonies.length} ceremony</strong> {approxDate ? `• on ${approxDate}` : ""} {cityVenue ? `• in ${cityVenue}` : ""}
                </span>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#1FA463] hover:bg-[#188A52] text-white text-sm sm:text-base font-medium transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <WhatsAppIcon size={19} className="text-white" />
                <span className="font-heading tracking-wide">Submit Enquiry on WhatsApp</span>
                <ArrowRightIcon size={16} />
              </button>
            </div>
          </form>
        </div>

        {/* ── Direct Contact Us Information Bar ─────────────────────── */}
        <div className="mt-8 pt-6 border-t border-gold/25 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-charcoal/80">
          {/* 1. Direct WhatsApp */}
          <a
            href={directWaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 backdrop-blur-xs border border-gold/25 hover:border-gold hover:bg-gold/10 transition-colors group shadow-xs"
          >
            <div className="w-9 h-9 rounded-full bg-[#1FA463]/15 flex items-center justify-center text-[#1FA463] shrink-0 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] uppercase tracking-wider text-gold-dark font-medium block">Instant WhatsApp</span>
              <span className="font-semibold text-charcoal text-sm truncate block">{siteConfig.phone}</span>
            </div>
          </a>

          {/* 2. Direct Email */}
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 backdrop-blur-xs border border-gold/25 hover:border-gold hover:bg-gold/10 transition-colors group shadow-xs"
          >
            <div className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center text-gold-dark shrink-0 group-hover:scale-110 transition-transform">
              <Mail className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] uppercase tracking-wider text-gold-dark font-medium block">Direct Email</span>
              <span className="font-semibold text-charcoal text-sm truncate block">{siteConfig.email}</span>
            </div>
          </a>

          {/* 3. Base Location & Destinations */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 backdrop-blur-xs border border-gold/25 shadow-xs">
            <div className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center text-gold-dark shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] uppercase tracking-wider text-gold-dark font-medium block">Headquarters &amp; Venues</span>
              <span className="text-xs text-charcoal/80 truncate block">{siteConfig.baseCity} • Pan-India</span>
            </div>
          </div>

          {/* 4. Consultation Timings & Privacy */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 backdrop-blur-xs border border-gold/25 shadow-xs">
            <div className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center text-gold-dark shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] uppercase tracking-wider text-gold-dark font-medium block">Consultation Hours</span>
              <span className="text-xs text-charcoal/80 block">8:00 AM – 9:00 PM IST</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
