"use client";

import React from "react";
import Link from "next/link";
import { CalendarCheck2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";

interface CeremonyMobileBarProps {
  title: string;
  startingPrice?: {
    amount: number;
    currency: string;
  };
  whatsAppLink: string;
}

export function CeremonyMobileBar({
  title,
  startingPrice,
  whatsAppLink,
}: CeremonyMobileBarProps) {
  const handleOpenEnquiry = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("open-enquiry", {
          detail: { ceremony: title },
        })
      );
    }
  };

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF8]/95 backdrop-blur-md border-t border-gold/40 px-4 py-3 shadow-[0_-4px_25px_rgba(0,0,0,0.1)]">
      <div className="max-w-md mx-auto flex items-center justify-between gap-3">
        {/* Left: Info */}
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium text-gold-dark truncate uppercase tracking-wider">
            {title}
          </p>
          <p className="text-xs text-charcoal font-semibold">
            {startingPrice ? (
              <>
                Starting ₹{startingPrice.amount.toLocaleString("en-IN")}{" "}
                <span className="text-[10px] text-charcoal/60 font-normal">
                  (Pure Vedic Dakshina)
                </span>
              </>
            ) : (
              "Transparent Dakshina"
            )}
          </p>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={whatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xs hover:opacity-90 transition-opacity"
            aria-label="Enquire on WhatsApp"
          >
            <WhatsAppIcon className="w-5 h-5 text-white" />
          </Link>

          <button
            type="button"
            onClick={handleOpenEnquiry}
            className="px-4 py-2.5 rounded-full bg-vermilion hover:bg-[#8F2420] text-white text-xs font-medium tracking-wide shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <CalendarCheck2 size={14} />
            <span>Check Muhurat</span>
          </button>
        </div>
      </div>
    </div>
  );
}
