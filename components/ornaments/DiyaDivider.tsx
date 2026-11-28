import { cn } from "@/lib/utils";

interface DiyaDividerProps {
  className?: string;
}

/**
 * Diya-flanked dashed divider — used inside ceremony pages as a content break.
 * Entirely inline SVG, no raster images.
 */
function DiyaIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-gold shrink-0"
      aria-hidden="true"
    >
      {/* Flame */}
      <path
        d="M10 1 C10 1 8.5 4 8.5 6 C8.5 7.4 9.2 8.5 10 8.5 C10.8 8.5 11.5 7.4 11.5 6 C11.5 4 10 1 10 1Z"
        fill="currentColor"
        fillOpacity="0.9"
      />
      {/* Wick */}
      <line x1="10" y1="8.5" x2="10" y2="11" stroke="currentColor" strokeWidth="0.8" />
      {/* Diya bowl */}
      <path
        d="M4 12 Q4 15 10 15.5 Q16 15 16 12 L14.5 10.5 Q12 11 10 11 Q8 11 5.5 10.5Z"
        fill="currentColor"
        fillOpacity="0.7"
      />
      {/* Spout */}
      <path
        d="M14.5 10.5 Q17 10 18 11.5 Q17 13 16 12"
        fill="currentColor"
        fillOpacity="0.5"
      />
    </svg>
  );
}

export function DiyaDivider({ className }: DiyaDividerProps) {

  return (
    <div
      className={cn("flex items-center gap-2 w-full my-4", className)}
      aria-hidden="true"
    >
      <DiyaIcon />
      {/* Dashed rule */}
      <div className="flex-1 border-t border-dashed border-gold/30" />
      {/* Centre diamond */}
      <svg width="8" height="8" viewBox="0 0 8 8" className="text-gold/60 shrink-0">
        <rect x="1" y="1" width="6" height="6" transform="rotate(45 4 4)" fill="currentColor" />
      </svg>
      <div className="flex-1 border-t border-dashed border-gold/30" />
      <DiyaIcon />
    </div>
  );
}
