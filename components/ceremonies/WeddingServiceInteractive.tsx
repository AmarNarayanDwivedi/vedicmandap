"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, CheckCircle2, Clock, Flame, HeartHandshake, Sparkles } from "lucide-react";
import { DestinationStickyBookingCard } from "@/components/destinations/DestinationStickyBookingCard";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export interface CeremonyPackageTier {
  id: string;
  name: string;
  badge: string;
  priceAmount: number;
  priceFormatted: string;
  originalFormatted: string;
  duration: string;
  acharyas: string;
  bestFor: string;
  samagriNote: string;
  description: string;
  highlights: string[];
  popular?: boolean;
}

export interface RitualStepItem {
  step?: number;
  name: string;
  duration?: string;
  description: string;
}

interface WeddingServiceInteractiveProps {
  serviceTitle: string;
  shortTitle: string;
  packages: CeremonyPackageTier[];
  ritualSequence: RitualStepItem[];
  samagriIncluded: string[];
  whatsIncluded: string[];
  whatsappNumber: string;
  leftBottomContent: React.ReactNode;
  prepSectionEyebrow?: string;
  prepSectionTitle?: string;
  prepSectionAccent?: string;
  leftTabLabel?: string;
  rightTabLabel?: string;
  leftTabHeading?: string;
  rightTabHeading?: string;
  familySamagriList?: string[];
  rightBoxHeading?: string;
  stickyCheckmarks?: string[];
}

const DEFAULT_FAMILY_SAMAGRI = [
  "Fresh marigold & jasmine garlands (Jaimala)",
  "Loose fresh flowers for family Pushpanjali",
  "5 varieties of auspicious seasonal fruits",
  "Prasad sweets (Modak, Ladoo, or Peda)",
  "Clean seating mats (Asan) & brass thalis",
];

