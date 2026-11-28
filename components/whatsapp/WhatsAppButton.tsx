"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppLink, trackWhatsAppClick } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";

export default function WhatsAppButton() {
  const [pulse, setPulse] = useState(false);

  // Pulse once every 10 seconds per spec
  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(true);
      const timeout = setTimeout(() => setPulse(false), 2000);
      return () => clearTimeout(timeout);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const link = buildWhatsAppLink({ pageContext: "Generic" });
    trackWhatsAppClick(window.location.pathname, "floating_button");
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    /* Desktop only — mobile WA is handled by StickyCtaBar */
    <div className="hidden md:block fixed bottom-6 right-6 z-40">
      <button
        onClick={handleClick}
        className={`group relative flex items-center gap-2.5 px-3.5 py-3.5 rounded-full bg-[#1B8F58] hover:bg-[#167749] text-[#FAF6EE] shadow-lg transition-all duration-300 hover:scale-105 hover:px-5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1B8F58] cursor-pointer ${
          pulse ? "ring-4 ring-[#1B8F58]/30" : ""
        }`}
        aria-label="Chat with us on WhatsApp"
      >
        {/* Ivory WhatsApp Icon */}
        <WhatsAppIcon size={22} className="text-[#FAF6EE] shrink-0" />

        {/* Expands to label on hover / focus */}
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-medium tracking-wide text-[#FAF6EE] transition-all duration-300 group-hover:max-w-xs group-focus:max-w-xs">
          Chat with us
        </span>
      </button>
    </div>
  );
}
