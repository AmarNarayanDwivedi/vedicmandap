import Link from "next/link";
import Image from "next/image";
import type { Acharya } from "@/content/schemas/acharya";
import { ArrowRightIcon, ShieldCheckIcon, GlobeIcon } from "@/components/ui/icons";

interface AcharyaCardProps {
  acharya: Acharya;
  variant?: "compact" | "full" | "city-card";
}

function getInitials(name: string): string {
  const clean = name.replace(/^Acharya\s+/i, "").replace(/\s+Ji$/i, "").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  if (parts.length === 1 && parts[0].length >= 2) {
    return ("A" + parts[0][0]).toUpperCase();
  }
  return "VA";
}

export function AcharyaCard({ acharya, variant = "full" }: AcharyaCardProps) {
  const initials = getInitials(acharya.name);
  const photoSrc = acharya.photo?.src;

  if (variant === "compact") {
    return (
      <Link
        href={`/acharyas/${acharya.slug}`}
        className="group flex items-center gap-4 bg-[#FFFDF8] border border-[#E8DFD3] rounded-2xl p-4 hover:border-gold/60 hover:-translate-y-1 hover:shadow-sm transition-all duration-200"
      >
        <div className="w-14 h-14 rounded-full relative overflow-hidden bg-[#FAF6EE] border border-gold/40 flex-shrink-0 flex items-center justify-center">
          {photoSrc ? (
            <Image
              src={photoSrc}
              alt={acharya.photo?.alt || acharya.name}
              fill
              className="object-cover object-center"
            />
          ) : (
            <span className="font-heading font-normal text-xl text-gold">{initials}</span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] uppercase tracking-wider text-gold-dark font-medium">{acharya.title}</p>
          <h3 className="font-heading font-normal text-lg text-charcoal group-hover:text-gold transition-colors truncate">
            {acharya.name}
          </h3>
          {acharya.statsVerified && (
            <p className="text-xs text-charcoal/60">{acharya.yearsOfExperience}+ years practice</p>
          )}
        </div>
        <div className="w-8 h-8 rounded-full bg-sand/30 flex items-center justify-center text-charcoal/60 group-hover:bg-gold group-hover:text-white transition-colors">
          <ArrowRightIcon size={14} />
        </div>
      </Link>
    );
  }

  // Full / Default Card
  return (
    <div className="group bg-[#FFFDF8] border border-[#E8DFD3] rounded-3xl overflow-hidden hover:border-gold/70 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full">
      <div className="flex flex-col flex-grow">
        {/* Arch Frame Portrait or Monogram Sanctuary */}
        <div className="relative p-6 pb-4 flex flex-col items-center justify-center bg-gradient-to-b from-[#FAF6EE] to-[#FFFDF8] border-b border-[#E8DFD3]/80">
          <div className="relative w-40 h-48 rounded-t-full border border-gold/40 bg-[#FAF6EE] flex flex-col items-center justify-center shadow-inner overflow-hidden">
            {/* Offset keyline */}
            <div className="absolute inset-1.5 rounded-t-full border border-gold/25 pointer-events-none z-10" />

            {/* Gold sheen sweep across image on hover */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-gold/20 to-transparent pointer-events-none z-20" />

            {photoSrc ? (
              <Image
                src={photoSrc}
                alt={acharya.photo?.alt || `${acharya.name} Vedic Acharya`}
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 160px, 180px"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-4 text-center">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 32 32"
                  fill="none"
                  className="text-gold mb-2 shrink-0 opacity-85 group-hover:rotate-[8deg] transition-transform duration-300"
                  aria-hidden="true"
                >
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
                <span className="font-heading font-normal text-3xl tracking-widest text-charcoal/90 leading-none">
                  {initials}
                </span>
                <span className="text-[10px] font-sans uppercase tracking-[0.18em] text-[#8C6527] mt-2 font-medium">
                  Vedic Acharya
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-charcoal/60 uppercase tracking-widest mt-3 font-medium">
            <ShieldCheckIcon size={12} className="text-gold" />
            <span>Gurukul Trained · Lineage Vetted</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
              {acharya.title}
            </span>
            {acharya.traditions?.[0] && (
              <span className="text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAF6EE] text-charcoal/70 border border-[#E8DFD3]">
                {acharya.traditions[0]}
              </span>
            )}
          </div>

          <h3 className="font-heading font-normal text-2xl text-charcoal group-hover:text-gold transition-colors mb-2">
            {acharya.name}
          </h3>

          {/* Stats or Shastric Expertise */}
          {acharya.statsVerified ? (
            <p className="text-xs text-charcoal/75 mb-3 font-medium">
              {acharya.yearsOfExperience}+ Years Vedic Practice · {acharya.ceremoniesPerformed}+ Ceremonies
            </p>
          ) : (
            <p className="text-xs text-charcoal/65 mb-3 font-medium flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
              Rig, Yajur &amp; Regional Vivah Specialist
            </p>
          )}

          {/* Languages Chips with Globe icon */}
          {acharya.languages && acharya.languages.length > 0 && (
            <div className="flex items-center flex-wrap gap-1.5 mb-4">
              <GlobeIcon size={12} className="text-charcoal/40 mr-0.5" />
              {acharya.languages.map((lang) => (
                <span
                  key={lang}
                  className="inline-flex items-center text-[10px] px-2 py-0.5 rounded-full border border-[#E8DFD3] bg-[#FAF6EE] text-charcoal/75 font-medium"
                >
                  {lang}
                </span>
              ))}
            </div>
          )}

          {/* Bio clamped cleanly */}
          <p className="text-charcoal/70 text-xs sm:text-sm leading-relaxed line-clamp-2 font-body flex-grow">
            {acharya.bio}
          </p>
        </div>
      </div>

      {/* Card Footer / Action */}
      <div className="p-6 pt-0">
        <Link
          href={`/acharyas/${acharya.slug}`}
          className="inline-flex items-center justify-between w-full pt-4 border-t border-[#E8DFD3] text-sm font-medium text-charcoal group-hover:text-gold transition-colors"
        >
          <span className="font-heading tracking-wide">View Scholar Profile</span>
          <div className="w-8 h-8 rounded-full bg-[#FAF6EE] border border-[#E8DFD3] group-hover:border-gold group-hover:bg-gold group-hover:text-white flex items-center justify-center transition-all duration-200">
            <ArrowRightIcon size={13} />
          </div>
        </Link>
      </div>
    </div>
  );
}

export default AcharyaCard;
