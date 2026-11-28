"use client";

import { useState } from "react";
import { m, AnimatePresence } from "motion/react";
import {
  Check,
  ChevronDown,
  Flame,
  HeartHandshake,
  Users,
  Calendar,
  ShieldCheck,
  Globe2,
} from "lucide-react";
import { DestinationStickyBookingCard } from "@/components/destinations/DestinationStickyBookingCard";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export interface RitualDetailItem {
  name: string;
  sanskritName?: string;
  phase?: string;
  whoParticipates?: string;
  description: string;
  materials?: string[];
  significance?: string;
  regionalVariation?: string;
}

export interface AttireSide {
  garment: string;
  fabrics: string;
  jewellery?: string;
  accessories?: string;
  significance: string;
}

interface TraditionDetailInteractiveProps {
  traditionName: string;
  traditionSlug: string;
  historicalBackground?: string;
  ritualDetails: RitualDetailItem[];
  attireDetails?: {
    bride?: AttireSide;
    groom?: AttireSide;
  };
  planningGuide?: {
    muhuratConsiderations?: string;
    durationEstimate?: string;
    acharyaRequirements?: string;
    nriDestinationNotes?: string;
    samagriChecklist?: string[];
  };
  whatsappNumber: string;
  leftBottomContent: React.ReactNode;
}

const PACKAGES = [
  {
    id: "wedding-essentials",
    name: "Wedding Essentials",
    badge: "Core Vivah",
    priceFormatted: "₹11,000",
    originalFormatted: "₹13,000",
    acharyas: "1 Acharya",
    description:
      "Focused Vedic Vivah ceremony with copper havan kund, certified cow ghee & bilingual narration.",
    highlights: [
      "1 Initiated Gurukul Acharya",
      "40+ pure organic havan herbs",
      "Bilingual ritual explanation",
    ],
  },
  {
    id: "wedding-and-muhurat",
    name: "Wedding & Muhurat",
    badge: "Most Popular",
    priceFormatted: "₹31,000",
    originalFormatted: "₹36,000",
    acharyas: "1–2 Acharyas",
    description:
      "Engagement + Wedding poojas with 2 Shastric muhurats, turnkey samagri & printed Vivah Patrika.",
    highlights: [
      "Engagement + Wedding Pooja",
      "2 Certified Shastric Muhurats",
      "Printed Ceremony Dossier",
    ],
    popular: true,
  },
  {
    id: "complete-wedding-rituals",
    name: "Complete Rituals",
    badge: "Full Journey",
    priceFormatted: "₹51,000",
    originalFormatted: "₹58,000",
    acharyas: "2 Senior Acharyas",
    description:
      "Kundali Milan, Haldi, Engagement, full Vivah Sanskar & separate Griha Pravesh.",
    highlights: [
      "Kundali Milan + Haldi + Engagement",
      "Complete Vivah + Griha Pravesh",
      "2 Senior Acharyas & All Samagri",
    ],
  },
];

type PhaseTab = "Pre-Wedding" | "Wedding Day" | "Post-Wedding";

