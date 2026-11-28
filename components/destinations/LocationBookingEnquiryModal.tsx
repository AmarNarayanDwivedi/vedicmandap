"use client";

import { useState, useEffect } from "react";
import { X, Send, ShieldCheck, Check, Info, Calendar, Phone, User, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import {
  WEDDING_PACKAGES,
  PackageDefinition,
  VERIFIED_ADD_ONS,
  buildWhatsAppEnquiryText,
  BookingEnquiryPayload,
} from "@/lib/packages-config";
import siteConfig from "@/content/site.json";

interface LocationBookingEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  locationName: string;
  defaultPackageId?: string;
  defaultSelectedAddOns?: string[];
}

export function LocationBookingEnquiryModal({
  isOpen,
  onClose,
  locationName,
  defaultPackageId = "wedding-and-muhurat",
  defaultSelectedAddOns = [],
}: LocationBookingEnquiryModalProps) {
  const [customerName, setCustomerName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [selectedPackageId, setSelectedPackageId] = useState(defaultPackageId);
  const [approxDate, setApproxDate] = useState("");
  const [venueStatus, setVenueStatus] = useState("Shortlisting Venues");
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>(defaultSelectedAddOns);
  const [notes, setNotes] = useState("");
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    if (defaultPackageId) setSelectedPackageId(defaultPackageId);
  }, [defaultPackageId]);

  useEffect(() => {
    if (defaultSelectedAddOns.length > 0) setSelectedAddOnIds(defaultSelectedAddOns);
  }, [defaultSelectedAddOns]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentPkg =
    WEDDING_PACKAGES.find((p) => p.id === selectedPackageId) || WEDDING_PACKAGES[0];

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setValidationError("Please enter your name.");
      return;
    }
    if (!contactNumber.trim() || contactNumber.length < 10) {
      setValidationError("Please enter a valid 10-digit WhatsApp/mobile number.");
      return;
    }

    setValidationError("");

    const addOnNames = selectedAddOnIds
      .map((id) => VERIFIED_ADD_ONS.find((a) => a.id === id)?.name)
      .filter(Boolean) as string[];

    const payload: BookingEnquiryPayload = {
      customerName: customerName.trim(),
      contactNumber: contactNumber.trim(),
      locationName,
      packageId: selectedPackageId,
      approxDate: approxDate.trim(),
      venueStatus,
      selectedAddOns: addOnNames,
      notes: notes.trim(),
    };

    const text = buildWhatsAppEnquiryText(payload);
    const cleanNumber = siteConfig.whatsappNumber.replace(/[^0-9]/g, "");
    const waUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;

    window.open(waUrl, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-charcoal/70 backdrop-blur-xs animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[92vh] flex flex-col rounded-3xl bg-warm-white border border-gold/40 shadow-2xl overflow-hidden animate-slideUp"
      >
        {/* Modal Top Bar */}
        <div className="p-5 sm:p-6 bg-shade-sand/60 border-b border-sand/80 flex items-start justify-between gap-4 shrink-0">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold/15 text-gold-darker text-[10px] font-semibold uppercase tracking-wider mb-1">
              <MapPin size={11} className="text-vermilion" />
              <span>Location: {locationName}</span>
            </div>
            <h3 id="enquiry-modal-title" className="font-heading font-medium text-2xl text-charcoal">
              Enquire for Vedic Wedding Ceremony
            </h3>
            <p className="text-xs text-charcoal/70 mt-0.5 font-body">
              Personalized ceremony planning with senior initiated Gurukul Acharyas.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-warm-white hover:bg-sand/60 text-charcoal/70 flex items-center justify-center text-sm transition-colors cursor-pointer shrink-0 border border-sand"
            aria-label="Close dialog"
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-5 sm:p-7 space-y-5">
          {validationError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
              {validationError}
            </div>
          )}

          {/* Package Selection Radio Grid */}
          <div>
            <label className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-2">
              Select Wedding Package
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {WEDDING_PACKAGES.map((pkg) => {
                const isSelected = selectedPackageId === pkg.id;
                return (
                  <div
                    key={pkg.id}
                    onClick={() => setSelectedPackageId(pkg.id)}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      isSelected
                        ? "bg-gold/15 border-gold shadow-2xs"
                        : "bg-ivory/50 border-sand/80 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-medium text-sm text-charcoal block">
                        {pkg.name}
                      </span>
                      {isSelected && <Check size={13} className="text-vermilion" />}
                    </div>
                    <span className="text-xs font-semibold text-vermilion block mt-1">
                      Starting from {pkg.startingPriceFormatted}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] text-charcoal/65 mt-1.5 italic font-body">
              *Travel and pooja samagri arrangements may vary depending on {locationName}. Please confirm with our team.
            </p>
          </div>

          {/* Contact Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-1.5">
                Your Full Name *
              </label>
              <div className="relative">
                <User size={15} className="absolute left-3.5 top-3.5 text-charcoal/40" />
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Ramesh Joshi"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-ivory/60 border border-sand focus:border-gold focus:outline-none text-xs sm:text-sm text-charcoal font-body"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-1.5">
                WhatsApp / Mobile Number *
              </label>
              <div className="relative">
                <Phone size={15} className="absolute left-3.5 top-3.5 text-charcoal/40" />
                <input
                  type="tel"
                  required
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  placeholder="e.g. 9822012345"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-ivory/60 border border-sand focus:border-gold focus:outline-none text-xs sm:text-sm text-charcoal font-body"
                />
              </div>
            </div>
          </div>

          {/* Date & Venue Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-1.5">
                Approximate Date / Month
              </label>
              <div className="relative">
                <Calendar size={15} className="absolute left-3.5 top-3.5 text-charcoal/40" />
                <input
                  type="text"
                  value={approxDate}
                  onChange={(e) => setApproxDate(e.target.value)}
                  placeholder="e.g. Nov 2026 or Dec 15th"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-ivory/60 border border-sand focus:border-gold focus:outline-none text-xs sm:text-sm text-charcoal font-body"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-1.5">
                Venue Status in {locationName}
              </label>
              <select
                value={venueStatus}
                onChange={(e) => setVenueStatus(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-ivory/60 border border-sand focus:border-gold focus:outline-none text-xs sm:text-sm text-charcoal font-body"
              >
                <option value="Venue Booked">Venue Already Booked</option>
                <option value="Shortlisting Venues">Shortlisting Venues</option>
                <option value="Need Venue Guidance">Need Venue Guidance</option>
                <option value="Home / Society Hall">Home / Society Hall Ceremony</option>
              </select>
            </div>
          </div>

          {/* Optional Add-ons to include in enquiry */}
          <div>
            <label className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-1.5">
              Discuss Optional Add-Ons (Optional)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {VERIFIED_ADD_ONS.map((addon) => {
                const isSelected = selectedAddOnIds.includes(addon.id);
                return (
                  <button
                    type="button"
                    key={addon.id}
                    onClick={() => toggleAddOn(addon.id)}
                    className={`p-2 rounded-lg text-left text-[11px] font-medium border transition-colors cursor-pointer flex items-center justify-between gap-1.5 ${
                      isSelected
                        ? "bg-gold/20 border-gold text-charcoal font-semibold"
                        : "bg-ivory/50 border-sand text-charcoal/70 hover:bg-white"
                    }`}
                  >
                    <span className="truncate">{addon.name}</span>
                    {isSelected && <Check size={11} className="text-vermilion shrink-0" />}
                  </button>
                );
              })}
            </div>
            <span className="text-[10px] text-charcoal/60 mt-1 block italic font-body">
              All add-on pricing is subject to business confirmation with our team.
            </span>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-1.5">
              Additional Details / Family Traditions
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Maharashtrian Deshastha rituals, bilingual explanation needed for NRI guests, etc."
              className="w-full p-3 rounded-xl bg-ivory/60 border border-sand focus:border-gold focus:outline-none text-xs sm:text-sm text-charcoal font-body"
            />
          </div>

          {/* Transparent Process Notice */}
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-start gap-3">
            <Info size={16} className="text-amber-800 shrink-0 mt-0.5" />
            <div className="text-[11px] text-amber-900 leading-relaxed font-body">
              <strong>Transparent Confirmation Workflow:</strong> Clicking below opens WhatsApp with your prefilled requirements. Our senior team manually verifies Acharya availability, muhurat auspiciousness, and location logistics before issuing confirmation. We never charge automated booking fees or make false availability claims.
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-2xl bg-[#1FA463] hover:bg-[#188B53] text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow cursor-pointer"
            >
              <WhatsAppIcon size={18} color="#FFFFFF" />
              <span>Enquire on WhatsApp &mdash; {currentPkg.name}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
