"use client";

import { useState } from "react";
import { DestinationItem } from "./DestinationData";
import { Sparkles, ArrowRight, RotateCcw, Check, Compass } from "lucide-react";
import { MandapIcon, HavanKundIcon, LotusIcon } from "@/components/ui/icons";

interface DestinationFinderQuizProps {
  onApplyRecommendation: (category: string, region: string) => void;
  onSelectDestination: (dest: DestinationItem) => void;
  allDestinations: DestinationItem[];
}

export function DestinationFinderQuiz({
  onApplyRecommendation,
  onSelectDestination,
  allDestinations,
}: DestinationFinderQuizProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSetting, setSelectedSetting] = useState<string>("Peshwa & Heritage Wadas");
  const [selectedTradition, setSelectedTradition] = useState<string>("All");
  const [selectedSeason, setSelectedSeason] = useState<string>("Winter (Oct - Feb)");

  const settings = [
    {
      id: "Peshwa & Heritage Wadas",
      title: "Peshwa Wadas & Traditional Halls",
      desc: "Authentic Maharashtrian wada architecture, historic mangal karyalayas & cultural roots",
      example: "Kothrud, Deccan, Shivaji Nagar, Karve Nagar",
    },
    {
      id: "5-Star & Luxury Banquets",
      title: "5-Star Ballrooms & Luxury Banquets",
      desc: "Opulent air-conditioned hotel ballrooms, smoke-safe havan & contemporary luxury",
      example: "Koregaon Park, Baner, Viman Nagar, Kalyani Nagar",
    },
    {
      id: "Sprawling Garden Lawns",
      title: "Sprawling Garden & Resort Lawns",
      desc: "Multi-acre open lawns, convention venues & scenic mountain-view campuses",
      example: "Wakad, Hinjawadi, Hadapsar, Sinhagad Road",
    },
    {
      id: "Lakeside & Hill Resorts",
      title: "Lakeside & Sahyadri Hill Resorts",
      desc: "Serene waterfront mandaps, cool mountain breezes & peaceful weekend getaways",
      example: "Mulshi, Lonavala, Khandala, Mahabaleshwar",
    },
    {
      id: "Coastal & River Sanctums",
      title: "Coastal Beaches & Sacred River Ghats",
      desc: "Gentle sea waves or holy river confluences witnessed by sacred Agni",
      example: "Alibaug Beachfront, Godavari Nashik, Wai Krishna Ghats",
    },
  ];

  const traditions = [
    "All Traditions",
    "Marwari / Rajasthani",
    "North Indian / Punjabi",
    "Maharashtrian",
    "Gujarati",
    "South Indian (Tamil / Kannada / Telugu)",
  ];

  const seasons = [
    "Winter (Oct - Feb)",
    "Spring (Feb - Apr)",
    "Pleasant Year-Round",
  ];

  // Calculate matches
  const matchingDestinations = allDestinations
    .filter((d) => d.category === selectedSetting)
    .slice(0, 3);

  const handleApply = () => {
    onApplyRecommendation(selectedSetting, "All");
    setIsOpen(false);
  };

  return (
    <div className="mb-14 rounded-3xl bg-warm-white border border-gold/40 p-6 sm:p-8 shadow-sm relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-gold/10 via-transparent to-transparent pointer-events-none" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory border border-gold/30 text-[11px] font-semibold uppercase tracking-wider text-gold-dark mb-2">
            <Sparkles size={13} className="text-gold" />
            <span>Personalized Concierge Advisor</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl text-charcoal font-normal">
            Find Your Sacred Wedding Destination
          </h2>
          <p className="text-charcoal/70 text-xs sm:text-sm font-body max-w-xl mt-1">
            Answer 3 quick preferences to unveil destinations best aligned with your family traditions and ceremonial vision.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="self-start md:self-auto px-5 py-2.5 rounded-full bg-ivory hover:bg-gold/15 border border-gold/40 text-xs font-semibold text-charcoal transition-all flex items-center gap-2 cursor-pointer shadow-2xs"
        >
          <Compass size={15} className="text-gold" />
          <span>{isOpen ? "Hide Concierge Tool" : "Launch Destination Finder"}</span>
        </button>
      </div>

      {isOpen && (
        <div className="pt-4 border-t border-sand/80 space-y-6 animate-fadeIn">
          {/* Step 1: Setting */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gold-darker mb-3">
              1. What ceremonial atmosphere speaks to your family?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {settings.map((s) => {
                const isSelected = selectedSetting === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedSetting(s.id)}
                    className={`text-left p-4 rounded-2xl border transition-all cursor-pointer relative ${
                      isSelected
                        ? "bg-gold/10 border-gold shadow-xs"
                        : "bg-white border-sand/70 hover:border-gold/40"
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-gold text-white flex items-center justify-center text-xs">
                        <Check size={12} />
                      </div>
                    )}
                    <h3 className="font-heading text-base text-charcoal font-medium mb-1">
                      {s.title}
                    </h3>
                    <p className="text-xs text-charcoal/70 leading-relaxed mb-2">
                      {s.desc}
                    </p>
                    <span className="text-[10px] text-gold-darker font-medium block">
                      e.g. {s.example}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 & 3 row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gold-darker mb-2">
                2. Primary Tradition / Ritual Background
              </label>
              <select
                value={selectedTradition}
                onChange={(e) => setSelectedTradition(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand text-xs sm:text-sm text-charcoal focus:outline-none focus:ring-1 focus:ring-gold"
              >
                {traditions.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gold-darker mb-2">
                3. Preferred Celebration Season
              </label>
              <select
                value={selectedSeason}
                onChange={(e) => setSelectedSeason(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand text-xs sm:text-sm text-charcoal focus:outline-none focus:ring-1 focus:ring-gold"
              >
                {seasons.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Instant Recommendation Summary Box */}
          <div className="p-4 sm:p-5 rounded-2xl bg-ivory border border-gold/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold text-vermilion uppercase tracking-wider block mb-1">
                Top Tailored Recommendations
              </span>
              <p className="text-xs sm:text-sm text-charcoal/80 font-medium">
                For a <span className="text-charcoal font-semibold">{selectedSetting}</span> celebration:
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {matchingDestinations.map((d) => (
                  <button
                    key={d.slug}
                    type="button"
                    onClick={() => onSelectDestination(d)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-sand hover:border-gold text-xs text-charcoal font-medium shadow-2xs hover:shadow-xs transition-all cursor-pointer"
                  >
                    <span>{d.name}</span>
                    <span className="text-[10px] text-charcoal/50">({d.state})</span>
                    <ArrowRight size={11} className="text-vermilion" />
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleApply}
              className="py-2.5 px-5 rounded-full bg-vermilion hover:bg-vermilion-dk text-white text-xs font-semibold shadow-xs hover:shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
            >
              <span>Filter Page to {selectedSetting}</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

