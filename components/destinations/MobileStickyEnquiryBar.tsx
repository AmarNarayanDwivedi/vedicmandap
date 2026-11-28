"use client";

import { WhatsAppIcon } from "@/components/ui/icons";
import { PackageDefinition } from "@/lib/packages-config";

interface MobileStickyEnquiryBarProps {
  selectedPackage: PackageDefinition;
  locationName: string;
  onOpenEnquiry: () => void;
}

export function MobileStickyEnquiryBar({
  selectedPackage,
  locationName,
  onOpenEnquiry,
}: MobileStickyEnquiryBarProps) {
  return (
    <aside
      aria-label="Mobile Enquiry Sticky Bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-warm-white/95 backdrop-blur-md border-t border-gold/40 px-4 py-2.5 pb-[calc(0.6rem+env(safe-area-inset-bottom))] shadow-xl flex items-center justify-between gap-3 animate-slideUp"
    >
      <div className="min-w-0">
        <span className="text-[10px] font-semibold text-gold-darker uppercase tracking-wider block truncate">
          {locationName} · {selectedPackage.name}
        </span>
        <div className="flex items-baseline gap-1">
          <span className="text-xs text-charcoal/70">From</span>
          <span className="text-sm font-bold text-vermilion">
            {selectedPackage.startingPriceFormatted}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenEnquiry}
        className="py-2.5 px-4 rounded-xl bg-[#1FA463] hover:bg-[#188B53] text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 shadow-sm cursor-pointer"
      >
        <WhatsAppIcon size={14} color="#FFFFFF" />
        <span>Enquire</span>
      </button>
    </aside>
  );
}

