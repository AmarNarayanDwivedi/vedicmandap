"use client";

import React, { useState, useMemo } from "react";
import { AnimatePresence, m } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, CheckCircle2, MessageSquareHeart } from "lucide-react";
import { LotusIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/motion/Reveal";
import { motionTokens } from "@/lib/motion/tokens";

export interface FamilyReviewItem {
  initials: string;
  name: string;
  location: string;
  title: string;
  quote: string;
  date: string;
  rating?: number;
  serviceType?: string;
  language?: string;
  verified?: boolean;
}

interface StaticFamilyReviewsProps {
  locationName: string;
  reviews?: FamilyReviewItem[];
  subtitle?: string;
}

const DEFAULT_REVIEWS: FamilyReviewItem[] = [
  {
    initials: "SK",
    name: "Sneha & Aditya Kulkarni",
    location: "Baner, Pune",
    title: "Calm morning Lagna without rushing the Muhurat",
    quote:
      "Guruji reached our Baner hall at 8:15 AM sharp. He explained Saptapadi in simple Marathi and English so both our parents and college friends followed every step.",
    date: "Feb 2026",
    rating: 5,
    serviceType: "Shubh Vivah",
    language: "Bilingual",
    verified: false,
  },
  {
    initials: "RJ",
    name: "Rajeshwari Joshi",
    location: "Kothrud, Pune",
    title: "Sakharpuda and Muhurat guidance was very clear",
    quote:
      "We booked for our daughter's Sakharpuda first and also got the Kundali dates checked. Everything was straightforward and no extra dakshina was asked.",
    date: "Jan 2026",
    rating: 5,
    serviceType: "Engagement / Sakharpuda",
    language: "Marathi",
    verified: false,
  },
  {
    initials: "AV",
    name: "Amitabh Verma",
    location: "Wakad, Pune",
    title: "AC hall havan went smoothly without triggering alarms",
    quote:
      "Our banquet manager was strict about smoke, but Pandit ji brought dry mango wood and low-smoke samagri. Even with highway traffic outside, the ceremony stayed peaceful.",
    date: "Dec 2025",
    rating: 4,
    serviceType: "Shubh Vivah",
    language: "Hindi",
    verified: false,
  },
];

const REVIEWS_PER_PAGE = 4;

type FilterTab = "all" | "vivah" | "engagement" | "regional";

export function StaticFamilyReviews({ locationName, reviews, subtitle }: StaticFamilyReviewsProps) {
  const items = reviews && reviews.length > 0 ? reviews : DEFAULT_REVIEWS;
  const [filter, setFilter] = useState<FilterTab>("all");
  const [page, setPage] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const filteredItems = useMemo(() => {
    if (filter === "all") return items;
    if (filter === "vivah") {
      return items.filter((r) => !r.serviceType || /vivah|lagna/i.test(r.serviceType));
    }
    if (filter === "engagement") {
      return items.filter(
        (r) => r.serviceType && /engagement|sakharpuda|sagai|muhurat|haldi|griha/i.test(r.serviceType)
      );
    }
    // regional: Marathi / Hindi / Gujarati / Kannada / Bilingual
    return items.filter((r) => r.language && !/^english$/i.test(r.language));
  }, [items, filter]);

  const avgRating = useMemo(() => {
    const sum = items.reduce((acc, r) => acc + (r.rating ?? 5), 0);
    return (sum / items.length).toFixed(1);
  }, [items]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / REVIEWS_PER_PAGE));
  const safePage = Math.min(page, totalPages - 1);
  const visibleReviews = showAll
    ? filteredItems
    : filteredItems.slice(safePage * REVIEWS_PER_PAGE, safePage * REVIEWS_PER_PAGE + REVIEWS_PER_PAGE);

  const handleFilterChange = (next: FilterTab) => {
    setFilter(next);
    setPage(0);
    setShowAll(false);
  };

  const handlePrev = () => {
    setPage((prev) => (prev <= 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setPage((prev) => (prev >= totalPages - 1 ? 0 : prev + 1));
  };

  return (
    <section className="rounded-3xl border border-[#DFD2BC] bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
      <div className="w-full space-y-6">
        {/* Header Row with High-Contrast Summary */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#EFE7D8]">
            <div className="max-w-xl text-left">
              <div className="flex items-center gap-2 mb-2">
                <LotusIcon size={18} className="text-[#B45309]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A5B13]">
                  Community Trust
                </span>
              </div>
              <h2 className="font-heading font-normal text-2xl sm:text-3xl text-[#1F1D1A] tracking-tight">
                Words of Devotion from Families in {locationName}
              </h2>
              <p className="text-xs sm:text-sm text-[#3F3A34] mt-1.5 font-body leading-relaxed">
                {subtitle || `Reflections from families who celebrated weddings, engagements, and muhurats in ${locationName} with our Acharyas.`}
              </p>
            </div>

            {/* Rating Summary Pill */}
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#FAF6EE] border border-[#DFD2BC] shrink-0 self-start sm:self-auto">
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="font-heading text-xl font-bold text-[#1F1D1A]">{avgRating}</span>
                  <span className="text-amber-500 text-sm tracking-tight">★★★★★</span>
                </div>
                <span className="text-[11px] font-semibold text-[#4A433B] block">
                  {items.length} Local {items.length === 1 ? "Review" : "Reviews"}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Filter Pills (Shown when > 4 reviews exist) */}
        {items.length > 4 && (
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: `All (${items.length})` },
                { id: "vivah", label: "Shubh Vivah" },
                { id: "engagement", label: "Engagement, Muhurat & Poojas" },
                { id: "regional", label: "मराठी / हिन्दी / Multilingual" },
              ] as const
            ).map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleFilterChange(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                    isActive
                      ? "bg-[#7A1E1A] text-white border-[#7A1E1A]"
                      : "bg-[#FAF6EE] text-[#2B2723] border-[#DFD2BC] hover:border-[#B08D4F]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Scalable Review Grid */}
        <AnimatePresence mode="wait">
          <m.div
            key={`${filter}-${showAll ? "all" : safePage}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: motionTokens.duration.fast, ease: motionTokens.easing.easeOutExpo }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
          >
            {visibleReviews.map((r, i) => {
              const stars = Math.min(5, Math.max(1, r.rating ?? 5));
              const isFeatured =
                !showAll &&
                filter === "all" &&
                safePage === 0 &&
                i === 0 &&
                visibleReviews.length % 2 === 1;

              return (
                <article
                  key={`${r.name}-${r.date}-${i}`}
                  className={`p-5 sm:p-6 rounded-2xl bg-[#FFFDF8] border border-[#E2D5BE] shadow-2xs flex flex-col justify-between hover:shadow-md hover:border-[#B08D4F] transition-all duration-300 relative ${
                    isFeatured ? "md:col-span-2 bg-[#FAF6EE]/70" : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-amber-500 text-sm tracking-tight" aria-label={`${stars} out of 5 stars`}>
                          {"★".repeat(stars)}
                          <span className="text-[#D6C9B4]">{"★".repeat(5 - stars)}</span>
                        </span>

                        {r.verified ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#15803D] bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                            <CheckCircle2 size={11} />
                            Verified Booking
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4A433B] bg-[#FAF6EE] border border-[#DFD2BC] px-2 py-0.5 rounded-full">
                            <MessageSquareHeart size={11} className="text-[#9A5B13]" />
                            Family Feedback
                          </span>
                        )}

                        {r.serviceType && (
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#9A5B13] bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                            {r.serviceType}
                          </span>
                        )}
                      </div>
                      <Quote size={18} className="text-[#B08D4F]/40 shrink-0" aria-hidden="true" />
                    </div>

                    <h3
                      className={`font-heading text-[#7A1E1A] font-medium leading-snug mb-2 ${
                        isFeatured ? "text-lg sm:text-xl" : "text-base sm:text-lg"
                      }`}
                    >
                      &ldquo;{r.title}&rdquo;
                    </h3>

                    <blockquote className="text-xs sm:text-sm text-[#2B2723] leading-relaxed font-body mb-5">
                      {r.quote}
                    </blockquote>
                  </div>

                  <div className="flex items-center justify-between pt-3.5 border-t border-[#E8DFD3] text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#7A1E1A] text-white font-heading font-semibold flex items-center justify-center text-xs shrink-0">
                        {r.initials}
                      </div>
                      <div>
                        <span className="font-semibold text-[#1F1D1A] block">{r.name}</span>
                        <span className="text-[11px] font-medium text-[#4A433B]">
                          {r.location}
                          {r.language ? ` · ${r.language}` : ""}
                        </span>
                      </div>
                    </div>

                    <span className="text-[11px] font-medium text-[#5C5349] shrink-0">{r.date}</span>
                  </div>
                </article>
              );
            })}
          </m.div>
        </AnimatePresence>

        {/* Pagination & Show All Controls */}
        {filteredItems.length > REVIEWS_PER_PAGE && (
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#EFE7D8]">
            {!showAll ? (
              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous reviews"
                  className="w-9 h-9 rounded-full border border-[#DFD2BC] bg-[#FAF6EE] hover:bg-white text-[#1F1D1A] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-xs font-semibold text-[#3F3A34] px-2">
                  Page {safePage + 1} of {totalPages}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next reviews"
                  className="w-9 h-9 rounded-full border border-[#DFD2BC] bg-[#FAF6EE] hover:bg-white text-[#1F1D1A] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            ) : (
              <span className="text-xs font-medium text-[#4A433B] pt-2">
                Showing all {filteredItems.length} reviews
              </span>
            )}

            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="mt-2 px-4 py-2 rounded-full border border-[#DFD2BC] bg-[#FAF6EE] hover:bg-[#EFE7D8] text-xs font-semibold text-[#7A1E1A] transition-colors cursor-pointer"
            >
              {showAll ? "Show Paginated View" : `View All ${filteredItems.length} Reviews`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
