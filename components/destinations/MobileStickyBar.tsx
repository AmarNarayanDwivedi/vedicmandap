"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/icons";

interface MobileStickyBarProps {
  locationName: string;
  whatsappNumber: string;
  serviceLabel?: string;
  startingPriceText?: string;
  whatsappMessage?: string;
}

export function MobileStickyBar({
  locationName,
  whatsappNumber,
  serviceLabel,
  startingPriceText = "From ₹11,000",
  whatsappMessage,
}: MobileStickyBarProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled down past 400px
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage ||
    `Namaste Pandit Ji, I want to book Shubh Vivah Pooja in ${locationName}. Please share availability and muhurat.`
  )}`;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF8]/95 backdrop-blur-md border-t border-[#E2D5BE] p-3 shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-charcoal/60 block">
            {serviceLabel || `Vivah Pooja in ${locationName}`}
          </span>
          <span className="font-heading font-bold text-base text-charcoal">
            {startingPriceText}
          </span>
        </div>

        <Link
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 px-5 rounded-full bg-[#1FA463] hover:bg-[#198852] text-white text-xs font-semibold shadow-md flex items-center gap-2 cursor-pointer shrink-0"
        >
          <WhatsAppIcon size={16} />
          <span>Book on WhatsApp</span>
        </Link>
      </div>
    </div>
  );
}
