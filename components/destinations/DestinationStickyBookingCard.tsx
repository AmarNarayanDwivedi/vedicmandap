"use client";

import React from "react";
import Link from "next/link";
import { m } from "motion/react";
import { Zap, Clock, Phone } from "lucide-react";
import { motionTokens } from "@/lib/motion/tokens";

interface DestinationStickyBookingCardProps {
  locationName: string;
  whatsappNumber: string;
  packageName?: string;
  packagePrice?: string;
  serviceTitle?: string;
  startingPrice?: string;
  originalPrice?: string;
  discountBadge?: string;
  checkmarks?: string[];
  whatsappMessage?: string;
}

const DEFAULT_CHECKMARKS = [
  "100% Authentic Vedic Rituals",
  "Experienced & Verified Pandits",
  "All Samagri Included in Premium",
  "On-Time Service Guaranteed",
];

export function DestinationStickyBookingCard({
  locationName,
  whatsappNumber,
  packageName = "Standard",
  packagePrice = "₹15,000",
  serviceTitle = "Shubh Vivah (Hindu Wedding Ceremony / Shaadi Puja / Lagna Vidhi)",
  startingPrice = "₹11,000",
  originalPrice = "₹12,500",
  discountBadge = "10% Special Discount Today",
  checkmarks = DEFAULT_CHECKMARKS,
  whatsappMessage,
}: DestinationStickyBookingCardProps) {
  const defaultMsg = `Namaste Pandit Ji, I am looking to book the ${packageName} Shubh Vivah Package (${packagePrice}) in ${locationName}. Please confirm Acharya availability and auspicious muhurat timings.`;
  const whatsAppUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage || defaultMsg
  )}`;

  return (
    <m.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: motionTokens.duration.base, delay: 0.16, ease: motionTokens.easing.easeOutExpo }}
      className="rounded-3xl bg-white border border-[#E8DFD3] shadow-md p-5 sm:p-6 space-y-4 relative overflow-hidden bg-white/98 backdrop-blur-xs"
    >
      {/* Top Multi-Color Gradient Rim */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D97706] via-[#B4322B] to-[#D97706]" />

      {/* Top Header Row with Badges */}
      <div className="flex items-center justify-between gap-2 pt-0.5">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-50 border border-red-200 text-[#B91C1C] text-[10px] font-bold uppercase tracking-wider">
          <Zap size={11} className="fill-current text-[#B91C1C]" />
          <span>LIMITED SLOTS</span>
        </span>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#15803D] text-[10px] font-bold">
          <Clock size={11} className="text-[#15803D]" />
          <span>Book in 2 mins</span>
        </span>
      </div>

      {/* Title */}
      <div>
        <h3 className="font-heading text-sm sm:text-base font-bold text-[#7A1E1A] leading-snug">
          {serviceTitle}
        </h3>
        <p className="text-[11px] font-semibold text-[#D97706] mt-0.5">
          in {locationName}
        </p>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1.5 text-xs text-charcoal/70">
        <div className="flex items-center text-amber-500 text-xs tracking-tighter">
          <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
        </div>
        <span className="text-charcoal/70 text-[11px] font-medium">(100+ Verified Bookings)</span>
      </div>

      {/* Starting Price Box */}
      <div className="p-3.5 rounded-2xl bg-[#FFFDF8] border border-[#F5EAD6] space-y-1">
        <span className="text-[9px] font-bold uppercase tracking-wider text-charcoal/50 block">
          STARTING PRICE
        </span>
        <div className="flex items-baseline gap-2">
          <span className="font-heading text-3xl font-extrabold text-[#D97706] tracking-tight">
            {startingPrice}
          </span>
          <span className="text-xs text-charcoal/40 line-through">
            {originalPrice}
          </span>
        </div>
        <div>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] border border-emerald-200 text-[10px] font-bold">
            {discountBadge}
          </span>
        </div>
      </div>

      {/* 4 Checkmarks List */}
      <div className="space-y-2 text-xs sm:text-[13px] text-charcoal/85 pt-1">
        {checkmarks.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2 leading-tight">
            <span className="w-4 h-4 rounded-full border border-[#D97706] text-[#D97706] flex items-center justify-center shrink-0 text-[10px] font-bold">
              ✓
            </span>
            <span className="font-medium">{item}</span>
          </div>
        ))}
      </div>

      {/* Big Green WhatsApp Button */}
      <div className="pt-2">
        <m.div whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }} transition={{ duration: motionTokens.duration.micro }}>
          <Link
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-4 rounded-2xl bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold text-sm sm:text-base transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer text-center"
          >
            <Phone size={17} className="fill-current" />
            <span>Book on WhatsApp</span>
          </Link>
        </m.div>
        <p className="text-center text-[11px] text-charcoal/50 mt-2 font-medium">
          No advance payment required
        </p>
      </div>
    </m.div>
  );
}
