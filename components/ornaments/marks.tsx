import { cn } from "@/lib/utils";

interface MarkProps {
  size?: number;
  className?: string;
  color?: string;
}

export function LotusMark({ size = 20, className, color = "currentColor" }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={cn("inline-block shrink-0", className)}
      aria-hidden="true"
    >
      <path
        d="M16 4 C16 4 12 11 12 17 C12 20.3 13.7 23 16 24.5 C18.3 23 20 20.3 20 17 C20 11 16 4 16 4Z"
        fill={color}
      />
      <path
        d="M8 7 C8 7 6 14 8 19 C9.5 22.5 13 24 14 24 C13 21 12.5 18 13 15 C13.5 12 15 9 15 9 C13 8 8 7 8 7Z"
        fill={color}
        fillOpacity="0.6"
      />
      <path
        d="M24 7 C24 7 19 8 17 9 C17 9 18.5 12 19 15 C19.5 18 19 21 18 24 C19 24 22.5 22.5 24 19 C26 14 24 7 24 7Z"
        fill={color}
        fillOpacity="0.6"
      />
    </svg>
  );
}

export function DiyaMark({ size = 20, className, color = "currentColor" }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("inline-block shrink-0", className)}
      aria-hidden="true"
    >
      {/* Sacred flame */}
      <path
        d="M12 2C12 2 9.5 6 9.5 8.5C9.5 9.9 10.6 11 12 11C13.4 11 14.5 9.9 14.5 8.5C14.5 6 12 2 12 2Z"
        fill="#B4322B"
      />
      {/* Earthen lamp base */}
      <path
        d="M4 14C4 17.5 7.5 20.5 12 20.5C16.5 20.5 20 17.5 20 14H4Z"
        fill={color}
      />
      <line x1="3" y1="14" x2="21" y2="14" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function DiamondMark({ size = 12, className, color = "currentColor" }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={cn("inline-block shrink-0", className)}
      aria-hidden="true"
    >
      <path d="M8 1L15 8L8 15L1 8Z" fill={color} />
      <circle cx="8" cy="8" r="1.5" fill="#FAF6EE" />
    </svg>
  );
}

export function RosetteMark({ size = 16, className, color = "currentColor" }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      className={cn("inline-block shrink-0", className)}
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="8" stroke={color} strokeWidth="0.8" strokeDasharray="1.5 2" />
      <circle cx="10" cy="10" r="3.5" fill={color} />
    </svg>
  );
}

export function FourPetalFlower({ size = 16, className, color = "currentColor" }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("inline-block shrink-0", className)}
      aria-hidden="true"
    >
      <path d="M12 4C13.5 7 17 7 17 12C17 17 13.5 17 12 20C10.5 17 7 17 7 12C7 7 10.5 7 12 4Z" fill={color} />
      <circle cx="12" cy="12" r="2" fill="#FAF6EE" />
    </svg>
  );
}

export function HangingPendant({ size = 28, className, color = "#B08D4F" }: MarkProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.6)}
      viewBox="0 0 24 40"
      fill="none"
      className={cn("inline-block shrink-0", className)}
      aria-hidden="true"
    >
      {/* Top ring / string */}
      <line x1="12" y1="0" x2="12" y2="8" stroke={color} strokeWidth="1.2" />
      <circle cx="12" cy="10" r="2.5" fill={color} />

      {/* Lotus blossom body */}
      <path
        d="M12 14C12 14 8 18 8 22C8 24.5 9.8 26.5 12 27.5C14.2 26.5 16 24.5 16 22C16 18 12 14 12 14Z"
        fill={color}
      />
      <path
        d="M6 17C6 17 4 21 6 24C7 26 9.5 26.5 10 26.5C9.5 24.5 9 22 9.5 20C10 18 11.5 16 11.5 16C10 15.5 6 17 6 17Z"
        fill={color}
        fillOpacity="0.6"
      />
      <path
        d="M18 17C18 17 20 21 18 24C17 26 14.5 26.5 14 26.5C14.5 24.5 15 22 14.5 20C14 18 12.5 16 12.5 16C14 15.5 18 17 18 17Z"
        fill={color}
        fillOpacity="0.6"
      />

      {/* Hanging tassel strands */}
      <line x1="12" y1="28" x2="12" y2="38" stroke={color} strokeWidth="1" strokeDasharray="1.5 1.5" />
      <line x1="9" y1="27" x2="8" y2="35" stroke={color} strokeWidth="0.8" strokeDasharray="1.5 1.5" />
      <line x1="15" y1="27" x2="16" y2="35" stroke={color} strokeWidth="0.8" strokeDasharray="1.5 1.5" />
      <circle cx="12" cy="39" r="1.5" fill={color} />
      <circle cx="8" cy="36" r="1" fill={color} />
      <circle cx="16" cy="36" r="1" fill={color} />
    </svg>
  );
}

