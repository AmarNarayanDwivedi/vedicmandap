import { cn } from "@/lib/utils";

interface CornerMandalaProps {
  corner?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  size?: number;
  className?: string;
  color?: string;
  opacity?: number;
}

/**
 * CornerMandala — Large ornate mandala corner bracket
 * Matching item 6(a) on the Ornament Styleboard.
 */
export function CornerMandala({
  corner = "top-left",
  size = 120,
  className,
  color = "#B08D4F",
  opacity = 0.25,
}: CornerMandalaProps) {
  const rotationClasses = {
    "top-left": "",
    "top-right": "rotate-90 origin-center",
    "bottom-right": "rotate-180 origin-center",
    "bottom-left": "-rotate-90 origin-center",
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none select-none", rotationClasses[corner], className)}
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* Concentric Quarter Arcs */}
      <path d="M0 100 A100 100 0 0 0 100 0" stroke={color} strokeWidth="1" />
      <path d="M0 85 A85 85 0 0 0 85 0" stroke={color} strokeWidth="0.75" strokeDasharray="2 3" />
      <path d="M0 70 A70 70 0 0 0 70 0" stroke={color} strokeWidth="1.2" />
      <path d="M0 50 A50 50 0 0 0 50 0" stroke={color} strokeWidth="0.75" />
      <path d="M0 32 A32 32 0 0 0 32 0" stroke={color} strokeWidth="1" strokeDasharray="3 3" />
      <path d="M0 18 A18 18 0 0 0 18 0" stroke={color} strokeWidth="1.2" />

      {/* Radiating Petal Accents */}
      <g stroke={color} strokeWidth="0.8">
        <path d="M12 48 Q 28 40 48 12" />
        <path d="M18 64 Q 40 45 64 18" />
        <path d="M22 78 Q 50 50 78 22" />
      </g>

      {/* Little floral dots along outer arc */}
      <circle cx="8" cy="92" r="2" fill={color} />
      <circle cx="28" cy="88" r="2" fill={color} />
      <circle cx="50" cy="78" r="2" fill={color} />
      <circle cx="70" cy="62" r="2" fill={color} />
      <circle cx="88" cy="40" r="2" fill={color} />
      <circle cx="95" cy="18" r="2" fill={color} />
    </svg>
  );
}

