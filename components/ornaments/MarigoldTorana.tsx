import Image from "next/image";
import { cn } from "@/lib/utils";

interface MarigoldToranaProps {
  className?: string;
  /** Height in pixels of the torana banner (default: 56px) */
  height?: number;
  /** Whether the surface underneath is dark (e.g. CTA band) or light (hero ivory) */
  variant?: "light" | "dark";
}

/**
 * MarigoldTorana — Authentic photographic Indian wedding torana featuring
 * sacred marigold garlands, mango leaves, and jasmine strands.
 * Used exclusively at the top edge of the Hero and just above the final CTA band.
 */
export function MarigoldTorana({
  className,
  height = 54,
  variant = "light",
}: MarigoldToranaProps) {
  return (
    <div
      className={cn(
        "w-full overflow-hidden pointer-events-none select-none relative z-20",
        variant === "light" ? "mix-blend-multiply" : "",
        className
      )}
      style={{ height: `${height}px` }}
      aria-hidden="true"
    >
      <div
        className="w-full h-full bg-repeat-x bg-top"
        style={{
          backgroundImage: `url('/images/ornaments/borders/Marigold Jasmine Floral Toran.avif')`,
          backgroundSize: `auto ${height}px`,
          backgroundRepeat: "repeat-x",
        }}
      />
    </div>
  );
}

