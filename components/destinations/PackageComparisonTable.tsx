"use client";

import { Check, Minus, HelpCircle, User, Sparkles, Clock, BookOpen } from "lucide-react";
import { COMPARISON_CRITERIA, WEDDING_PACKAGES, PackageDefinition } from "@/lib/packages-config";

interface PackageComparisonTableProps {
  onSelectPackage?: (pkg: PackageDefinition) => void;
  selectedPackageId?: string;
}

export function PackageComparisonTable({
  onSelectPackage,
  selectedPackageId = "wedding-and-muhurat",
}: PackageComparisonTableProps) {
  return (
    <div className="rounded-3xl bg-warm-white border border-sand/80 overflow-hidden shadow-xs">
      {/* Table Header Intro */}
      <div className="p-6 sm:p-8 bg-shade-sand/40 border-b border-sand/70 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark block mb-1">
            Exhaustive Service Specification
          </span>
          <h3 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
            Detailed Comparison: <span className="font-serif italic text-vermilion">Acharyas, Samagri &amp; Muhurat</span>
          </h3>
        </div>
        <p className="text-xs text-charcoal/70 max-w-md font-body leading-relaxed">
          Clear, honest breakdown across all service dimensions. Travel and pooja samagri arrangements vary depending on the venue location.
        </p>
      </div>

      {/* Responsive Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[720px]">
          <thead>
            <tr className="border-b border-sand bg-ivory/50">
              <th className="py-5 px-6 font-heading font-medium text-charcoal text-base w-2/5">
                Service Dimension &amp; Inclusions
              </th>
              {WEDDING_PACKAGES.map((pkg) => {
                const isSelected = selectedPackageId === pkg.id;
                return (
                  <th
                    key={pkg.id}
                    className={`py-5 px-5 text-center transition-colors w-1/5 ${
                      isSelected ? "bg-gold/10" : ""
                    }`}
                  >
                    <span className="block text-[11px] font-semibold text-gold-dark uppercase tracking-wider mb-1">
                      {pkg.badge || "Package"}
                    </span>
                    <span className="font-heading text-lg font-medium text-charcoal block leading-tight">
                      {pkg.name}
                    </span>
                    <span className="text-sm font-semibold text-vermilion mt-1 block">
                      Starting from {pkg.startingPriceFormatted}
                    </span>
                    {onSelectPackage && (
                      <button
                        type="button"
                        onClick={() => onSelectPackage(pkg)}
                        className={`mt-3 py-1.5 px-3.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? "bg-vermilion text-white shadow-xs"
                            : "bg-warm-white text-charcoal border border-sand hover:border-gold hover:text-gold-dark"
                        }`}
                      >
                        {isSelected ? "Selected" : "Select"}
                      </button>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-sand/60 text-xs sm:text-sm font-body">
            {COMPARISON_CRITERIA.map((criterion, idx) => (
              <tr
                key={criterion.label}
                className={idx % 2 === 0 ? "bg-warm-white" : "bg-shade-sand/20"}
              >
                <td className="py-4 px-6">
                  <span className="font-medium text-charcoal block text-sm">
                    {criterion.label}
                  </span>
                  <span className="text-[11px] text-charcoal/65 mt-0.5 block leading-normal">
                    {criterion.description}
                  </span>
                </td>

                {/* Essentials */}
                <td
                  className={`py-4 px-4 text-center align-middle ${
                    selectedPackageId === "wedding-essentials" ? "bg-gold/5" : ""
                  }`}
                >
                  <CriterionStatusValue value={criterion.essentials} />
                </td>

                {/* Wedding & Muhurat */}
                <td
                  className={`py-4 px-4 text-center align-middle ${
                    selectedPackageId === "wedding-and-muhurat" ? "bg-gold/5" : ""
                  }`}
                >
                  <CriterionStatusValue value={criterion.muhurat} />
                </td>

                {/* Complete Wedding Rituals */}
                <td
                  className={`py-4 px-4 text-center align-middle ${
                    selectedPackageId === "complete-wedding-rituals" ? "bg-gold/5" : ""
                  }`}
                >
                  <CriterionStatusValue value={criterion.complete} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footnote Bar */}
      <div className="p-4 sm:p-5 bg-ivory border-t border-sand/70 text-[11px] text-charcoal/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <HelpCircle size={14} className="text-gold shrink-0" />
          <span>
            *Travel and pooja samagri arrangements may vary depending on the location. Please confirm the final details with our team.
          </span>
        </div>
        <span className="text-charcoal/60 font-medium shrink-0">
          Manual confirmation by senior concierge team.
        </span>
      </div>
    </div>
  );
}

function CriterionStatusValue({ value }: { value: string }) {
  if (value === "Included") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
        <Check size={12} strokeWidth={2.5} />
        <span>Included</span>
      </span>
    );
  }

  if (value === "Turnkey Samagri Included" || value === "Samagri for Both Ceremonies" || value === "All-Inclusive Multi-Milestone Samagri") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-900 text-xs font-medium border border-emerald-200">
        <Check size={11} strokeWidth={2.5} className="text-emerald-700" />
        <span className="leading-tight">{value}</span>
      </span>
    );
  }

  if (value.includes("Acharya")) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-semibold border border-amber-200">
        <User size={11} className="text-gold-darker" />
        <span>{value}</span>
      </span>
    );
  }

  if (value.includes("Muhurat") || value.includes("Astrological")) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-50 text-purple-900 text-xs font-medium border border-purple-200">
        <Sparkles size={11} className="text-purple-600" />
        <span className="leading-tight">{value}</span>
      </span>
    );
  }

  if (value.startsWith("Included (1 Dedicated")) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-semibold border border-emerald-200">
        <Check size={12} strokeWidth={2.5} />
        <span>1 Dedicated Ceremony</span>
      </span>
    );
  }

  if (value.startsWith("Included (Ashta")) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-semibold border border-emerald-200">
        <Check size={12} strokeWidth={2.5} />
        <span>Ashta Kuta Analysis</span>
      </span>
    );
  }

  if (value === "Optional Add-on") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sand/40 text-charcoal/65 text-[11px] font-medium">
        <Minus size={11} />
        <span>Optional</span>
      </span>
    );
  }

  if (value.includes("Hours") || value.includes("Multi-Day")) {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-charcoal/80 font-medium">
        <Clock size={11} className="text-gold" />
        <span>{value}</span>
      </span>
    );
  }

  return (
    <span className="text-xs text-charcoal/75 font-medium leading-snug block">
      {value}
    </span>
  );
}