export function TraditionDetailInteractive({
  traditionName,
  traditionSlug,
  historicalBackground,
  ritualDetails,
  attireDetails,
  planningGuide,
  whatsappNumber,
  leftBottomContent,
}: TraditionDetailInteractiveProps) {
  const [selectedPkgIdx, setSelectedPkgIdx] = useState(1);
  const [activePhase, setActivePhase] = useState<PhaseTab>("Wedding Day");
  const [expandedRitual, setExpandedRitual] = useState<string | null>(null);
  const [samagriTab, setSamagriTab] = useState<"acharya" | "family">("acharya");

  const activePkg = PACKAGES[selectedPkgIdx] || PACKAGES[1];

  const phases: PhaseTab[] = ["Pre-Wedding", "Wedding Day", "Post-Wedding"];
  const phaseRituals = ritualDetails.filter((r) => r.phase === activePhase);
  const displayRituals =
    phaseRituals.length > 0 ? phaseRituals : ritualDetails;

  const acharyaSamagri = planningGuide?.samagriChecklist || [
    "Certified Desi Gir Cow A2 ghee",
    "Insulated copper havan kund & samidha wood",
    "40+ pure organic herbal havan samagri",
    "Akshat, Roli, Kumkum, Chandan & Janeu",
    "Panchamrit essentials & Gangajal",
  ];

  const familySamagri = [
    "Traditional bridal & groom attire (silk / pheta / mundavalya)",
    "Sacred Mangalsutra / Taali & Sindoor",
    "Fresh marigold & jasmine garlands (Jaimala)",
    "5 varieties of seasonal fruits & sweets (Prasad)",
    "Ancestral jewelry & clean brass thalis",
  ];

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start relative">
        {/* ───────────────────────────────────────────────────────────
            LEFT COLUMN: Distinct High-Contrast Editorial Bands
            (Opaque #FFFDF8 + Deep Maroon Heritage Band + SiteBackdrop visible between)
        ─────────────────────────────────────────────────────────── */}
        <div className="flex-1 min-w-0 space-y-8">
          {/* 1. VERIFIED TRADITION PACKAGE TIERS */}
          <section className="rounded-3xl border border-[#DFD2BC] bg-[#FFFDF8] p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-vermilion block mb-1">
                  Transparent Dakshina Tiers
                </span>
                <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
                  Book an Initiated{" "}
                  <span className="italic text-vermilion font-normal">
                    {traditionName.replace(" Wedding Traditions", "")}
                  </span>{" "}
                  Acharya
                </h2>
              </div>
              <span className="text-xs font-medium text-charcoal/75">
                Select a tier to update your booking quote →
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
              {PACKAGES.map((pkg, idx) => {
                const isSelected = idx === selectedPkgIdx;
                return (
                  <div
                    key={pkg.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedPkgIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedPkgIdx(idx);
                      }
                    }}
                    className={`p-5 rounded-2xl border-2 flex flex-col justify-between gap-4 transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#FAF4E8] border-vermilion shadow-md -translate-y-0.5"
                        : "bg-white border-[#E5D8C3] hover:border-gold"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            isSelected
                              ? "bg-vermilion text-white"
                              : "bg-gold/20 text-gold-darker"
                          }`}
                        >
                          {pkg.badge}
                        </span>
                        <span className="text-[11px] font-semibold text-charcoal/75">
                          {pkg.acharyas}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl text-charcoal mb-1">
                        {pkg.name}
                      </h3>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="font-heading text-2xl text-vermilion font-semibold">
                          {pkg.priceFormatted}
                        </span>
                        <span className="text-xs text-charcoal/50 line-through">
                          {pkg.originalFormatted}
                        </span>
                      </div>
                      <p className="text-xs text-charcoal/85 leading-relaxed mb-3">
                        {pkg.description}
                      </p>

                      <ul className="space-y-1.5 pt-2.5 border-t border-gold/25">
                        {pkg.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-1.5 text-xs text-charcoal font-medium"
                          >
                            <Check
                              size={13}
                              className="text-vermilion shrink-0 mt-0.5"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={buildWhatsAppLink({
                        pageContext: `${traditionName} - ${pkg.name}`,
                        customText: `Namaste Acharya Ji! I would like to book the ${pkg.name} package (${pkg.priceFormatted}) for a ${traditionName} ceremony. Please share availability.`,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold text-center transition-colors ${
                        isSelected
                          ? "bg-vermilion hover:bg-vermilion-dk text-white shadow-xs"
                          : "bg-charcoal hover:bg-vermilion text-white"
                      }`}
                    >
                      Book {pkg.name}
                    </a>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 2. INTERACTIVE 3-PHASE RITUAL EXPLORER */}
          <section
            id="ritual-guide"
            className="rounded-3xl border border-[#DFD2BC] bg-[#FFFDF8] p-6 sm:p-8 shadow-sm space-y-6 scroll-mt-24"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gold-dark block mb-1">
                  Complete Ritual Sequence
                </span>
                <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
                  Sacred{" "}
                  <span className="italic text-vermilion font-normal">
                    Vidhi &amp; Significance
                  </span>
                </h2>
              </div>

              {/* Phase Tabs */}
              <div className="inline-flex p-1 rounded-full bg-[#FAF6EE] border border-gold/40 self-start md:self-auto">
                {phases.map((phase) => {
                  const isSelected = activePhase === phase;
                  return (
                    <button
                      key={phase}
                      type="button"
                      onClick={() => {
                        setActivePhase(phase);
                        setExpandedRitual(null);
                      }}
                      className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        isSelected ? "text-white" : "text-charcoal"
                      }`}
                    >
                      {isSelected && (
                        <m.span
                          layoutId={`phase-pill-${traditionSlug}`}
                          className="absolute inset-0 rounded-full bg-vermilion z-0"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }}
                        />
                      )}
                      <span className="relative z-10">{phase}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Connected Vertical Timeline */}
            <AnimatePresence mode="wait">
              <m.div
                key={activePhase}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-gradient-to-b before:from-vermilion before:via-gold before:to-gold/20"
              >
                {displayRituals.map((ritual, idx) => {
                  const isExpanded = expandedRitual === ritual.name;
                  return (
                    <div key={ritual.name} className="relative pl-4 sm:pl-6">
                      <span className="absolute -left-[22px] sm:-left-[24px] top-1 w-6 h-6 rounded-full bg-[#FFFDF8] border-2 border-vermilion text-[10px] font-bold text-vermilion flex items-center justify-center shadow-2xs">
                        {idx + 1}
                      </span>

                      <div className="pb-5 border-b border-gold/20 last:border-b-0 last:pb-0 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="font-heading text-lg sm:text-xl text-charcoal">
                              {ritual.name}
                            </h3>
                            {ritual.sanskritName && (
                              <span className="text-[11px] font-medium text-gold-dark">
                                {ritual.sanskritName}
                              </span>
                            )}
                          </div>
                          {ritual.whoParticipates && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-charcoal bg-[#FAF6EE] px-2.5 py-1 rounded-full border border-gold/30">
                              <Users size={11} className="text-gold-dark" />
                              <span>{ritual.whoParticipates}</span>
                            </span>
                          )}
                        </div>

                        <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                          {ritual.description}
                        </p>

                        {ritual.significance && (
                          <p className="text-xs text-charcoal bg-[#FAF6EE] px-3.5 py-2 rounded-xl border border-gold/25">
                            <strong className="text-gold-dark">
                              Significance:{" "}
                            </strong>
                            {ritual.significance}
                          </p>
                        )}

                        {(ritual.materials?.length ||
                          ritual.regionalVariation) && (
                          <div>
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedRitual(
                                  isExpanded ? null : ritual.name
                                )
                              }
                              className="inline-flex items-center gap-1 text-xs font-semibold text-vermilion hover:text-vermilion-dk cursor-pointer pt-1"
                            >
                              <span>
                                {isExpanded
                                  ? "Hide Materials & Regional Note"
                                  : "View Materials & Regional Note"}
                              </span>
                              <ChevronDown
                                size={13}
                                className={`transition-transform ${
                                  isExpanded ? "rotate-180" : ""
                                }`}
                              />
                            </button>

                            {isExpanded && (
                              <div className="mt-2.5 p-3.5 rounded-xl bg-[#FAF6EE] border border-gold/30 space-y-2 text-xs">
                                {ritual.materials &&
                                  ritual.materials.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5">
                                      <span className="font-semibold text-charcoal mr-1">
                                        Samagri:
                                      </span>
                                      {ritual.materials.map((m) => (
                                        <span
                                          key={m}
                                          className="px-2 py-0.5 rounded-full bg-[#FFFDF8] border border-gold/30 text-charcoal"
                                        >
                                          {m}
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                {ritual.regionalVariation && (
                                  <p className="text-ink-muted">
                                    <strong className="text-charcoal">
                                      Regional Variation:{" "}
                                    </strong>
                                    {ritual.regionalVariation}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </m.div>
            </AnimatePresence>
          </section>

          {/* 3. CULTURAL ORIGINS (Rich Deep Crimson-Sanctum Contrast Band) */}
          {historicalBackground && (
            <section
              id="cultural-origins"
              className="rounded-3xl bg-[#2A1412] text-[#FAF6EE] border border-gold/40 p-6 sm:p-8 lg:p-10 shadow-md relative overflow-hidden scroll-mt-24"
            >
              <div
                className="absolute -right-12 -bottom-12 w-56 h-56 opacity-15 pointer-events-none"
                aria-hidden="true"
              >
                <img
                  src="/images/ornaments/mandala.avif"
                  alt=""
                  className="w-full h-full object-contain brightness-0 invert"
                />
              </div>
              <div className="relative z-10 space-y-3">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
                  Cultural &amp; Shastric Origins
                </span>
                <h2 className="font-heading font-normal text-2xl sm:text-3xl text-[#FFFDF8]">
                  Lineage{" "}
                  <span className="italic text-gold-light font-normal">
                    Heritage &amp; Roots
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#F3EAD8] leading-relaxed font-body">
                  {historicalBackground}
                </p>
              </div>
            </section>
          )}

          {/* 4. TRADITIONAL ATTIRE & ADORNMENT */}
          {attireDetails && (
            <section
              id="traditional-attire"
              className="rounded-3xl border border-[#DFD2BC] bg-[#FFFDF8] p-6 sm:p-8 shadow-sm space-y-5 scroll-mt-24"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-vermilion block mb-1">
                  Ceremonial Dress Code
                </span>
                <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
                  Traditional Attire &amp; Adornment
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {attireDetails.bride && (
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#FFF6F4] border border-vermilion/30 space-y-2.5 text-xs sm:text-sm">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-white bg-vermilion px-3 py-0.5 rounded-full">
                      Bridal Ensemble
                    </span>
                    <h3 className="font-heading text-xl text-charcoal">
                      {attireDetails.bride.garment}
                    </h3>
                    <p className="text-charcoal/90 leading-relaxed">
                      <strong>Fabrics: </strong>
                      {attireDetails.bride.fabrics}
                    </p>
                    <p className="text-charcoal/90 leading-relaxed">
                      <strong>Jewellery &amp; Adornment: </strong>
                      {attireDetails.bride.jewellery ||
                        attireDetails.bride.accessories}
                    </p>
                    <p className="italic text-vermilion-dk pt-2 border-t border-vermilion/20">
                      &ldquo;{attireDetails.bride.significance}&rdquo;
                    </p>
                  </div>
                )}

                {attireDetails.groom && (
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#FEF9EC] border border-gold/45 space-y-2.5 text-xs sm:text-sm">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-white bg-gold-darker px-3 py-0.5 rounded-full">
                      Groom&apos;s Ensemble
                    </span>
                    <h3 className="font-heading text-xl text-charcoal">
                      {attireDetails.groom.garment}
                    </h3>
                    <p className="text-charcoal/90 leading-relaxed">
                      <strong>Fabrics: </strong>
                      {attireDetails.groom.fabrics}
                    </p>
                    <p className="text-charcoal/90 leading-relaxed">
                      <strong>Accessories: </strong>
                      {attireDetails.groom.accessories}
                    </p>
                    <p className="italic text-gold-darker pt-2 border-t border-gold/30">
                      &ldquo;{attireDetails.groom.significance}&rdquo;
                    </p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 5. PREPARATION, MUHURAT & 2-TAB SAMAGRI CHECKLIST */}
          <section
            id="planning-guide"
            className="rounded-3xl border border-[#DFD2BC] bg-[#FFFDF8] p-6 sm:p-8 shadow-sm space-y-6 scroll-mt-24"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-vermilion block mb-1">
                  Preparation &amp; Logistics
                </span>
                <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
                  Muhurat &amp;{" "}
                  <span className="italic text-vermilion font-normal">
                    Samagri Checklist
                  </span>
                </h2>
              </div>

              <div className="inline-flex p-1 rounded-full bg-[#FAF6EE] border border-gold/45 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setSamagriTab("acharya")}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    samagriTab === "acharya"
                      ? "bg-vermilion text-white shadow-2xs"
                      : "text-charcoal hover:text-vermilion"
                  }`}
                >
                  Acharya Brings
                </button>
                <button
                  type="button"
                  onClick={() => setSamagriTab("family")}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    samagriTab === "family"
                      ? "bg-vermilion text-white shadow-2xs"
                      : "text-charcoal hover:text-vermilion"
                  }`}
                >
                  Family Keeps Ready
                </button>
              </div>
            </div>

            {planningGuide && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
                <div className="p-4 rounded-2xl bg-[#FEF9EC] border border-gold/40 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-amber-900 uppercase tracking-wider text-[11px]">
                    <Calendar size={14} />
                    <span>Lagna Muhurat</span>
                  </div>
                  <p className="text-charcoal leading-relaxed">
                    {planningGuide.muhuratConsiderations}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FFF6F4] border border-vermilion/30 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-vermilion uppercase tracking-wider text-[11px]">
                    <ShieldCheck size={14} />
                    <span>Acharya Lineage</span>
                  </div>
                  <p className="text-charcoal leading-relaxed">
                    {planningGuide.acharyaRequirements}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F2FAF6] border border-emerald-200 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-900 uppercase tracking-wider text-[11px]">
                    <Globe2 size={14} />
                    <span>NRI &amp; Outstation</span>
                  </div>
                  <p className="text-charcoal leading-relaxed">
                    {planningGuide.nriDestinationNotes ||
                      "Full travel support and bilingual itineraries available."}
                  </p>
                </div>
              </div>
            )}

            <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-gold/40 space-y-4">
              <div className="flex items-center gap-2">
                {samagriTab === "acharya" ? (
                  <Flame size={17} className="text-vermilion" />
                ) : (
                  <HeartHandshake size={17} className="text-vermilion" />
                )}
                <h3 className="font-heading text-lg text-charcoal">
                  {samagriTab === "acharya"
                    ? "Sacred Items Provided by Acharya Team"
                    : "Fresh & Customary Items Arranged by Family"}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(samagriTab === "acharya"
                  ? acharyaSamagri
                  : familySamagri
                ).map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-gold/25 text-xs sm:text-sm text-charcoal font-medium"
                  >
                    <Check
                      size={14}
                      className="text-vermilion shrink-0 mt-0.5"
                    />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Server-rendered Bottom Content (Reviews, Acharyas, Cities, Cross-Tradition, FAQs) */}
          {leftBottomContent}
        </div>

        {/* ───────────────────────────────────────────────────────────
            RIGHT COLUMN: Sticky Quick-Booking Card
        ─────────────────────────────────────────────────────────── */}
        <aside
          aria-label="Tradition Quick Booking Card"
          className="w-full lg:w-[320px] xl:w-[340px] shrink-0 sticky top-24 self-start"
        >
          <DestinationStickyBookingCard
            locationName="Pune & Pan-India"
            whatsappNumber={whatsappNumber}
            packageName={activePkg.name}
            packagePrice={activePkg.priceFormatted}
            serviceTitle={`${traditionName} — ${activePkg.name}`}
            startingPrice={activePkg.priceFormatted}
            originalPrice={activePkg.originalFormatted}
            checkmarks={activePkg.highlights}
            whatsappMessage={`Namaste Acharya Ji! I would like to book the ${activePkg.name} package (${activePkg.priceFormatted}) for a ${traditionName} ceremony. Please share availability.`}
          />
        </aside>
      </div>
    </div>
  );
}
