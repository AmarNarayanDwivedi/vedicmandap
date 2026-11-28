import Image from "next/image";
import { cn } from "@/lib/utils";

export type OrnamentVariant =
  | "lotus"
  | "lotus-diya"
  | "lotus-leaves"
  | "diamond"
  | "repeating-lotus";

const ORNAMENT_PATHS: Record<OrnamentVariant, string> = {
  lotus: "/images/ornaments/borders/center lotus border with solid lines.avif",
  "lotus-diya":
    "/images/ornaments/borders/center lotus with diya  border with solid  line.avif",
  "lotus-leaves":
    "/images/ornaments/borders/center lotus with leaves border with solid line.avif",
  diamond: "/images/ornaments/borders/Central diamond ornament divider.avif",
  "repeating-lotus":
    "/images/ornaments/borders/Repeating lotus border with solid and dashed lines.avif",
};

interface OrnamentDividerProps {
  variant?: OrnamentVariant;
  className?: string;
  inverted?: boolean;
}

/**
 * Renders illustrated Vedic border & divider ornaments from /public/images/ornaments/borders.
 */
export function OrnamentDivider({
  variant = "lotus",
  className,
  inverted = false,
}: OrnamentDividerProps) {
  return (
    <div
      className={cn(
        "w-full flex items-center justify-center pointer-events-none select-none overflow-hidden",
        className
      )}
      aria-hidden="true"
    >
      <div className="relative w-full max-w-[520px] h-8 sm:h-10">
        <Image
          src={ORNAMENT_PATHS[variant]}
          alt=""
          fill
          className={cn(
            "object-contain",
            inverted ? "brightness-0 invert opacity-75" : "mix-blend-multiply opacity-85"
          )}
          sizes="(max-width: 640px) 90vw, 520px"
        />
      </div>
    </div>
  );
}
