"use client";

import { Check, Info, Plus } from "lucide-react";
import { VERIFIED_ADD_ONS, VerifiedAddOn } from "@/lib/packages-config";

interface PackageAddOnSelectorProps {
  selectedAddOnIds: string[];
  onToggleAddOn: (id: string) => void;
  locationName: string;
}

export function PackageAddOnSelector({
  selectedAddOnIds,
  onToggleAddOn,
  locationName,
}: PackageAddOnSelectorProps) {
  return (
    <div className="rounded-3xl bg-warm-white border border-sand/80 p-6 sm:p-8 shadow-2xs">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-sand">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark block mb-1">
            Ceremony Customisation
          </span>
          <h3 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
            Optional Wedding <span className="font-serif italic text-vermilion">Add-Ons</span>
          </h3>
        </div>
        <p className="text-xs text-charcoal/70 max-w-md font-body leading-relaxed">
          Select optional services you wish to discuss for your celebration in {locationName}. Final arrangements and pricing are confirmed directly with our team.
        </p>
      </div>

      {/* Grid of Add-Ons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {VERIFIED_ADD_ONS.map((addon) => {
          const isSelected = selectedAddOnIds.includes(addon.id);
          return (
            <div
              key={addon.id}
              onClick={() => onToggleAddOn(addon.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "bg-gold/10 border-gold shadow-2xs"
                  : "bg-ivory/50 border-sand/80 hover:bg-white hover:border-gold/50"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="font-heading font-medium text-base text-charcoal leading-snug">
                    {addon.name}
                  </h4>
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "bg-vermilion border-vermilion text-white"
                        : "bg-white border-sand/80 text-charcoal/30"
                    }`}
                  >
                    {isSelected ? <Check size={12} strokeWidth={3} /> : <Plus size={11} />}
                  </div>
                </div>
                <p className="text-[11px] text-charcoal/70 leading-relaxed font-body">
                  {addon.description}
                </p>
              </div>

              <div className="mt-4 pt-2.5 border-t border-sand/60">
                <span className="text-[10px] font-medium text-gold-darker italic block">
                  {addon.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Verification Notice */}
      <div className="mt-6 p-4 rounded-2xl bg-shade-sand/40 border border-sand/70 flex items-start gap-3">
        <Info size={16} className="text-gold shrink-0 mt-0.5" />
        <p className="text-xs text-charcoal/75 leading-relaxed font-body">
          <strong>Transparency Notice:</strong> All add-ons listed above are subject to business confirmation. We never invent unapproved package inclusions or hidden surcharges. Selected add-ons will be included in your WhatsApp enquiry summary for discussion.
        </p>
      </div>
    </div>
  );
}

