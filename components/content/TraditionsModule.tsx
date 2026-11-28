"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { m, AnimatePresence } from "motion/react";
import { ArchPanel } from "@/components/ornaments/ArchPanel";
import { ArrowRightIcon, GlobeIcon, LotusIcon, ShieldCheckIcon } from "@/components/ui/icons";

interface TraditionInfo {
  id: string;
  name: string;
  devanagari: string;
  slug: string;
  region: string;
  image: string;
  tagline: string;
  description: string;
  keyRituals: string[];
  attire: string;
  languages: string[];
}

const TRADITIONS: TraditionInfo[] = [
  {
    id: "maharashtrian",
    name: "Maharashtrian",
    devanagari: "महाराष्ट्रीय विवाह संस्कार",
    slug: "maharashtrian",
    region: "Maharashtra & Deccan",
    image: "/images/traditions/tradition-maharashtrian.avif",
    tagline: "Sacred Simplicity & Shastric Antarpat",
    description:
      "Deeply rooted in Smarta traditions, the Marathi Vivah Sanskar emphasizes punctual muhurat adherence, the sacred Antarpat barrier recitation, familial warmth, and pristine Mangalashtaka hymns.",
    keyRituals: ["Seemant Pujan", "Antarpat & Mangalashtaka", "Kanyadaan", "Saptapadi & Karma Samapti"],
    attire: "Nauvari silk paithani saree and mundavalya pearls",
    languages: ["Marathi", "Sanskrit", "English"],
  },
  {
    id: "north-indian",
    name: "North Indian",
    devanagari: "उत्तर भारतीय वैदिक विवाह",
    slug: "north-indian",
    region: "North & Central India",
    image: "/images/traditions/north-indian.avif",
    tagline: "Regal Elegance & Shukla Yajur Veda Rites",
    description:
      "A grand celebration following traditional Vedic Sanatan rites. Features the sacred Agni Parikrama, Jaimala, Kanyadaan, and Saptapadi vows, chanted with resonant Sanskrit cadence.",
    keyRituals: ["Jaimala & Milni", "Kanyadaan & Gathbandhan", "Saat Phera around Sacred Agni", "Sindoor Daan & Aashirwad"],
    attire: "Banarasi silk lehenga, royal sherwani with safa",
    languages: ["Hindi", "Sanskrit", "English"],
  },
  {
    id: "marwari",
    name: "Marwari",
    devanagari: "मारवाड़ी विवाह परंपरा",
    slug: "marwari",
    region: "Rajasthan & Marwar",
    image: "/images/traditions/marwari.avif",
    tagline: "Timeless Royal Rituals & Toran Bandhan",
    description:
      "Distinguished by ceremonial grandeur, auspicious Toran touch, and heartfelt Phera traditions conducted with strict observance of auspicious nakshatras and gotra harmony.",
    keyRituals: ["Toran Marna", "Kanyadaan with silver coin", "Chunari & Phera", "Sirguthi & Griha Pravesh"],
    attire: "Traditional poshak with intricate gota patti embroidery",
    languages: ["Marwari / Rajasthani", "Hindi", "Sanskrit"],
  },
  {
    id: "gujarati",
    name: "Gujarati",
    devanagari: "ગુજરાતી વૈદિક લગ્ન",
    slug: "gujarati",
    region: "Gujarat & Western Coast",
    image: "/images/traditions/tradition-gujarati.avif",
    tagline: "Joyful Devotion & Sacred Hastamelap",
    description:
      "A vibrant celebration anchored in Vedic sanctity. Highlights include Ponkvu welcoming, Jaimala, Madhuparka offering, and the Four Mangal Pheras symbolizing the four purusharthas (Dharma, Artha, Kama, Moksha).",
    keyRituals: ["Ponkvu Welcoming", "Madhuparka Offering", "Hasta Melap (Sacred Cord)", "Char Mangal Pheras"],
    attire: "Panetar saree with red gharchola border",
    languages: ["Gujarati", "Hindi", "Sanskrit"],
  },
  {
    id: "south-indian",
    name: "South Indian",
    devanagari: "ದಕ್ಷಿಣ ಭಾರತೀಯ ವೈದಿಕ ವಿವಾಹ",
    slug: "south-indian",
    region: "Tamil, Telugu, Kannada & Kerala Lineages",
    image: "/images/traditions/tradition-south-indian.avif",
    tagline: "Vedic Chanting & Mangalya Dharanam",
    description:
      "Conducted according to ancient Apastamba or Bodhayana sutras. Features melodious nadaswaram accompaniment, Kasi Yatra, Oonjal swaying, and the sacred Mangalya Dharanam binding.",
    keyRituals: ["Kasi Yatra", "Oonjal (Swing Ritual)", "Kanyadaanam & Mangalya Dharanam", "Sapta Padi & Arundhati Viewing"],
    attire: "Pure Kanjeevaram silk saree and veshti with angavastram",
    languages: ["Tamil", "Telugu", "Kannada", "Sanskrit", "English"],
  },
];

