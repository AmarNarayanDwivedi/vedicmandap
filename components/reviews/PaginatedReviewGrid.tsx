"use client";

import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { LotusIcon } from "@/components/ui/icons";

export interface UnifiedReviewItem {
  id: string;
  name: string;
  location: string;
  subtitle: string;
  title: string;
  quote: string;
  date: string;
  rating: number;
  language: string;
}

interface PaginatedReviewGridProps {
  reviews: UnifiedReviewItem[];
  headingPrefix: string;
  headingHighlight: string;
  pageSize?: number;
}

type FilterTab = "all" | "english" | "regional";

export function PaginatedReviewGrid({
  reviews,
  headingPrefix,
  headingHighlight,
  pageSize = 4,
}: PaginatedReviewGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(false);

  const filteredReviews = useMemo(() => {
    if (activeFilter === "english") {
      return reviews.filter((r) => r.language === "English");
    }
    if (activeFilter === "regional") {
      return reviews.filter((r) => r.language !== "English");
    }
    return reviews;
  }, [reviews, activeFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredReviews.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visibleReviews = showAll
    ? filteredReviews
    : filteredReviews.slice((safePage - 1) * pageSize, safePage * pageSize);

  const avgRating = useMemo(() => {
    if (!reviews.length) return "4.9";
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(2);
  }, [reviews]);

  const handleFilterChange = (next: FilterTab) => {
    setActiveFilter(next);
    setPage(1);
    setShowAll(false);
  };

  return (
    <section className="rounded-3xl border border-[#DFD2BC] bg-white p-6 sm:p-8 lg:p-10 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <LotusIcon size={16} className="text-[#7A1E1A]" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#7A1E1A]">
              Family Reflections · {reviews.length} Stories
            </span>
          </div>
          <h2 className="font-heading font-normal text-2xl sm:text-3xl text-[#1F1D1A]">
            {headingPrefix}{" "}
            <span className="italic text-[#7A1E1A] font-normal">
              {headingHighlight}
            </span>
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FAF6EE] border border-[#DFD2BC] text-xs font-semibold text-[#1F1D1A] shrink-0 self-start sm:self-auto">
          <span className="text-[#B45309]">★★★★★</span>
          <span>
            {avgRating} / 5 ({reviews.length} reviews)
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "all", label: `All (${reviews.length})` },
              {
                id: "english",
                label: `English (${reviews.filter((r) => r.language === "English").length})`,
              },
              {
                id: "regional",
                label: `मराठी / हिन्दी / Regional (${reviews.filter((r) => r.language !== "English").length})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleFilterChange(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                activeFilter === tab.id
                  ? "bg-[#7A1E1A] text-white border-[#7A1E1A]"
                  : "bg-[#FAF6EE] text-[#1F1D1A] border-[#DFD2BC] hover:border-[#7A1E1A]/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filteredReviews.length > pageSize && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="text-xs font-semibold text-[#7A1E1A] hover:underline"
          >
            {showAll ? `Show ${pageSize} per page` : `View all ${filteredReviews.length}`}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleReviews.map((review) => (
          <article
            key={review.id}
            className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#DFD2BC] flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div
                  className="inline-flex items-center gap-1 text-[#B45309] text-xs font-semibold"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={13}
                      className={
                        idx < review.rating
                          ? "fill-[#B45309] text-[#B45309]"
                          : "text-[#D1C4AF]"
                      }
                    />
                  ))}
                  <span className="ml-1 text-[#1F1D1A]">{review.rating}★</span>
                </div>
                <span className="text-[11px] font-medium text-[#4A433B]">
                  {review.language} · {review.date}
                </span>
              </div>

              <h3 className="font-heading font-medium text-base text-[#1F1D1A] leading-snug">
                {review.title}
              </h3>

              <p className="text-sm text-[#2B2723] leading-relaxed font-body">
                &ldquo;{review.quote}&rdquo;
              </p>
            </div>

            <div className="pt-3 border-t border-[#DFD2BC] flex items-center justify-between gap-2">
              <div>
                <p className="font-heading font-medium text-sm text-[#1F1D1A]">
                  {review.name}
                </p>
                <p className="text-[11px] text-[#4A433B]">{review.subtitle}</p>
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7A1E1A] bg-white px-2.5 py-1 rounded-full border border-[#DFD2BC] shrink-0">
                {review.location}
              </span>
            </div>
          </article>
        ))}
      </div>

      {!showAll && totalPages > 1 && (
        <div className="flex items-center justify-between pt-2 border-t border-[#DFD2BC]/70">
          <span className="text-xs text-[#4A433B]">
            Showing {(safePage - 1) * pageSize + 1}–
            {Math.min(safePage * pageSize, filteredReviews.length)} of{" "}
            {filteredReviews.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border border-[#DFD2BC] bg-[#FAF6EE] text-[#1F1D1A] disabled:opacity-40"
            >
              <ChevronLeft size={14} />
              Prev
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border border-[#DFD2BC] bg-[#FAF6EE] text-[#1F1D1A] disabled:opacity-40"
            >
              Next
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
