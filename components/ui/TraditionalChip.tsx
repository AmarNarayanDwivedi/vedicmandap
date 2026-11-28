"use client";

import { cn } from "@/lib/utils";
import { LocationPinIcon, GlobeIcon } from "@/components/ui/icons";

interface TraditionalChipProps {
  label: string;
  variant?: "outline" | "service" | "city" | "language";
  selected?: boolean;
  as?: "button" | "span";
  onClick?: () => void;
  className?: string;
}

/**
 * Pill-shaped tag chip matching the Brand Style Guide:
 * - Service tags: Filled sand with gold border ("Wedding Ceremony", "Vedic Tradition")
 * - City chips: With pin icon
 * - Language chips: With globe icon
 * - Selected state: Vermilion fill with white text
 */
export function TraditionalChip({
  label,
  variant = "outline",
  selected = false,
  as: Tag = "span",
  onClick,
  className,
}: TraditionalChipProps) {
  const base =
    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all duration-150 border";

  let variantStyle = "bg-transparent border-gold/45 text-charcoal/80 hover:border-gold hover:text-charcoal";

  if (variant === "service") {
    variantStyle = "bg-[#EFE7D8]/80 border-gold/60 text-charcoal shadow-2xs";
  } else if (variant === "city" || variant === "language") {
    variantStyle = "bg-[#FAF6EE] border-[#EFE7D8] hover:border-gold/60 text-charcoal/85";
  }

  const selectedStyle = "bg-vermilion border-vermilion text-white shadow-2xs";

  const appliedStyle = selected ? selectedStyle : variantStyle;

  const content = (
    <>
      {variant === "city" && <LocationPinIcon size={12} className={selected ? "text-white" : "text-gold"} />}
      {variant === "language" && <GlobeIcon size={12} className={selected ? "text-white" : "text-gold"} />}
      <span>{label}</span>
    </>
  );

  if (Tag === "button") {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(base, appliedStyle, "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer", className)}
        aria-pressed={selected}
      >
        {content}
      </button>
    );
  }

  return (
    <span className={cn(base, appliedStyle, className)}>
      {content}
    </span>
  );
}
