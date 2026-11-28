"use client";

import { MagneticButton } from "@/components/motion/MagneticButton";

export default function PlanCeremonyButton({ className = "" }: { className?: string }) {
  const handleClick = () => {
    window.dispatchEvent(new Event("open-enquiry"));
  };

  return (
    <MagneticButton
      id="header-plan-ceremony-btn"
      onClick={handleClick}
      maxPull={8}
      className={`group relative inline-flex items-center justify-center gap-2 bg-vermilion hover:bg-[#8F2420] text-warm-white px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion focus-visible:ring-offset-2 overflow-hidden shadow-xs hover:shadow-md cursor-pointer ${className}`}
    >
      {/* Shimmer sweep effect */}
      <span
        className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <span className="relative z-10 font-medium">Plan My Ceremony</span>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5"
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </MagneticButton>
  );
}
