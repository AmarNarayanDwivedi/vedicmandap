import { cn } from "@/lib/utils";
import { ShieldCheckIcon, LocationPinIcon, LotusIcon, DiyaIcon } from "@/components/ui/icons";

export interface TrustBarItem {
  key: string;
  title: string;
  subtitle: string;
  icon: typeof ShieldCheckIcon;
}

const DEFAULT_TRUST_ITEMS: TrustBarItem[] = [
  {
    key: "acharyas",
    title: "Initiated Acharyas",
    subtitle: "Rig, Yajur & Smarta Lineage",
    icon: ShieldCheckIcon,
  },
  {
    key: "pan-india",
    title: "Pan-India Concierge",
    subtitle: "40+ Heritage Cities & Metros",
    icon: LocationPinIcon,
  },
  {
    key: "rituals",
    title: "Authentic Vedic Rites",
    subtitle: "Pristine Sanskrit & Pure Samagri",
    icon: LotusIcon,
  },
  {
    key: "pricing",
    title: "Transparent Investment",
    subtitle: "Zero Hidden Dakshina Guarantee",
    icon: DiyaIcon,
  },
];

interface TrustBarProps {
  className?: string;
  items?: TrustBarItem[];
}

/**
 * World-Class 4-column luxury trust bar.
 * Uses crisp gold vector SVGs, subtle antique gold hairlines, and editorial typography.
 */
export function TrustBar({
  className,
  items = DEFAULT_TRUST_ITEMS,
}: TrustBarProps) {
  return (
    <div
      className={cn(
        "w-full bg-[#FAF9F5] border-y border-[#EAE3D2]/70 relative z-10 shadow-[0_2px_12px_rgba(31,29,26,0.03)]",
        className
      )}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-[#E2D5BE]/70 [&>*:nth-child(odd)]:border-r [&>*:nth-child(-n+2)]:border-b lg:[&>*:nth-child(-n+2)]:border-b-0 lg:[&>*:not(:last-child)]:border-r">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.key}
                className="flex items-center gap-2.5 sm:gap-3.5 py-3.5 sm:py-6 px-2.5 sm:px-6 border-[#E2D5BE]/70 group transition-colors duration-200 hover:bg-[#FFFDF8]/80"
              >
                {/* Crisp Gold Vector Medallion */}
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#FFFDF8] border border-gold/40 flex items-center justify-center text-gold shrink-0 group-hover:scale-105 group-hover:border-gold group-hover:shadow-2xs transition-all duration-300">
                  <Icon size={18} strokeWidth={1.5} className="sm:w-5 sm:h-5" />
                </div>

                {/* Editorial Typography */}
                <div className="min-w-0">
                  <p className="font-heading text-[13px] sm:text-[16px] text-charcoal font-medium leading-tight group-hover:text-gold-dark transition-colors">
                    {item.title}
                  </p>
                  <p className="text-[11px] sm:text-xs text-charcoal/65 font-body mt-0.5 sm:truncate leading-snug tracking-wide">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default TrustBar;
