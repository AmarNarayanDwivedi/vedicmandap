import { cn } from "@/lib/utils";

interface DividerFlourishProps {
  className?: string;
  color?: string;
}

/**
 * DividerFlourish — Flowing ceremonial flourish scrolls with central lotus
 * Matching item 4(b) on the Ornament Styleboard.
 */
export function DividerFlourish({ className, color = "#B08D4F" }: DividerFlourishProps) {
  return (
    <div
      className={cn("flex items-center justify-center gap-3 w-full max-w-sm mx-auto my-6 select-none", className)}
      aria-hidden="true"
    >
      {/* Left Flourish Scroll */}
      <svg width="70" height="24" viewBox="0 0 70 24" fill="none" className="shrink-0">
        <path
          d="M0 12H40C46 12 50 8 52 4C54 0 58 0 60 4C62 8 66 12 70 12"
          stroke={color}
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="2" cy="12" r="2" fill={color} />
        <circle cx="56" cy="3" r="1.5" fill={color} />
      </svg>

      {/* Central Lotus Motif */}
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" className="shrink-0" style={{ color }}>
        <path
          d="M16 4 C16 4 12 11 12 17 C12 20.3 13.7 23 16 24.5 C18.3 23 20 20.3 20 17 C20 11 16 4 16 4Z"
          fill="currentColor"
        />
        <path
          d="M8 7 C8 7 6 14 8 19 C9.5 22.5 13 24 14 24 C13 21 12.5 18 13 15 C13.5 12 15 9 15 9 C13 8 8 7 8 7Z"
          fill="currentColor"
          fillOpacity="0.6"
        />
        <path
          d="M24 7 C24 7 19 8 17 9 C17 9 18.5 12 19 15 C19.5 18 19 21 18 24 C19 24 22.5 22.5 24 19 C26 14 24 7 24 7Z"
          fill="currentColor"
          fillOpacity="0.6"
        />
      </svg>

      {/* Right Flourish Scroll */}
      <svg width="70" height="24" viewBox="0 0 70 24" fill="none" className="shrink-0 -scale-x-100">
        <path
          d="M0 12H40C46 12 50 8 52 4C54 0 58 0 60 4C62 8 66 12 70 12"
          stroke={color}
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="2" cy="12" r="2" fill={color} />
        <circle cx="56" cy="3" r="1.5" fill={color} />
      </svg>
    </div>
  );
}

