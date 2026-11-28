import Image from "next/image";
import { cn } from "@/lib/utils";

interface PaisleyCornerProps {
  /** Which corner to place the ornament */
  corner?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  className?: string;
  /** Size in px, default 200 */
  size?: number;
  /** Opacity, default 0.07 */
  opacity?: number;
  /** Use the real AVIF corner ornament image instead of SVG */
  useRealImage?: boolean;
}

/**
 * Decorative paisley corner accent — rendered as an inline SVG at very low opacity.
 * Position with `absolute` and the relevant inset classes on the parent.
 */
export function PaisleyCorner({
  corner = "top-right",
  className,
  size = 200,
  opacity = 0.07,
  useRealImage = false,
}: PaisleyCornerProps) {
  const rotations: Record<PaisleyCornerProps["corner"] & string, number> = {
    "top-right": 90,
    "top-left": 0,
    "bottom-left": 270,
    "bottom-right": 180,
  };

  const rotation = rotations[corner];

  if (useRealImage) {
    return (
      <Image
        src="/images/ornaments/corners/small corner with lotus and solid border.avif"
        alt=""
        width={size}
        height={size}
        aria-hidden="true"
        className={cn("pointer-events-none select-none object-contain", className)}
        style={{ opacity, transform: `rotate(${rotation}deg)` }}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
      style={{ opacity, transform: `rotate(${rotation}deg)` }}
    >
      {/* Main paisley teardrop */}
      <path
        d="M160 40 C160 40 180 80 160 120 C145 150 110 165 80 150 C50 135 35 105 45 75 C55 45 85 30 115 35 C130 37 145 42 160 40Z"
        stroke="#B08D4F"
        strokeWidth="1.2"
        fill="none"
      />
      {/* Inner curl */}
      <path
        d="M120 60 C120 60 140 85 125 110 C115 128 95 135 80 125 C65 115 60 95 70 80 C80 65 100 58 120 60Z"
        stroke="#B08D4F"
        strokeWidth="0.9"
        fill="none"
      />
      {/* Tip curl */}
      <path
        d="M155 42 C150 55 138 58 135 52 C132 46 140 38 155 42Z"
        stroke="#B08D4F"
        strokeWidth="0.8"
        fill="none"
      />
      {/* Leaf sprigs */}
      <path
        d="M70 160 C70 160 60 175 50 180 M80 155 C75 168 68 178 60 185"
        stroke="#B08D4F"
        strokeWidth="0.7"
        strokeLinecap="round"
        fill="none"
      />
      {/* Small flower dots */}
      <circle cx="90" cy="95" r="2.5" fill="#B08D4F" />
      <circle cx="105" cy="88" r="1.5" fill="#B08D4F" />
      <circle cx="78" cy="108" r="1.5" fill="#B08D4F" />
      {/* Corner cluster */}
      <path
        d="M185 10 C185 10 178 25 170 20 C165 17 168 8 185 10Z"
        stroke="#B08D4F"
        strokeWidth="0.6"
        fill="none"
      />
      <path
        d="M195 25 C190 35 180 32 182 25 C184 18 195 18 195 25Z"
        stroke="#B08D4F"
        strokeWidth="0.6"
        fill="none"
      />
    </svg>
  );
}
