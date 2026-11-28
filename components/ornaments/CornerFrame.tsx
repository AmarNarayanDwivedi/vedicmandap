import { cn } from "@/lib/utils";

interface CornerFrameProps {
  corner?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  size?: number;
  className?: string;
  color?: string;
}

/**
 * CornerFrame — Fine gold L-bracket corner with floral motif
 * Matching item 6(b) on the Ornament Styleboard.
 */
export function CornerFrame({
  corner = "top-left",
  size = 24,
  className,
  color = "#B08D4F",
}: CornerFrameProps) {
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
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none select-none", rotationClasses[corner], className)}
      aria-hidden="true"
    >
      {/* Outer corner arms */}
      <path
        d="M2 30V4C2 2.89543 2.89543 2 4 2H30"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Inner offset hairline */}
      <path
        d="M6 24V8C6 6.89543 6.89543 6 8 6H24"
        stroke={color}
        strokeWidth="0.8"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      {/* Corner floral finial dot */}
      <circle cx="10" cy="10" r="1.8" fill={color} fillOpacity="0.8" />
      {/* Small diamond accent */}
      <path
        d="M20 2L22 4L20 6L18 4Z"
        fill={color}
        fillOpacity="0.8"
      />
      <path
        d="M2 20L4 22L2 24L0 22Z"
        fill={color}
        fillOpacity="0.8"
      />
    </svg>
  );
}

