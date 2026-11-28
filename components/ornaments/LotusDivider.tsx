import { cn } from "@/lib/utils";

interface LotusDividerProps {
  className?: string;
  /** Gold opacity multiplier 0–1, default 0.5 */
  opacity?: number;
}

/**
 * Ornamental lotus divider — inline SVG, no raster images.
 * Used between eyebrow labels and section headings.
 */
export function LotusDivider({ className, opacity = 0.5 }: LotusDividerProps) {
  return (
    <div
      className={cn("flex items-center justify-center gap-3 w-full", className)}
      aria-hidden="true"
    >
      {/* Left rule */}
      <div
        className="flex-1 h-px"
        style={{ background: `rgba(176,141,79,${opacity})` }}
      />

      {/* Lotus SVG */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ color: `rgba(176,141,79,${Math.min(opacity + 0.3, 1)})` }}
      >
        {/* Centre petal */}
        <path
          d="M14 3 C14 3 10 9 10 14 C10 17.3 11.8 20.2 14 21.5 C16.2 20.2 18 17.3 18 14 C18 9 14 3 14 3Z"
          fill="currentColor"
          fillOpacity="0.85"
        />
        {/* Left petal */}
        <path
          d="M7 6 C7 6 5 12 7 16 C8.5 19 11 20.5 12 20.5 C11 18 10.5 15.5 11 13 C11.5 10 13 7 13 7 C11 6 7 6 7 6Z"
          fill="currentColor"
          fillOpacity="0.55"
        />
        {/* Right petal */}
        <path
          d="M21 6 C21 6 17 6 15 7 C15 7 16.5 10 17 13 C17.5 15.5 17 18 16 20.5 C17 20.5 19.5 19 21 16 C23 12 21 6 21 6Z"
          fill="currentColor"
          fillOpacity="0.55"
        />
        {/* Stem */}
        <path
          d="M14 21.5 L14 25"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Base leaves */}
        <path
          d="M11 24 C11 24 12.5 22.5 14 22 C15.5 22.5 17 24 17 24"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {/* Right rule */}
      <div
        className="flex-1 h-px"
        style={{ background: `rgba(176,141,79,${opacity})` }}
      />
    </div>
  );
}
