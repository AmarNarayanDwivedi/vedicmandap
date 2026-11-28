"use client";

import { useState } from "react";
import { Check, Sparkles, HelpCircle, ArrowRight, ShieldCheck, User, Clock, Flame, BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { WEDDING_PACKAGES, PackageDefinition } from "@/lib/packages-config";
import { PackageComparisonTable } from "./PackageComparisonTable";
import { PackageRecommendationQuiz } from "./PackageRecommendationQuiz";
import { PackageAddOnSelector } from "./PackageAddOnSelector";
import { LocationBookingEnquiryModal } from "./LocationBookingEnquiryModal";
import { MobileStickyEnquiryBar } from "./MobileStickyEnquiryBar";

interface LocationPackageSectionProps {
  locationName: string;
}

export function LocationPackageSection({ locationName }: LocationPackageSectionProps) {
  const [activeTab, setActiveTab] = useState<"cards" | "compare" | "recommend" | "addons">("cards");
  const [selectedPackage, setSelectedPackage] = useState<PackageDefinition>(WEDDING_PACKAGES[1]);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [expandedDetailsPkgId, setExpandedDetailsPkgId] = useState<string | null>(null);

  const toggleDetails = (pkgId: string) => {
    setExpandedDetailsPkgId((prev) => (prev === pkgId ? null : pkgId));
  };

  const handleOpenEnquiryForPkg = (pkg: PackageDefinition) => {
    setSelectedPackage(pkg);
    setIsEnquiryModalOpen(true);
  };

  const handleRecommendedPackageSelected = (pkg: PackageDefinition, selectedRituals: string[]) => {
    setSelectedPackage(pkg);
    setIsEnquiryModalOpen(true);
  };

  const handleToggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  return (
    <section id="packages-section" className="py-14 sm:py-20 bg-shade-sand/30 border-t border-[#E2D5BE]/70 relative">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-sand/80">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 text-gold-darker text-[11px] font-semibold uppercase tracking-wider mb-2">
              <Sparkles size={12} className="text-gold" />
              <span>Transparent Pricing &amp; Inclusions · {locationName}</span>
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-4xl md:text-5xl text-charcoal tracking-tight leading-[1.15]">
              Vedic Wedding Packages in <span className="font-serif italic text-vermilion">{locationName}</span>
            </h2>
            <p className="text-xs sm:text-sm text-charcoal/70 mt-2 font-body max-w-2xl leading-relaxed">
              Exhaustive service breakdown: initiated Acharyas, consecrated copper havan samagri, certified Shastric muhurat calculations, and bilingual vow explanations.
            </p>
          </div>

          {/* Interactive Navigation Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-warm-white p-1.5 rounded-2xl border border-sand/80 shadow-2xs">
            <button
              type="button"
              onClick={() => setActiveTab("cards")}
              className={`py-2 px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "cards"
                  ? "bg-charcoal text-white shadow-xs"
                  : "text-charcoal/70 hover:text-charcoal hover:bg-sand/40"
              }`}
            >
              Packages (3)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("compare")}
              className={`py-2 px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "compare"
                  ? "bg-charcoal text-white shadow-xs"
                  : "text-charcoal/70 hover:text-charcoal hover:bg-sand/40"
              }`}
            >
              Compare Specifications
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("recommend")}
              className={`py-2 px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "recommend"
                  ? "bg-charcoal text-white shadow-xs"
                  : "text-charcoal/70 hover:text-charcoal hover:bg-sand/40"
              }`}
            >
              Ceremony Matcher
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("addons")}
              className={`py-2 px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "addons"
                  ? "bg-charcoal text-white shadow-xs"
                  : "text-charcoal/70 hover:text-charcoal hover:bg-sand/40"
              }`}
            >
              Customise Add-Ons
            </button>
          </div>
        </div>

        {/* Tab 1: 3 Editorial Package Cards with Exhaustive Specifications */}
        {activeTab === "cards" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
              {WEDDING_PACKAGES.map((pkg) => {
                const isSelected = selectedPackage.id === pkg.id;
                const isPopular = pkg.id === "wedding-and-muhurat";
                const isExpanded = expandedDetailsPkgId === pkg.id;

                return (
                  <article
                    key={pkg.id}
                    className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                      isPopular
                        ? "bg-warm-white border-2 border-gold shadow-lg ring-4 ring-gold/10"
                        : "bg-warm-white border border-sand/90 shadow-2xs hover:border-gold/60 hover:shadow-md"
                    }`}
                  >
                    {/* Top Badge */}
                    <div className="flex items-center justify-between mb-3.5">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase ${
                          isPopular
                            ? "bg-vermilion text-white shadow-2xs"
                            : "bg-gold/10 text-gold-darker"
                        }`}
                      >
                        {pkg.badge || "Verified Package"}
                      </span>
                      <span className="text-[11px] text-charcoal/50 font-medium">
                        {locationName}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-heading font-medium text-2xl text-charcoal">
                          {pkg.name}
                        </h3>
                        <p className="text-xs text-charcoal/70 mt-1 leading-relaxed font-body">
                          {pkg.bestFor}
                        </p>
                      </div>

                      {/* Pricing */}
                      <div className="py-3 border-y border-sand/70">
                        <span className="text-[11px] uppercase tracking-wider text-charcoal/50 font-medium block">
                          Starting Investment
                        </span>
                        <div className="flex items-baseline gap-1.5 mt-0.5">
                          <span className="font-heading text-3xl sm:text-4xl font-normal text-vermilion">
                            {pkg.startingPriceFormatted}
                          </span>
                          <span className="text-xs text-charcoal/65 font-medium">
                            / starting from*
                          </span>
                        </div>
                        <span className="text-[11px] text-charcoal/60 mt-1 block italic font-body">
                          {pkg.travelNote}
                        </span>
                      </div>

                      {/* Service Specifications Pills */}
                      <div className="p-3 rounded-2xl bg-shade-sand/40 border border-sand/60 space-y-2 text-xs font-body">
                        <div className="flex items-center gap-2 text-charcoal/85">
                          <User size={13} className="text-gold-darker shrink-0" />
                          <span className="font-medium">{pkg.numberOfAcharyas}</span>
                        </div>
                        <div className="flex items-center gap-2 text-charcoal/85">
                          <Sparkles size={13} className="text-gold shrink-0" />
                          <span className="truncate">{pkg.muhuratScope}</span>
                        </div>
                        <div className="flex items-center gap-2 text-charcoal/85">
                          <Clock size={13} className="text-gold shrink-0" />
                          <span>{pkg.duration}</span>
                        </div>
                      </div>

                      {/* Confirmed Inclusions Checklist */}
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/70 block mb-2">
                          Confirmed Inclusions:
                        </span>
                        <ul className="space-y-1.5">
                          {pkg.inclusions.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs text-charcoal/85 font-body">
                              <div className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-200">
                                <Check size={10} strokeWidth={3} />
                              </div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Samagri Highlights Box */}
                      <div className="p-3.5 rounded-xl bg-amber-50/50 border border-amber-200/70 space-y-1.5 text-[11px] text-amber-950 font-body">
                        <div className="flex items-center gap-1.5 font-semibold text-amber-900">
                          <Flame size={12} className="text-amber-700" />
                          <span>Pooja Samagri Scope:</span>
                        </div>
                        <p className="leading-relaxed">
                          {pkg.samagriScope}
                        </p>
                        <p className="text-amber-800/80 italic text-[10px]">
                          {pkg.samagriNote}
                        </p>
                      </div>

                      {/* Expandable Ritual Details Toggle */}
                      <div>
                        <button
                          type="button"
                          onClick={() => toggleDetails(pkg.id)}
                          className="w-full py-1.5 px-2 rounded-lg bg-ivory text-[11px] font-medium text-gold-darker hover:text-charcoal transition-colors flex items-center justify-between border border-sand cursor-pointer"
                        >
                          <span>
                            {isExpanded ? "Hide Detailed Ritual Steps" : "View Detailed Ritual Sequence"}
                          </span>
                          {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                        </button>

                        {isExpanded && (
                          <div className="mt-2.5 p-3 rounded-xl bg-ivory border border-sand space-y-1 text-[11px] text-charcoal/80 font-body animate-fadeIn">
                            <span className="font-semibold text-charcoal block mb-1">
                              Ritual Sequence &amp; Mantras:
                            </span>
                            <ul className="space-y-1 pl-1">
                              {pkg.ritualHighlights.map((r, i) => (
                                <li key={r} className="flex items-start gap-1.5">
                                  <span className="text-gold-darker font-mono font-medium text-[10px]">{i + 1}.</span>
                                  <span>{r}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="mt-2 pt-2 border-t border-sand/60 flex items-center justify-between text-[10px] text-charcoal/60">
                              <span>Languages: {pkg.languages.join(", ")}</span>
                              {pkg.dossierIncluded && <span className="text-emerald-700 font-medium">Dossier Included</span>}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="mt-6 pt-4 border-t border-sand/60 space-y-2">
                      <button
                        type="button"
                        onClick={() => handleOpenEnquiryForPkg(pkg)}
                        className={`w-full py-3 px-4 rounded-2xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs ${
                          isPopular
                            ? "bg-vermilion hover:bg-[#8F2420] text-white"
                            : "bg-ivory hover:bg-gold/15 text-charcoal border border-sand hover:border-gold/40"
                        }`}
                      >
                        <WhatsAppIcon size={15} color={isPopular ? "#FFFFFF" : "#1FA463"} />
                        <span>Enquire for {pkg.name}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPackage(pkg);
                          setActiveTab("compare");
                        }}
                        className="w-full text-center text-[11px] text-charcoal/60 hover:text-vermilion transition-colors cursor-pointer"
                      >
                        Compare with other packages &rarr;
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Location Notice Banner */}
            <div className="p-4 sm:p-5 rounded-2xl bg-warm-white border border-sand/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <HelpCircle size={16} className="text-gold shrink-0" />
                <p className="text-xs text-charcoal/75 font-body">
                  <strong>Important Location Note:</strong> Travel and pooja samagri arrangements may vary depending on the location in {locationName}. Please confirm the final details with our team.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("recommend")}
                className="text-xs font-semibold text-vermilion hover:underline shrink-0 text-left cursor-pointer"
              >
                Not sure which package? Try Ceremony Matcher &rarr;
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Comparison Table */}
        {activeTab === "compare" && (
          <div className="space-y-6">
            <PackageComparisonTable
              selectedPackageId={selectedPackage.id}
              onSelectPackage={(pkg) => handleOpenEnquiryForPkg(pkg)}
            />
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setActiveTab("cards")}
                className="text-xs font-semibold text-charcoal hover:text-vermilion underline cursor-pointer"
              >
                &larr; Back to Package Cards
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Recommendation Quiz */}
        {activeTab === "recommend" && (
          <div className="space-y-6">
            <PackageRecommendationQuiz
              locationName={locationName}
              onSelectRecommendedPackage={handleRecommendedPackageSelected}
            />
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setActiveTab("cards")}
                className="text-xs font-semibold text-charcoal hover:text-vermilion underline cursor-pointer"
              >
                &larr; Back to Package Cards
              </button>
            </div>
          </div>
        )}

        {/* Tab 4: Add-on Selector */}
        {activeTab === "addons" && (
          <div className="space-y-6">
            <PackageAddOnSelector
              selectedAddOnIds={selectedAddOnIds}
              onToggleAddOn={handleToggleAddOn}
              locationName={locationName}
            />
            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={() => setActiveTab("cards")}
                className="text-xs font-semibold text-charcoal hover:text-vermilion underline cursor-pointer"
              >
                &larr; Back to Package Cards
              </button>

              <button
                type="button"
                onClick={() => setIsEnquiryModalOpen(true)}
                className="py-2.5 px-5 rounded-full bg-vermilion hover:bg-[#8F2420] text-white text-xs font-semibold transition-all shadow-xs cursor-pointer"
              >
                Continue with {selectedAddOnIds.length} Selected Add-On{selectedAddOnIds.length === 1 ? "" : "s"} &rarr;
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Booking Enquiry Modal */}
      <LocationBookingEnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
        locationName={locationName}
        defaultPackageId={selectedPackage.id}
        defaultSelectedAddOns={selectedAddOnIds}
      />

      {/* Mobile Sticky Enquiry Bar */}
      <MobileStickyEnquiryBar
        selectedPackage={selectedPackage}
        locationName={locationName}
        onOpenEnquiry={() => setIsEnquiryModalOpen(true)}
      />
    </section>
  );
}
