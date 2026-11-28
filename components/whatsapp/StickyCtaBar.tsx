"use client";

import { useStickyCtaBar } from "./StickyCtaContext";
import { buildWhatsAppLink, trackWhatsAppClick } from "@/lib/whatsapp";

export default function StickyCtaBar() {
  const { showStickyBar } = useStickyCtaBar();

  const handleOpenEnquiry = () => {
    window.dispatchEvent(new Event("open-enquiry"));
  };

  const handleWhatsApp = () => {
    const link = buildWhatsAppLink({ pageContext: "Generic" });
    trackWhatsAppClick(window.location.pathname, "sticky_bar_wa");
    window.open(link, "_blank", "noopener,noreferrer");
  };

  if (!showStickyBar) return null;

  return (
    /* Safe-area aware sticky bar — mobile only */
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-warm-white/95 backdrop-blur-md border-t border-sand/50 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
      <div className="flex items-center gap-3">
        {/* Primary pill CTA */}
        <button
          id="sticky-cta-bar-btn"
          onClick={handleOpenEnquiry}
          className="flex-1 flex items-center justify-center gap-2 bg-vermilion hover:bg-[#8F2420] text-white py-3.5 rounded-full text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion"
        >
          Plan My Ceremony
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>

        {/* Floating WhatsApp circle */}
        <button
          onClick={handleWhatsApp}
          aria-label="Chat on WhatsApp"
          className="w-12 h-12 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full flex items-center justify-center shadow-md flex-shrink-0 transition-all duration-150"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.51 3.58 1.38 5.07L2 22l4.93-1.36A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2ZM16.91 15.57c-.19.51-1.09.98-1.51 1.01-.38.03-.75.17-2.6-.55-2.2-.85-3.58-3.09-3.69-3.23-.11-.14-.92-1.2-.92-2.3 0-1.1.59-1.65.81-1.88.22-.23.47-.29.63-.29.16 0 .31 0 .45.01.17.01.39-.05.61.5.22.55.75 1.65.81 1.77.06.12.1.26.01.4-.09.14-.14.23-.26.37-.12.14-.25.28-.36.39-.12.11-.24.23-.12.44.13.21.63 1 1.37 1.66.96.85 1.76 1.12 1.98 1.24.21.11.34.09.47-.05.13-.14.61-.69.76-.9.15-.21.3-.18.5-.11.2.09 1.25.61 1.46.72.21.11.35.16.4.25.06.08.06.46-.12.95Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

