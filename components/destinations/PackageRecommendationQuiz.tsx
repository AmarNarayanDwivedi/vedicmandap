"use client";

import { useState, useMemo } from "react";
import { Sparkles, Check, ArrowRight, HelpCircle, ShieldCheck } from "lucide-react";
import { recommendPackage, PackageDefinition, WEDDING_PACKAGES } from "@/lib/packages-config";

interface PackageRecommendationQuizProps {
  onSelectRecommendedPackage: (pkg: PackageDefinition, selectedRituals: string[]) => void;
  locationName: string;
}

interface RitualOption {
  id: string;
  label: string;
  category: "core" | "pre-wedding" | "muhurat" | "post-wedding";
  description: string;
}

const AVAILABLE_RITUALS: RitualOption[] = [
  {
    id: "wedding-pooja",
    label: "Wedding Pooja (Vivah Homa & Saptapadi)",
    category: "core",
    description: "Sacred fire nuptial rites with Vedic mantras and sacred vows.",
  },
  {
    id: "wedding-muhurat",
    label: "Wedding Muhurat Consultation",
    category: "muhurat",
    description: "Astrological Vivah Lagna calculation by senior Vedic Acharya.",
  },
  {
    id: "engagement-pooja",
    label: "Engagement Pooja (Sagai / Roka)",
    category: "pre-wedding",
    description: "Formal Shastric engagement ceremony uniting both families.",
  },
  {
    id: "engagement-muhurat",
    label: "Engagement Muhurat Calculation",
    category: "muhurat",
    description: "Auspicious planetary timing for ring exchange or formal alliance.",
  },
  {
    id: "kundali",
    label: "Kundali Milan (Horoscope Matching)",
    category: "muhurat",
    description: "Ashta Kuta chart compatibility reading with remedy guidance.",
  },
  {
    id: "haldi",
    label: "Haldi Pooja",
    category: "pre-wedding",
    description: "Auspicious turmeric ceremony sanctification with mantras.",
  },
  {
    id: "grah-pravesh",
    label: "Separate Grah Pravesh Ceremony",
    category: "post-wedding",
    description: "One dedicated ritual welcoming the bride home (flexible date).",
  },
];

export function PackageRecommendationQuiz({
  onSelectRecommendedPackage,
  locationName,
}: PackageRecommendationQuizProps) {
  // Default selections: wedding-pooja + wedding-muhurat
  const [selectedRitualIds, setSelectedRitualIds] = useState<string[]>([
    "wedding-pooja",
    "wedding-muhurat",
  ]);

  const toggleRitual = (id: string) => {
    setSelectedRitualIds((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const recommendation = useMemo(() => {
    return recommendPackage(selectedRitualIds);
  }, [selectedRitualIds]);

  return (
    <div className="rounded-3xl bg-warm-white border border-gold/40 p-6 sm:p-10 shadow-sm relative overflow-hidden">
      {/* Background Subtle Vedic Motif */}
      <div className="absolute top-0 right-0 w-80 h-80 opacity-5 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="currentColor" className="text-gold w-full h-full">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" fill="none" />
          <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1" fill="none" />
          <path d="M50 5 L50 95 M5 50 L95 50 M18 18 L82 82 M18 82 L82 18" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 text-gold-darker text-[11px] font-semibold uppercase tracking-wider mb-2.5">
            <Sparkles size={12} className="text-gold" />
            <span>Ceremony Matcher · Location: {locationName}</span>
          </div>
          <h3 className="font-heading font-normal text-2xl sm:text-3xl md:text-4xl text-charcoal tracking-tight">
            Which Ceremonies Do You <span className="font-serif italic text-vermilion">Require?</span>
          </h3>
          <p className="text-xs sm:text-sm text-charcoal/70 mt-2 font-body leading-relaxed">
            Select the rituals planned for your family celebration. Our deterministic recommendation will instantly align with our verified package inclusions.
          </p>
        </div>

        {/* Ritual Selection Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
          {AVAILABLE_RITUALS.map((ritual) => {
            const isChecked = selectedRitualIds.includes(ritual.id);
            return (
              <label
                key={ritual.id}
                onClick={() => toggleRitual(ritual.id)}
                className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                  isChecked
                    ? "bg-gold/10 border-gold shadow-2xs"
                    : "bg-ivory/50 border-sand/80 hover:bg-white hover:border-gold/50"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isChecked
                      ? "bg-vermilion border-vermilion text-white"
                      : "bg-white border-sand/90"
                  }`}
                >
                  {isChecked && <Check size={12} strokeWidth={3} />}
                </div>
                <div>
                  <span className="font-heading font-medium text-sm text-charcoal block leading-snug">
                    {ritual.label}
                  </span>
                  <span className="text-[11px] text-charcoal/65 block mt-1 leading-normal font-body">
                    {ritual.description}
                  </span>
                </div>
              </label>
            );
          })}
        </div>

        {/* Real-time Recommendation Result Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#FAF5EB] to-[#F5ECE0] border border-[#ECD9BD] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-vermilion/10 text-vermilion text-[11px] font-semibold uppercase tracking-wider">
              <span>Recommended Package</span>
            </div>

            <div>
              <span className="text-xs text-charcoal/60 uppercase tracking-wider block">
                Matches Your Selected Ceremonies
              </span>
              <h4 className="font-heading text-2xl sm:text-3xl text-charcoal font-normal mt-0.5">
                {recommendation.recommendedPackage.name}
              </h4>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-xl sm:text-2xl font-semibold text-vermilion font-heading">
                  Starting from {recommendation.recommendedPackage.startingPriceFormatted}
                </span>
                <span className="text-xs text-charcoal/60">
                  (Travel arrangements depend on {locationName})
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-charcoal/75 leading-relaxed font-body">
              {recommendation.reason}
            </p>

            <div className="pt-1 flex flex-wrap gap-1.5">
              {recommendation.matchedFeatures.map((feat) => (
                <span
                  key={feat}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-warm-white text-[11px] font-medium text-charcoal/80 border border-sand/70"
                >
                  <Check size={10} className="text-emerald-600" />
                  <span>{feat}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <div className="shrink-0 flex flex-col sm:items-end gap-2">
            <button
              type="button"
              onClick={() =>
                onSelectRecommendedPackage(
                  recommendation.recommendedPackage,
                  selectedRitualIds
                )
              }
              className="py-3 px-6 rounded-full bg-vermilion hover:bg-[#8F2420] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow cursor-pointer"
            >
              <span>Enquire for {recommendation.recommendedPackage.name}</span>
              <ArrowRight size={14} />
            </button>
            <span className="text-[11px] text-charcoal/60 text-center sm:text-right">
              Manual confirmation by our concierge team.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

