"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { Check, Phone, ChevronDown, ChevronUp } from "lucide-react";
import { motionTokens } from "@/lib/motion/tokens";

export interface PackageTier {
  id: "basic" | "standard" | "premium";
  name: string;
  badge?: string;
  isPopular?: boolean;
  price: string;
  originalPrice: string;
  savings: string;
  subtitle: string;
  duration: string;
  pandits: string;
  primaryHighlights: string[];
  features: string[];
}

interface LocationHeroPackagesProps {
  locationName: string;
  locationState?: string;
  whatsappNumber: string;
  packages?: PackageTier[];
  poojaTitle?: string;
  step3Label?: string;
  samagriTitle?: string;
  samagriDescription?: string;
  muhuratTitle?: string;
  muhuratDescription?: string;
  muhuratButtonText?: string;
}

const PACKAGES: PackageTier[] = [
  {
    id: "basic",
    name: "Basic",
    badge: "ESSENTIAL VIDHI",
    price: "₹11,000",
    originalPrice: "₹12,500",
    savings: "Save ₹1,500 (10% Off)",
    subtitle: "Recommended for intimate home weddings & registered marriage rites",
    duration: "2 - 2.5 Hours",
    pandits: "1 Senior Vedic Pandit",
    primaryHighlights: [
      "1 Senior Vedic Pandit",
      "Essential Vivah Vidhi",
      "Ganesh & Mandap Pujan",
      "Free Muhurat Consultation",
    ],
    features: [
      "1 Senior Gurukul-Trained Vedic Pandit",
      "Essential Vivah Vidhi & Sankalp",
      "Ganesh & Mandap Pujan",
      "Kanyadaan & Hastamelap Vidhi",
      "Core Vivah Homa with Agni Sakshi",
      "Saptapadi (Seven Vows) with Meaning",
      "Mangalsutra & Sindoor Daan",
      "Free Shubh Muhurat Consultation",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    badge: "MOST POPULAR",
    isPopular: true,
    price: "₹15,000",
    originalPrice: "₹17,000",
    savings: "Save ₹2,000 (12% Off)",
    subtitle: "Recommended for traditional family & hall weddings",
    duration: "3 - 3.5 Hours",
    pandits: "2 Initiated Vedic Pandits",
    primaryHighlights: [
      "All Basic features",
      "Premium Samagri",
      "Extended Ceremony",
      "Family Blessings",
    ],
    features: [
      "2 Senior Initiated Vedic Pandits",
      "Complete Shastric Vivah Vidhi with Shloka Explanation",
      "Comprehensive Ganesh, Gauri & Mandap Pujan",
      "Full Kanyadaan, Hastamelap & Granthisthan",
      "Extended Vivah Homa with Agni Pradakshina",
      "Saptapadi with Meaning Explained in Marathi/Hindi/English",
      "Mangalsutra, Sindoor Daan & Laja Homa",
      "Complete Pure Samagri (Desi Ghee, Herbs, Mango Wood)",
      "Shubh Muhurat & Lagna Kundali Matching Included",
      "Parents & Family Ashirwad Sanskar",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    badge: "VVIP EXPERIENCE",
    price: "₹21,000",
    originalPrice: "₹25,000",
    savings: "Save ₹4,000 (16% Off)",
    subtitle: "Recommended for grand banquet, resort & destination weddings",
    duration: "4 - 4.5 Hours",
    pandits: "Team of 3 Senior Acharyas",
    primaryHighlights: [
      "Team of 3 Acharyas",
      "Grand Shastric Vivah",
      "Complete VVIP Samagri",
      "Kundali Matching & Horoscopes",
    ],
    features: [
      "Team of 3 Senior Acharyas (Mukhya & Sahayak Pandits)",
      "Grand Shastric Vivah Vidhi with Veda Mantra Recitation",
      "Pre-Wedding Sthapana, Graha Shanti & Mandap Rites",
      "Royal Kanyadaan, Hastamelap & Granthisthan",
      "Grand Vivah Homa with Navagraha Ahutis & Agni Pradakshina",
      "Saptapadi Detailed Bhashya in Marathi/Hindi/English",
      "Mangalsutra, Sindoor Daan, Laja Homa & Ashmarohana",
      "Complete VVIP Samagri Provided by Us",
      "Detailed Lagna Kundali Matching & Horoscopes",
      "Extended Family & Gotra Ashirwad Sanskar",
    ],
  },
];

export function LocationHeroPackages({
  locationName,
  whatsappNumber,
  packages,
  poojaTitle = "Shubh Vivah",
  step3Label = "Pandit Visits Your Home 🏠",
  samagriTitle = "100% Pure Vedic Samagri Provided by Us",
  samagriDescription = "Desi Cow Ghee, Dry Fruits, Navadhanya, Sacred Havan Herbs, Haldi-Kumkum, Roli, Akshata & Dried Mango Wood are brought by our Acharya. You only need to arrange fresh flowers and fruits.",
  muhuratTitle = "Don't Have Your Shubh Muhurat Yet?",
  muhuratDescription = "Our senior Acharya calculates your auspicious wedding lagna free of charge.",
  muhuratButtonText = "Get Free Muhurat →",
}: LocationHeroPackagesProps) {
  const [selectedTier, setSelectedTier] = useState<"basic" | "standard" | "premium">("standard");
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  const activePackages = packages && packages.length > 0 ? packages : PACKAGES;
  const currentPkg = activePackages.find((p) => p.id === selectedTier) || activePackages[1] || activePackages[0];

  const buildWhatsAppUrl = (pkgName: string, price: string) => {
    const text = `Namaste Pandit Ji, I am looking to book the ${pkgName} ${poojaTitle} Package (${price}) in ${locationName}. Please confirm Acharya availability and auspicious muhurat timings.`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="w-full space-y-6">
      {/* 3-Step Progress Bar (Matches Image 3) */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-[#E8DFD3] shadow-xs">
        <div className="flex items-center justify-between text-xs sm:text-sm">
          {/* Step 1 */}
          <div className="flex items-center gap-2 font-semibold text-charcoal">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#D97706] text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-2xs">
              1
            </span>
            <span>Choose Package</span>
          </div>

          <span className="text-charcoal/40 text-xs sm:text-sm">→</span>

          {/* Step 2 */}
          <div className="flex items-center gap-2 text-charcoal/60">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#F3EFE6] text-charcoal/70 flex items-center justify-center text-xs font-semibold shrink-0">
              2
            </span>
            <span>Book on WhatsApp</span>
          </div>

          <span className="text-charcoal/40 text-xs sm:text-sm">→</span>

          {/* Step 3 */}
          <div className="flex items-center gap-2 text-charcoal/60">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#F3EFE6] text-charcoal/70 flex items-center justify-center text-xs font-semibold shrink-0">
              3
            </span>
            <span>{step3Label}</span>
          </div>
        </div>
      </div>

      {/* Main Packages Card (Matches Image 3) */}
      <div className="rounded-3xl bg-white border border-[#E8DFD3] p-6 sm:p-8 shadow-xs space-y-5">
        {/* Header Row: Packages & 10% OFF Today Badge */}
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl sm:text-3xl text-[#7A1E1A] font-bold tracking-tight">
            Packages
          </h2>
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold tracking-wide">
            10% OFF Today
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#F8F5EE] border border-[#EBE3D5] relative mt-2">
          {activePackages.map((pkg) => {
            const isActive = selectedTier === pkg.id;
            return (
              <div key={pkg.id} className="relative">
                {pkg.isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#D97706] text-[10px] font-bold text-white uppercase tracking-wider shadow-2xs z-20 whitespace-nowrap">
                    ⭐ Popular
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedTier(pkg.id)}
                  className={`relative w-full py-2.5 px-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer text-center z-10 ${isActive
                    ? "text-charcoal"
                    : "text-charcoal/70 hover:text-charcoal"
                    }`}
                >
                  {isActive && (
                    <m.span
                      layoutId="location-package-active-tab"
                      transition={{ type: "spring", ...motionTokens.spring.stiff }}
                      className="absolute inset-0 rounded-xl bg-white shadow-xs border border-[#D8CABE] -z-10"
                    />
                  )}
                  {pkg.name}
                </button>
              </div>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <m.div
            key={currentPkg.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: motionTokens.duration.fast, ease: motionTokens.easing.easeOutExpo }}
            className="space-y-5"
          >
            {/* Active Package Highlight Box (Matches Image 3) */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FFF9EE] border border-[#F3E5CA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#D97706] flex items-center gap-1">
                  ★ {currentPkg.badge || "MOST POPULAR"}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-heading text-3xl sm:text-4xl font-extrabold text-[#D97706] tracking-tight">
                    {currentPkg.price}
                  </span>
                  <span className="text-xs sm:text-sm text-charcoal/40 line-through">
                    {currentPkg.originalPrice}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-charcoal/70 font-medium">
                  ⏱ {currentPkg.duration} · 👥 {currentPkg.pandits}
                </p>
              </div>

              {/* Direct Package Book Button */}
              <div className="shrink-0">
                <Link
                  href={buildWhatsAppUrl(currentPkg.name, currentPkg.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-5 sm:px-6 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-xs sm:text-sm transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Phone size={15} className="fill-current" />
                  <span>Book {currentPkg.name}</span>
                </Link>
              </div>
            </div>

            {/* What's Included Section (Matches Image 3 2x2 Grid) */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-charcoal/60">
                  — WHAT&apos;S INCLUDED
                </span>
              </div>

              {/* 4 Inclusions 2x2 Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentPkg.primaryHighlights.map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-[#FFFDF8] border border-[#F0E6D8] flex items-center gap-2.5 text-xs sm:text-sm font-medium text-charcoal/85 leading-snug"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#FFEDD5] text-[#D97706] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Optional Expand for all detailed items */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowAllFeatures(!showAllFeatures)}
                  className="text-xs text-[#D97706] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>{showAllFeatures ? "Hide detailed ritual breakdown" : `View all ${currentPkg.features.length} ceremony rituals & samagri`}</span>
                  {showAllFeatures ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>

                <AnimatePresence initial={false}>
                  {showAllFeatures && (
                    <m.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: motionTokens.duration.fast, ease: motionTokens.easing.easeOutExpo }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#F0E6D8]">
                        {currentPkg.features.map((item, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-charcoal/80">
                            <Check className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </m.div>
        </AnimatePresence>
      </div>

      {/* 100% Pure Vedic Samagri Provided by Us Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF8] border border-[#F3E5CA] flex items-start gap-3.5 shadow-2xs">
        <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#D97706] flex items-center justify-center shrink-0 mt-0.5">
          <Check className="w-5 h-5 stroke-[2.5]" />
        </div>
        <div className="space-y-1">
          <h4 className="font-heading text-sm sm:text-base font-bold text-[#7A1E1A]">
            {samagriTitle}
          </h4>
          <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed font-body">
            {samagriDescription}
          </p>
        </div>
      </div>

      {/* Don't Have Your Shubh Muhurat Yet? Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-[#E2D5BE] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 shadow-2xs">
        <div className="space-y-1">
          <h4 className="font-heading text-sm sm:text-base font-bold text-charcoal">
            {muhuratTitle}
          </h4>
          <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed font-body">
            {muhuratDescription}
          </p>
        </div>
        <Link
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Namaste, I need guidance regarding ${poojaTitle} and Shubh Muhurat in ${locationName}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 px-4 rounded-xl bg-[#7A1E1A] hover:bg-[#601714] text-white text-xs font-semibold whitespace-nowrap self-start sm:self-auto transition-colors"
        >
          {muhuratButtonText}
        </Link>
      </div>
    </div>
  );
}
