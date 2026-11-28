import React from "react";
import Link from "next/link";
import { LotusIcon, DiyaIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";

interface UpcomingPoojasSectionProps {
  locationName: string;
  citySlug?: string;
  currentPoojaSlug?: string;
}

const UPCOMING_POOJAS = [
  {
    slug: "griha-pravesh-pooja",
    title: "Griha Pravesh Pooja",
    nativeTitle: "गृहप्रवेश पूजा व वास्तु शांती",
    desc: "Auspicious housewarming rituals with Navgraha Homa, Vastu Pujan, and holy cow entrance to bring prosperity and peace into your new home.",
    fallbackHref: "/weddings/post-wedding-ceremonies",
    tag: "Most Popular",
  },
  {
    slug: "engagement-ceremony",
    title: "Engagement Ceremony (Sagai)",
    nativeTitle: "वाङ्निश्चय / साखरपुडा विधी",
    desc: "Traditional Vedic engagement, ring exchange, and mutual sankalp binding both families with sacred blessings.",
    fallbackHref: "/weddings/engagement-ceremony",
    tag: "Pre-Wedding",
  },
  {
    slug: "pre-wedding-poojas",
    title: "Pre-Wedding Poojas",
    nativeTitle: "हळद, मांडव व गौरी गणपती पूजन",
    desc: "Haldi ceremony, Gauri Ganesh pujan, Kuldevi sthapana, and Graha Shanti rites conducted prior to the marriage day.",
    fallbackHref: "/weddings/pre-wedding-poojas",
    tag: "Essential",
  },
  {
    slug: "satyanarayan-katha-pooja",
    title: "Satyanarayan Katha & Pooja",
    nativeTitle: "श्री सत्यनारायण महापूजा",
    desc: "Sacred monthly or post-wedding thanksgiving katha, havan, and prasad distribution for enduring family harmony.",
    fallbackHref: "/weddings/post-wedding-ceremonies",
    tag: "Divine Blessing",
  },
  {
    slug: "muhurat-and-kundali-matching",
    title: "Vivah Muhurat & Kundali Matching",
    nativeTitle: "विवाह मुहूर्त व पत्रिका मिलन",
    desc: "Accurate Gun Milan, Dosha parihar guidance, and auspicious Lagna calculation by experienced Vedic astrologers.",
    fallbackHref: "/weddings/muhurat-and-kundali-matching",
    tag: "Vedic Astrology",
  },
  {
    slug: "vastu-shanti-navgraha-homa",
    title: "Vastu Shanti & Navgraha Homa",
    nativeTitle: "वास्तु शांती व नवग्रह होम",
    desc: "Purification of land and dwelling, pacifying nine celestial planetary influences with pure ghee ahutis and Vedic mantras.",
    fallbackHref: "/weddings/post-wedding-ceremonies",
    tag: "Harmonizing",
  },
];

export function UpcomingPoojasSection({
  locationName,
  citySlug,
  currentPoojaSlug,
}: UpcomingPoojasSectionProps) {
  const poojaItems = UPCOMING_POOJAS.filter((p) => p.slug !== currentPoojaSlug).map((p) => ({
    ...p,
    href: citySlug ? `/destinations/${citySlug}/poojas/${p.slug}` : p.fallbackHref,
  }));

  const cards =
    currentPoojaSlug && citySlug
      ? [
        {
          slug: "shubh-vivah",
          title: "Shubh Vivah (Wedding Ceremony)",
          nativeTitle: "शुभ विवाह व सप्तपदी विधी",
          desc: `Complete Vedic wedding ceremony in ${locationName} with Kanyadaan, Vivah Homa, Saptapadi, and pure samagri.`,
          href: `/destinations/${citySlug}`,
          tag: "Main Wedding",
        },
        ...poojaItems,
      ]
      : poojaItems;

  return (
    <section className="rounded-3xl border border-[#DFD2BC] bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
      <div className="w-full">
        <Reveal>
          <div className="max-w-2xl text-left mb-7 sm:mb-8">
            <div className="flex items-center gap-2 mb-2">
              <LotusIcon size={18} className="text-[#B45309]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A5B13]">
                Complete Ceremonial Services
              </span>
            </div>
            <h2 className="font-heading font-normal text-2xl sm:text-3xl text-[#1F1D1A] tracking-tight">
              {currentPoojaSlug
                ? `Wedding & Other Auspicious Poojas in ${locationName}`
                : `Other Auspicious Poojas in ${locationName}`}
            </h2>
            <p className="text-xs sm:text-sm text-[#3F3A34] mt-1.5 font-body">
              From Shubh Vivah and Sagai to Griha Pravesh and Satyanarayan, our Gurukul Acharyas conduct all traditional Hindu rituals with equal devotion.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {cards.map((pooja, i) => (
            <Reveal key={pooja.slug} delay={i * 0.06} distance={20}>
              <SpotlightCard className="h-full rounded-2xl bg-[#FFFDF8] border border-[#E2D5BE] shadow-2xs hover:shadow-md hover:border-[#B08D4F] hover:-translate-y-0.5 transition-all duration-300">
                <Link
                  href={pooja.href}
                  className="group p-5 flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#9A5B13] px-2.5 py-0.5 rounded-full bg-[#FAF6EE] border border-[#DFD2BC]">
                        {pooja.tag}
                      </span>
                      <DiyaIcon size={15} className="text-[#B08D4F] group-hover:text-[#9A5B13] transition-colors" />
                    </div>

                    <h3 className="font-heading text-lg sm:text-xl text-[#1F1D1A] font-medium group-hover:text-[#7A1E1A] transition-colors leading-snug mb-1">
                      {pooja.title}
                    </h3>

                    <span className="font-[family-name:var(--font-devanagari)] text-sm text-[#8F2420] font-semibold block mb-2">
                      {pooja.nativeTitle}
                    </span>

                    <p className="text-xs sm:text-sm text-[#2B2723] leading-relaxed font-body">
                      {pooja.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3.5 text-xs font-semibold text-[#8F2420] group-hover:text-[#7A1E1A] mt-4 border-t border-[#E8DFD3]">
                    <span>Explore Pooja Details</span>
                    <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </div>
                </Link>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