export function WeddingServiceInteractive({
  serviceTitle,
  shortTitle,
  packages,
  ritualSequence,
  samagriIncluded,
  whatsIncluded,
  whatsappNumber,
  leftBottomContent,
  prepSectionEyebrow = "Zero-Stress Preparation",
  prepSectionTitle = "Samagri &",
  prepSectionAccent = "Service Inclusions",
  leftTabLabel = "Acharya Brings",
  rightTabLabel = "Family Arranges",
  leftTabHeading = "100% Arranged by Acharya Team",
  rightTabHeading = "Fresh Items Arranged by Family",
  familySamagriList = DEFAULT_FAMILY_SAMAGRI,
  rightBoxHeading = "Included in Every Booking",
  stickyCheckmarks,
}: WeddingServiceInteractiveProps) {
  const defaultIdx = Math.max(
    0,
    packages.findIndex((p) => p.popular)
  );
  const [selectedIdx, setSelectedIdx] = useState(defaultIdx);
  const [samagriTab, setSamagriTab] = useState<"acharya" | "family">("acharya");

  const activePkg = packages[selectedIdx] || packages[0];

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start relative">
        {/* ─────────────────────────────────────────────────────────────
            LEFT COLUMN: Interactive Packages, Vertical Timeline, Tabs & Content
        ───────────────────────────────────────────────────────────── */}
        <div className="flex-1 min-w-0 space-y-8 sm:space-y-10">
          {/* 1. INTERACTIVE PACKAGE SELECTOR */}
          <section className="rounded-3xl border border-[#DFD2BC] bg-[#FFFDF8]/92 backdrop-blur-sm p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gold-dark block mb-1">
                  Transparent Tier Comparison
                </span>
                <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
                  Choose Your{" "}
                  <span className="italic text-vermilion font-normal">
                    {shortTitle}
                  </span>{" "}
                  Package
                </h2>
              </div>
              <span className="text-xs text-ink-muted">
                Click any tier to preview details &amp; book &rarr;
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {packages.map((pkg, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <div
                    key={pkg.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedIdx(idx);
                      }
                    }}
                    className={`p-5 rounded-2xl border-2 text-left flex flex-col justify-between gap-4 transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#FAF6EE] border-vermilion shadow-md -translate-y-0.5"
                        : "bg-white border-[#DFD2BC] hover:border-gold"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            isSelected
                              ? "bg-vermilion text-white"
                              : "bg-gold/15 text-gold-dark"
                          }`}
                        >
                          {pkg.badge}
                        </span>
                        <span className="text-[10px] font-semibold text-charcoal/70">
                          {pkg.acharyas}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl text-charcoal mb-1">
                        {pkg.name}
                      </h3>

                      <div className="flex items-baseline gap-2 mb-1.5">
                        <span className="font-heading text-2xl text-vermilion font-semibold">
                          {pkg.priceFormatted}
                        </span>
                        <span className="text-xs text-charcoal/45 line-through">
                          {pkg.originalFormatted}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-gold-dark mb-2.5">
                        <Clock size={12} />
                        <span>{pkg.duration}</span>
                      </div>

                      <p className="text-xs text-charcoal/85 font-medium leading-snug mb-2">
                        {pkg.description}
                      </p>

                      <div className="px-2.5 py-1.5 rounded-xl bg-white/80 border border-[#E8DFD3] text-[11px] text-ink-muted mb-3">
                        <span className="font-semibold text-charcoal">Best for:</span>{" "}
                        {pkg.bestFor}
                      </div>

                      <ul className="space-y-1.5 pt-3 border-t border-gold/20">
                        {pkg.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-1.5 text-[11px] text-charcoal"
                          >
                            <Check
                              size={12}
                              className="text-gold-dark shrink-0 mt-0.5"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <p className="text-[10px] font-medium text-emerald-800 bg-emerald-50 border border-emerald-200/80 rounded-lg px-2.5 py-1 text-center">
                        {pkg.samagriNote}
                      </p>
                      <a
                        href={buildWhatsAppLink({
                          pageContext: `${serviceTitle} - ${pkg.name}`,
                          customText: `Namaste Acharya Ji! I would like to book the ${pkg.name} package (${pkg.priceFormatted}) for ${serviceTitle}. Please share availability.`,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`block w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-center transition-colors ${
                          isSelected
                            ? "bg-vermilion hover:bg-vermilion-dk text-white"
                            : "bg-[#FAF6EE] hover:bg-gold/15 text-charcoal border border-gold/40"
                        }`}
                      >
                        Book {pkg.name} ({pkg.priceFormatted})
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Clear Tier Difference Summary */}
            <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#E2D5BE] flex items-start gap-3">
              <Sparkles size={16} className="text-gold-dark shrink-0 mt-0.5" />
              <div className="text-xs text-charcoal/85 leading-relaxed">
                <span className="font-semibold text-charcoal">
                  Why the price difference?
                </span>{" "}
                Each tier scales transparently by{" "}
                <strong className="font-semibold text-charcoal">
                  number of officiating Acharyas, ceremony duration, samagri/deliverable scope, and multi-ritual coverage
                </strong>
                . Selected:{" "}
                <span className="font-semibold text-vermilion">
                  {activePkg.name} ({activePkg.priceFormatted})
                </span>{" "}
                — {activePkg.samagriNote}.
              </div>
            </div>
          </section>

          {/* 2. CONNECTED VERTICAL RITUAL TIMELINE */}
          {ritualSequence.length > 0 && (
            <section className="rounded-3xl border border-[#DFD2BC] bg-[#FFFDF8]/92 backdrop-blur-sm p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gold-dark block mb-1">
                  How Your Session Flows
                </span>
                <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
                  Step-by-Step{" "}
                  <span className="italic text-vermilion font-normal">
                    Sacred Process
                  </span>
                </h2>
                <p className="text-ink-muted text-sm mt-1">
                  Guided clearly in Hindi, Marathi &amp; English so every generation participates with understanding.
                </p>
              </div>

              <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-gradient-to-b before:from-vermilion before:via-gold before:to-gold/20">
                {ritualSequence.map((stepItem, idx) => (
                  <div key={idx} className="relative pl-4 sm:pl-6">
                    {/* Timeline Dot */}
                    <span className="absolute -left-[22px] sm:-left-[24px] top-1 w-6 h-6 rounded-full bg-[#FFFDF8] border-2 border-vermilion text-[10px] font-bold text-vermilion flex items-center justify-center shadow-2xs">
                      {stepItem.step || idx + 1}
                    </span>

                    <div className="pb-5 border-b border-gold/20 last:border-b-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <h3 className="font-heading text-lg text-charcoal">
                          {stepItem.name}
                        </h3>
                        {stepItem.duration && (
                          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#FAF6EE] text-gold-dark border border-gold/30">
                            {stepItem.duration}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {stepItem.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 3. INTERACTIVE 2-TAB SAMAGRI & INCLUSIONS */}
          <section className="rounded-3xl border border-[#DFD2BC] bg-[#FFFDF8]/92 backdrop-blur-sm p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gold-dark block mb-1">
                  {prepSectionEyebrow}
                </span>
                <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
                  {prepSectionTitle}{" "}
                  <span className="italic text-vermilion font-normal">
                    {prepSectionAccent}
                  </span>
                </h2>
              </div>

              <div className="inline-flex p-1 rounded-full bg-[#FAF6EE] border border-gold/35 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setSamagriTab("acharya")}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    samagriTab === "acharya"
                      ? "bg-vermilion text-white"
                      : "text-charcoal hover:text-vermilion"
                  }`}
                >
                  {leftTabLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setSamagriTab("family")}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    samagriTab === "family"
                      ? "bg-vermilion text-white"
                      : "text-charcoal hover:text-vermilion"
                  }`}
                >
                  {rightTabLabel}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-gold/30">
                <div className="flex items-center gap-2 pb-3 mb-3 border-b border-gold/20">
                  {samagriTab === "acharya" ? (
                    <Flame size={16} className="text-gold-dark" />
                  ) : (
                    <HeartHandshake size={16} className="text-gold-dark" />
                  )}
                  <h3 className="font-heading font-medium text-base text-charcoal">
                    {samagriTab === "acharya" ? leftTabHeading : rightTabHeading}
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {(samagriTab === "acharya"
                    ? samagriIncluded
                    : familySamagriList
                  ).map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs sm:text-sm text-charcoal"
                    >
                      <Check
                        size={14}
                        className="text-gold-dark shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-gold/30 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 pb-3 mb-3 border-b border-gold/20">
                    <CheckCircle2 size={16} className="text-gold-dark" />
                    <h3 className="font-heading font-medium text-base text-charcoal">
                      {rightBoxHeading}
                    </h3>
                  </div>
                  <ul className="space-y-2.5">
                    {whatsIncluded.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs sm:text-sm text-charcoal"
                      >
                        <CheckCircle2
                          size={14}
                          className="text-gold-dark shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Real Banquet Hall & Samagri Setup Photo */}
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-gold/40">
                  <Image
                    src="/images/real-pooja-photo/shadi.webp"
                    alt="Real banquet hall ceremony setup with kalash, fresh fruits, flowers, and Acharya"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 380px"
                  />
                  <span className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-full bg-charcoal/80 text-[#FFFDF8] text-[10px] font-semibold">
                    Real Ceremony &amp; Samagri Setup
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Remaining Server-Rendered Sections (Purpose, Reviews, Acharya, FAQs, Related) */}
          {leftBottomContent}
        </div>

        {/* ─────────────────────────────────────────────────────────────
            RIGHT COLUMN: Dynamic Sticky Quick-Booking Card
        ───────────────────────────────────────────────────────────── */}
        <aside
          aria-label="Ceremony Quick Booking Card"
          className="w-full lg:w-[320px] xl:w-[340px] shrink-0 sticky top-24 self-start"
        >
          <DestinationStickyBookingCard
            locationName="Pune, Mumbai & Pan-India"
            whatsappNumber={whatsappNumber}
            packageName={activePkg.name}
            packagePrice={activePkg.priceFormatted}
            serviceTitle={`${serviceTitle} — ${activePkg.name}`}
            startingPrice={activePkg.priceFormatted}
            originalPrice={activePkg.originalFormatted}
            checkmarks={stickyCheckmarks || activePkg.highlights}
            whatsappMessage={`Namaste Acharya Ji, I would like to book the ${activePkg.name} package (${activePkg.priceFormatted}) for ${serviceTitle}. Please share Acharya availability and muhurat details.`}
          />
        </aside>
      </div>
    </div>
  );
}
