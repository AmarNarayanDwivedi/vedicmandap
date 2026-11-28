import Link from "next/link";
import Image from "next/image";
import type { Service } from "@/content/schemas/service";
import { ArrowRightIcon } from "@/components/ui/icons";
import { TiltCard } from "@/components/motion/TiltCard";

const SERVICE_IMAGES: Record<string, string> = {
  "engagement-ceremony": "/images/services/service-engagement.avif",
  "pre-wedding-poojas": "/images/services/service-pre-wedding.avif",
  "wedding-ceremony": "/images/services/service-vivah.avif",
  "muhurat-and-kundali-matching": "/images/services/service-muhurat.avif",
  "post-wedding-ceremonies": "/images/services/service-post-wedding.avif",
};

const DISPLAY_TITLES: Record<string, string> = {
  "engagement-ceremony": "Engagement & Sagai",
  "pre-wedding-poojas": "Pre-Wedding Poojas",
  "wedding-ceremony": "The Vivah Ceremony",
  "muhurat-and-kundali-matching": "Muhurat & Kundali",
  "post-wedding-ceremonies": "Post-Wedding Rites",
};

const SHORT_DESCRIPTIONS: Record<string, string> = {
  "engagement-ceremony": "Vagdan, ring exchange & family blessings with Vedic sankalpa.",
  "pre-wedding-poojas": "Ganesh Pujan, Mandap Ropan, Haldi & Graha Shanti rites.",
  "wedding-ceremony": "Vivah Homa, Kanyadaan, Hastamelap & sacred Saptapadi vows.",
  "muhurat-and-kundali-matching": "Auspicious lagna calculation & gotra harmony by Gurukul scholars.",
  "post-wedding-ceremonies": "Griha Pravesh, Satyanarayan blessings & kuldevata pujan.",
};

interface ServiceCardProps {
  service: Service;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const imageSrc = SERVICE_IMAGES[service.slug] || "/images/services/service-vivah.avif";
  const title = DISPLAY_TITLES[service.slug] || service.shortTitle || service.title;
  const description = SHORT_DESCRIPTIONS[service.slug] || service.summary || service.directAnswer;
  const numeral = `0${index + 1}`;

  // Subtle alternating vertical offset on desktop for editorial rhythm
  const isStaggered = index % 2 === 1;

  return (
    <TiltCard maxTilt={3} className="h-full w-full">
      <Link
        href={`/weddings/${service.slug}`}
        className={`group relative flex flex-col justify-between
          hover:-translate-y-1.5 transition-all duration-300 w-full h-full ${
            isStaggered ? "xl:translate-y-4" : "xl:translate-y-0"
          }`}
      >
        {/* Open Arched Ceremony Portrait (No Boxy Outer Card) */}
        <div className="relative w-full aspect-[4/5] rounded-t-[130px] rounded-b-xl overflow-hidden border border-gold/45 group-hover:border-gold shadow-[0_10px_30px_rgba(31,29,26,0.08)] group-hover:shadow-[0_16px_40px_rgba(176,141,79,0.2)] transition-all duration-300 bg-sand/30">
          <Image
            src={imageSrc}
            alt={`${title} — Vedic ceremony`}
            fill
            className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
          />
          {/* Subtle multi-stop gradient for contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />

          {/* Golden Step Numeral */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#FFFDF8]/95 backdrop-blur-xs border border-gold/60 flex items-center justify-center shadow-xs">
            <span className="font-heading text-xs font-semibold text-charcoal">
              {numeral}
            </span>
          </div>

          {/* Ceremony Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
            <p className="text-[10px] uppercase tracking-[0.18em] text-gold-light font-semibold mb-1 drop-shadow-sm">
              Stage {numeral}
            </p>
            <h3 className="font-heading font-normal text-lg sm:text-xl text-[#FFFDF8] leading-tight group-hover:text-gold-light transition-colors drop-shadow-sm">
              {title}
            </h3>
          </div>
        </div>

        {/* Borderless Editorial Description & Link */}
        <div className="pt-4 px-1 flex flex-col justify-between flex-grow gap-2.5 text-center">
          <p className="text-xs sm:text-[13px] text-ink-muted font-body leading-relaxed">
            {description}
          </p>
          <span className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-vermilion group-hover:text-vermilion-dk transition-colors">
            <span>Explore Rites</span>
            <ArrowRightIcon size={12} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}

export default ServiceCard;
