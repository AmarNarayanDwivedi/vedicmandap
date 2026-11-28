"use client";

import { useState } from "react";
import type { Package } from "@/content/schemas/package";
import { PackageCard } from "@/components/content/PackageCard";
import { PackageComparisonModal } from "@/components/content/PackageComparisonModal";

interface PackagesSectionProps {
  packages: Package[];
  disclaimer?: string;
}

export function PackagesSection({ packages, disclaimer }: PackagesSectionProps) {
  const [comparisonOpen, setComparisonOpen] = useState(false);

  return (
    <div>
      {/* 3 Package Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {packages.map((pkg) => (
          <PackageCard
            key={pkg.id}
            packageItem={pkg}
            isPopular={pkg.id === "complete-vedic"}
          />
        ))}
      </div>

      {/* Compare Packages Trigger & Disclaimer */}
      <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center">
        <button
          type="button"
          onClick={() => setComparisonOpen(true)}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-gold/60 bg-[#FFFDF8] hover:border-gold hover:bg-gold/10 text-charcoal text-xs sm:text-sm font-medium transition-all shadow-2xs cursor-pointer"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold">
            <line x1="8" y1="6" x2="21" y2="6" />
            <line x1="8" y1="12" x2="21" y2="12" />
            <line x1="8" y1="18" x2="21" y2="18" />
            <line x1="3" y1="6" x2="3.01" y2="6" />
            <line x1="3" y1="12" x2="3.01" y2="12" />
            <line x1="3" y1="18" x2="3.01" y2="18" />
          </svg>
          <span>Compare All Packages &amp; Inclusions</span>
        </button>

        {disclaimer && (
          <p className="text-xs text-ink-muted max-w-xl italic leading-relaxed">
            {disclaimer}
          </p>
        )}
      </div>

      {/* Package Comparison Modal */}
      <PackageComparisonModal
        isOpen={comparisonOpen}
        onClose={() => setComparisonOpen(false)}
      />
    </div>
  );
}

