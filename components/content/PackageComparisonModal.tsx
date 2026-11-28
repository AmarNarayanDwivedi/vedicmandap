"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

interface PackageComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PackageComparisonModal({ isOpen, onClose }: PackageComparisonModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const comparisonRows = [
    {
      feature: "Number of Acharyas",
      essential: "1 Learned Acharya",
      complete: "2 Dedicated Acharyas",
      destination: "2+ Acharya Team",
    },
    {
      feature: "Vivah Homa & Saptapadi",
      essential: "Included (Core)",
      complete: "Included (Full Rites)",
      destination: "Included (Full Rites)",
    },
    {
      feature: "Ganesh Pujan & Graha Shanti",
      essential: "Optional Add-on",
      complete: "Included",
      destination: "Included Multi-Day",
    },
    {
      feature: "Samagri Package",
      essential: "Pure Havan Samagri",
      complete: "All Shastric Samagri Included",
      destination: "Hand-curated Luxury Samagri",
    },
    {
      feature: "Bilingual Guest Commentary",
      essential: "Optional Add-on",
      complete: "English / Hindi on request",
      destination: "Multilingual Commentary",
    },
    {
      feature: "Ceremony Dossier",
      essential: "Summary Dossier",
      complete: "Complete Step-by-Step Dossier",
      destination: "Custom Gold Keepsake Dossier",
    },
    {
      feature: "Muhurat & Kundali Match",
      essential: "Basic guidance",
      complete: "Comprehensive Consultation",
      destination: "Multi-city Auspicious Windows",
    },
    {
      feature: "Pan-India Travel Support",
      essential: "Local / City only",
      complete: "Regional Travel Arranged",
      destination: "All-India & Destination Venues",
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="comparison-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFFDF8] border border-gold/40 rounded-3xl p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#FAF6EE] border border-[#EFE7D8] flex items-center justify-center text-charcoal/70 hover:text-charcoal hover:border-gold transition-colors cursor-pointer"
          aria-label="Close comparison"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Header */}
        <div className="text-center mb-8 pr-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6527] mb-2">
            DETAILED SPECIFICATION
          </p>
          <h3 id="comparison-title" className="font-heading font-normal text-3xl sm:text-4xl text-charcoal">
            Compare Vedic Ceremony Packages
          </h3>
          <p className="text-xs sm:text-sm text-charcoal/70 mt-2 max-w-lg mx-auto">
            Choose the right level of shastric support and ceremony depth for your family celebration.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-gold/30">
                <th className="py-3.5 px-4 font-heading font-normal text-base text-charcoal/80 w-1/4">
                  Feature
                </th>
                <th className="py-3.5 px-4 font-heading font-normal text-base text-charcoal w-1/4 text-center">
                  Essential Vedic
                </th>
                <th className="py-3.5 px-4 font-heading font-normal text-base text-gold-darker w-1/4 text-center bg-[#FAF6EE] rounded-t-xl">
                  Complete Vedic <span className="block text-[10px] font-sans text-vermilion uppercase font-semibold">Most Requested</span>
                </th>
                <th className="py-3.5 px-4 font-heading font-normal text-base text-charcoal w-1/4 text-center">
                  Destination Luxury
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE7D8]">
              {comparisonRows.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-[#FFFDF8]" : "bg-[#FAF6EE]/40"}>
                  <td className="py-3.5 px-4 font-medium text-charcoal/90">
                    {row.feature}
                  </td>
                  <td className="py-3.5 px-4 text-center text-charcoal/75">
                    {row.essential}
                  </td>
                  <td className="py-3.5 px-4 text-center font-medium text-charcoal bg-[#FAF6EE]/80">
                    {row.complete}
                  </td>
                  <td className="py-3.5 px-4 text-center text-charcoal/75">
                    {row.destination}
                  </td>
                </tr>
              ))}
              <tr className="border-t-2 border-gold/30">
                <td className="py-4 px-4 font-medium text-charcoal">
                  Investment
                </td>
                <td className="py-4 px-4 text-center">
                  <a
                    href={buildWhatsAppLink({ pageContext: "Packages", specificName: "Essential Vedic" })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-3 py-1.5 rounded-full border border-sand bg-white text-xs font-medium text-charcoal hover:border-gold hover:text-gold"
                  >
                    Enquire on WhatsApp
                  </a>
                </td>
                <td className="py-4 px-4 text-center bg-[#FAF6EE]">
                  <a
                    href={buildWhatsAppLink({ pageContext: "Packages", specificName: "Complete Vedic" })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-3.5 py-1.5 rounded-full bg-vermilion text-white text-xs font-medium hover:bg-[#8F2420] shadow-2xs"
                  >
                    Enquire on WhatsApp
                  </a>
                </td>
                <td className="py-4 px-4 text-center">
                  <a
                    href={buildWhatsAppLink({ pageContext: "Packages", specificName: "Destination & Luxury" })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-3 py-1.5 rounded-full border border-sand bg-white text-xs font-medium text-charcoal hover:border-gold hover:text-gold"
                  >
                    Enquire on WhatsApp
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-center text-[11px] text-charcoal/50 italic">
          Every ceremony is customized to your regional family traditions, gotra, and venue requirements.
        </p>
      </div>
    </div>
  );
}
