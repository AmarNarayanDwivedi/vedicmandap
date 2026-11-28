"use client";

import { useState } from "react";
import Link from "next/link";
import siteConfig from "@/content/site.json";
import { buildWhatsAppLink, trackWhatsAppClick } from "@/lib/whatsapp";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const handlePlanCeremony = () => {
    setIsOpen(false);
    window.dispatchEvent(new Event("open-enquiry"));
  };

  const handleWhatsApp = () => {
    setIsOpen(false);
    const link = buildWhatsAppLink({ pageContext: "Generic" });
    trackWhatsAppClick(window.location.pathname, "mobile_menu_wa");
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 -mr-1 text-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
        aria-label="Open menu"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
      >
        {/* Hamburger icon */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-charcoal/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer */}
          <div className="relative ml-auto w-full max-w-xs bg-warm-white h-full shadow-2xl flex flex-col overflow-y-auto">

            {/* Drawer header */}
            <div className="flex justify-between items-center px-6 py-5 border-b border-sand/50">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2"
              >
                {/* Mini lotus */}
                <svg width="24" height="24" viewBox="0 0 32 32" fill="none" className="text-gold" aria-hidden="true">
                  <path d="M16 4 C16 4 12 11 12 17 C12 20.3 13.7 23 16 24.5 C18.3 23 20 20.3 20 17 C20 11 16 4 16 4Z" fill="currentColor"/>
                  <path d="M8 7 C8 7 6 14 8 19 C9.5 22.5 13 24 14 24 C13 21 12.5 18 13 15 C13.5 12 15 9 15 9 C13 8 8 7 8 7Z" fill="currentColor" fillOpacity="0.6"/>
                  <path d="M24 7 C24 7 19 8 17 9 C17 9 18.5 12 19 15 C19.5 18 19 21 18 24 C19 24 22.5 22.5 24 19 C26 14 24 7 24 7Z" fill="currentColor" fillOpacity="0.6"/>
                </svg>
                <span className="font-heading font-semibold text-lg text-charcoal">
                  {siteConfig.brandName}
                </span>
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 -mr-2 text-charcoal/60 hover:text-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                aria-label="Close menu"
              >
                {/* X icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex flex-col px-6 py-6 gap-1" aria-label="Mobile navigation">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="py-3 text-base font-medium text-charcoal hover:text-gold transition-colors border-b border-sand/40"
              >
                Home
              </Link>
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="py-3 text-base font-medium text-charcoal hover:text-gold transition-colors border-b border-sand/40 last:border-0"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Bottom CTAs */}
            <div className="mt-auto px-6 pb-8 pt-4 flex flex-col gap-3">
              {/* Lotus divider */}
              <div className="flex items-center gap-2 mb-1" aria-hidden="true">
                <div className="flex-1 h-px bg-gold/25" />
                <svg width="16" height="16" viewBox="0 0 28 28" fill="none" className="text-gold/60">
                  <path d="M14 3 C14 3 10 9 10 14 C10 17.3 11.8 20.2 14 21.5 C16.2 20.2 18 17.3 18 14 C18 9 14 3 14 3Z" fill="currentColor"/>
                </svg>
                <div className="flex-1 h-px bg-gold/25" />
              </div>

              <button
                id="mobile-plan-ceremony-btn"
                onClick={handlePlanCeremony}
                className="w-full flex items-center justify-center gap-2 bg-vermilion hover:bg-[#8F2420] text-white py-3.5 rounded-full text-sm font-medium transition-all duration-150"
              >
                Plan My Ceremony
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>

              <button
                onClick={handleWhatsApp}
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 rounded-full text-sm font-medium transition-all duration-150"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12C2 13.85 2.51 15.58 3.38 17.07L2 22L7.08 20.64C8.54 21.49 10.21 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM16.91 15.57C16.72 16.08 15.82 16.55 15.4 16.58C15.02 16.61 14.65 16.75 12.8 16.03C10.6 15.18 9.22 12.94 9.11 12.8C9 12.66 8.19 11.6 8.19 10.5C8.19 9.4 8.78 8.85 9 8.62C9.22 8.39 9.47 8.33 9.63 8.33C9.79 8.33 9.94 8.33 10.08 8.34C10.25 8.35 10.47 8.29 10.69 8.84C10.91 9.39 11.44 10.49 11.5 10.61C11.56 10.73 11.6 10.87 11.51 11.01C11.42 11.15 11.37 11.24 11.25 11.38C11.13 11.52 11 11.66 10.89 11.77C10.77 11.88 10.65 12 10.77 12.21C10.9 12.42 11.4 13.21 12.14 13.87C13.1 14.72 13.9 14.99 14.12 15.11C14.33 15.22 14.46 15.2 14.59 15.06C14.72 14.92 15.2 14.37 15.35 14.16C15.5 13.95 15.65 13.98 15.85 14.07C16.05 14.16 17.1 14.68 17.31 14.79C17.52 14.9 17.66 14.95 17.71 15.04C17.77 15.12 17.77 15.5 17.59 15.99L16.91 15.57Z" />
                </svg>
                Chat on WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
