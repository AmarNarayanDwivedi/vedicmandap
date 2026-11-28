"use client";

import { useState } from "react";
import type { Package } from "@/content/schemas/package";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { TiltCard } from "@/components/motion/TiltCard";

interface PackageCardProps {
  packageItem: Package;
  isPopular?: boolean;
}

export function PackageCard({ packageItem, isPopular = false }: PackageCardProps) {
  const [showAllInclusions, setShowAllInclusions] = useState(false);

  const waLink = buildWhatsAppLink({
    pageContext: "Packages",
    specificName: packageItem.name,
  });

  // Limit to 5 scannable lines by default per spec
  const displayedInclusions = showAllInclusions
    ? packageItem.included
    : packageItem.included.slice(0, 5);

  const hasExtraInclusions = packageItem.included.length > 5;

  return (
    <TiltCard maxTilt={3} className="h-full">
      <div
        className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 h-full ${isPopular
            ? "bg-[#FFFDF8] border-2 border-gold shadow-[0_12px_40px_rgba(176,141,79,0.18)] md:-translate-y-2 ring-1 ring-gold/20"
            : "bg-[#FFFDF8] border border-[#E8DFD3] hover:border-gold/60 hover:shadow-md"
          }`}
      >
        {/* Most Requested Badge */}
        {isPopular && (
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gold text-[#1F1D1A] text-[11px] font-semibold px-4 py-1 rounded-full uppercase tracking-widest flex items-center gap-1.5 shadow-sm border border-gold-light">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5z" />
            </svg>
            <span>Most Requested</span>
          </div>
        )}

        <div>
          {/* Header */}
          <div className="text-center pb-6 border-b border-[#EFE7D8]">
            <h3 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal mb-2">
              {packageItem.name}
            </h3>
            <p className="text-xs sm:text-sm text-charcoal/70 max-w-xs mx-auto leading-relaxed">
              {packageItem.bestFor}
            </p>

            <div className="mt-6 pt-2">
              {packageItem.priceVerified ? (
                <>
                  <span className="text-[11px] uppercase tracking-wider text-ink-muted font-medium block">
                    Starting from
                  </span>
                  <div className="flex items-baseline justify-center gap-1 mt-1">
                    <span className="font-heading font-normal text-4xl sm:text-5xl text-charcoal">
                      ₹{packageItem.startingPrice.amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <p className="text-[11px] text-ink-muted mt-1.5">
                    {packageItem.startingPrice.note || "Base ceremony investment"}
                  </p>
                </>
              ) : (
                <div className="py-2 px-4 rounded-xl bg-[#FAF6EE] border border-[#EFE7D8] inline-block">
                  <span className="text-xs sm:text-sm font-medium text-charcoal/85 block">
                    Starting investment shared on enquiry
                  </span>
                  <span className="text-[10px] text-ink-muted block mt-0.5">
                    Tailored to tradition, city &amp; ceremony scale
                  </span>
                </div>
              )}
            </div>

            {/* Service Specifications Pills */}
            {(packageItem.numberOfAcharyas || packageItem.duration || packageItem.muhuratScope) && (
              <div className="mt-5 p-3 rounded-2xl bg-[#FAF6EE] border border-[#EFE7D8] space-y-1.5 text-xs text-left">
                {packageItem.numberOfAcharyas && (
                  <div className="flex items-center gap-2 text-charcoal/85">
                    <span className="text-gold-dark font-medium">Acharyas:</span>
                    <span>{packageItem.numberOfAcharyas}</span>
                  </div>
                )}
                {packageItem.muhuratScope && (
                  <div className="flex items-center gap-2 text-charcoal/85">
                    <span className="text-gold-dark font-medium">Muhurat:</span>
                    <span className="truncate">{packageItem.muhuratScope}</span>
                  </div>
                )}
                {packageItem.duration && (
                  <div className="flex items-center gap-2 text-charcoal/85">
                    <span className="text-gold-dark font-medium">Duration:</span>
                    <span>{packageItem.duration}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Feature List (capped to 5 scannable lines) */}
          <div className="py-6">
            <p className="text-xs uppercase font-medium tracking-wider text-gold-dark mb-4">
              Key Inclusions
            </p>
            <ul className="space-y-3">
              {displayedInclusions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal/85 leading-normal">
                  <div className="w-4 h-4 rounded-full bg-gold/15 flex items-center justify-center shrink-0 mt-0.5 text-gold">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Samagri Highlights Box if available */}
            {packageItem.samagriScope && (
              <div className="mt-4 p-3 rounded-xl bg-amber-50/60 border border-amber-200/70 text-[11px] text-amber-950 text-left">
                <span className="font-semibold text-amber-900 block mb-0.5">Pooja Samagri:</span>
                <p className="leading-relaxed">{packageItem.samagriScope}</p>
              </div>
            )}

            {hasExtraInclusions && (
              <button
                type="button"
                onClick={() => setShowAllInclusions(!showAllInclusions)}
                className="mt-4 text-xs font-medium text-gold-dark hover:text-charcoal transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span>{showAllInclusions ? "Show fewer inclusions" : `View full inclusions (+${packageItem.included.length - 5} more)`}</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform duration-200 ${showAllInclusions ? "rotate-180" : ""}`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Button opens WhatsApp with package prefilled */}
        <div className="pt-4 border-t border-[#EFE7D8]">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-3.5 px-6 rounded-full text-sm font-medium transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer ${isPopular
                ? "bg-vermilion hover:bg-[#8F2420] text-white shadow-sm"
                : "bg-transparent border border-charcoal/25 hover:border-gold hover:text-gold text-charcoal"
              }`}
          >
            <span>Enquire for {packageItem.name.split(" ")[0]}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.51 3.58 1.38 5.07L2 22l4.93-1.36A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2Z" />
            </svg>
          </a>
        </div>
      </div>
    </TiltCard>
  );
}