export function TraditionsModule() {
  const [activeTab, setActiveTab] = useState(TRADITIONS[0].id);
  const activeTradition = TRADITIONS.find((t) => t.id === activeTab) || TRADITIONS[0];

  return (
    <div className="w-full">
      {/* Section Header with View All Link */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div className="max-w-2xl">
          <p className="eyebrow mb-2">Regional Heritage & Lineage</p>
          <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[42px] text-charcoal leading-[1.18] mb-3">
            Regional Customs United by One Sacred Vedic Root
          </h2>
          <p className="text-charcoal/75 text-sm sm:text-base leading-relaxed font-body">
            Our Acharyas are initiates of distinct regional customs, ensuring your ancestors&apos; rituals are observed with complete shastric authenticity and profound meaning.
          </p>
        </div>
        <Link
          href="/traditions"
          className="text-sm font-medium text-charcoal/80 hover:text-gold transition-colors inline-flex items-center gap-1.5 shrink-0 self-start md:self-auto hover-underline-gold"
        >
          <span>Explore All Traditions</span>
          <ArrowRightIcon size={14} />
        </Link>
      </div>

      {/* Tabs Selector with Sliding Gliding Pill */}
      <div className="flex flex-wrap gap-2.5 mb-10" role="tablist" aria-label="Regional Vedic traditions">
        {TRADITIONS.map((tradition) => {
          const isSelected = tradition.id === activeTab;
          return (
            <button
              key={tradition.id}
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTab(tradition.id)}
              className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${isSelected ? "text-white" : "text-charcoal/80 hover:text-charcoal bg-[#FFFDF8] border border-gold/40 hover:border-gold"
                }`}
            >
              {isSelected && (
                <m.div
                  layoutId="tradition-pill"
                  className="absolute inset-0 rounded-full bg-vermilion shadow-2xs z-0"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <span>{tradition.name}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Open Editorial Showcase (No Boxy Outer Card) */}
      <div className="pt-8 border-t border-gold/25 relative">
        {/* Soft background watermark */}
        <div className="absolute right-4 top-4 opacity-[0.06] pointer-events-none select-none font-serif text-8xl text-gold-dark" aria-hidden="true">
          ॐ
        </div>

        <AnimatePresence mode="wait">
          <m.div
            key={activeTradition.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left: Arch Masked Image */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md aspect-[4/3] sm:aspect-[4/3] relative rounded-2xl overflow-hidden shadow-md border border-gold/30">
                <ArchPanel withKeyline withWatermark className="w-full h-full">
                  <Image
                    src={activeTradition.image}
                    alt={`${activeTradition.name} Vedic Wedding Ceremony`}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 450px"
                  />
                </ArchPanel>
              </div>
            </div>

            {/* Right: Content Details */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6527]">
                    {activeTradition.tagline}
                  </span>
                  <span className="text-xs text-charcoal/40">·</span>
                  <span className="text-xs text-charcoal/60 font-medium">
                    {activeTradition.region}
                  </span>
                </div>
                <div className="flex items-baseline gap-3">
                  <h3 className="font-heading font-normal text-2xl sm:text-3xl lg:text-[34px] text-charcoal leading-tight">
                    {activeTradition.name} Vivah Sanskar
                  </h3>
                  <span className="text-xs text-gold-dark font-devanagari opacity-75 hidden sm:inline">
                    {activeTradition.devanagari}
                  </span>
                </div>
              </div>

              <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed font-body">
                {activeTradition.description}
              </p>

              {/* Languages Supported */}
              <div className="flex items-center gap-2 text-xs text-charcoal/70">
                <GlobeIcon size={14} className="text-gold shrink-0" />
                <span className="font-medium text-charcoal/90">Spoken Commentary:</span>
                <span>{activeTradition.languages.join(" · ")}</span>
              </div>

              {/* Key Rituals Chips */}
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-charcoal/75 block mb-2">
                  Sacred Customary Highlights
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeTradition.keyRituals.map((ritual, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-gold/40 text-xs text-charcoal/85 font-medium"
                    >
                      <LotusIcon size={12} className="text-gold" />
                      <span>{ritual}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Attire note */}
              <div className="p-3.5 rounded-xl bg-[#FAF6EE] border border-[#E8DFD3] text-xs text-charcoal/80 flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-gold/15 flex items-center justify-center text-gold shrink-0 mt-0.5">
                  <ShieldCheckIcon size={12} />
                </div>
                <div>
                  <strong className="text-charcoal font-medium">Customary Attire &amp; Adornment: </strong>
                  <span>{activeTradition.attire}</span>
                </div>
              </div>

              {/* Link to tradition page */}
              <div className="pt-2">
                <Link
                  href={`/traditions/${activeTradition.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-vermilion hover:text-[#8F2420] transition-colors group"
                >
                  <span className="font-heading tracking-wide">Explore Complete {activeTradition.name} Ritual Protocol</span>
                  <ArrowRightIcon size={14} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </m.div>
        </AnimatePresence>
      </div>

      {/* Shastric Vedic Root Note */}
      <p className="mt-6 text-center text-xs text-charcoal/60 italic font-body">
        All regional lineages preserve core Vedic Vivah Sanskar rites—Vivah Homa, Panigrahana, and Saptapadi—while honoring cherished ancestral customs.
      </p>
    </div>
  );
}
