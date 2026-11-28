"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Heart,
  Sparkles,
  Sun,
  Compass,
  Crown,
  Globe,
} from "lucide-react";
import { LotusIcon, DiyaIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { motionTokens } from "@/lib/motion/tokens";

import type { PoojaVidhiStep, PoojaIconName } from "@/lib/location-poojas";

const ICON_MAP: Record<PoojaIconName, React.ElementType> = {
  sparkles: Sparkles,
  heart: Heart,
  flame: Flame,
  compass: Compass,
  crown: Crown,
  sun: Sun,
};

interface CeremonyVidhiStepsProps {
  locationName: string;
  sectionTitle?: string;
  sectionSubtitle?: string;
  steps?: PoojaVidhiStep[];
}

const RITUAL_STEPS = [
  {
    step: "01",
    phase: "Opening Blessing",
    title: "Ganesh & Mandap Pujan",
    nativeTitle: "श्री गणेश पूजन व मंडप प्रतिष्ठा",
    desc: "Invoking Lord Ganesha to remove all obstacles, followed by sanctifying the sacred wedding mandap with holy water and Vedic mantras.",
    familyMoment: "Parents and elders join the opening Sankalp to bless the mandap.",
    icon: Sparkles,
  },
  {
    step: "02",
    phase: "Sacred Handover",
    title: "Kanyadaan & Hastamelap",
    nativeTitle: "कन्यादान व हस्तमिलाप",
    desc: "The sacred handover of the bride's hand by parents with holy kush grass and water, symbolizing the eternal spiritual union of two lineages.",
    familyMoment: "An emotional, deeply revered moment uniting both families and gotras.",
    icon: Heart,
  },
  {
    step: "03",
    phase: "Agni Witness",
    title: "Vivah Homa (Agni Sakshi)",
    nativeTitle: "विवाह होम व अग्नी प्रदक्षिणा",
    desc: "Lighting the sacred Agni Devata as the divine witness, offering pure ahutis of desi ghee and samagri for health, peace, and longevity.",
    familyMoment: "Pure organic desi cow ghee and herbs are offered with Vedic chants.",
    icon: Flame,
  },
  {
    step: "04",
    phase: "Seven Sacred Vows",
    title: "Saptapadi (Seven Sacred Steps)",
    nativeTitle: "सप्तपदी (सात फेरे व प्रतिज्ञा)",
    desc: "The couple takes seven steps together around the sacred fire, sealing seven solemn lifelong vows of nourishment, strength, prosperity, and fidelity.",
    familyMoment: "Every single vow is translated clearly in Marathi, Hindi, and English.",
    icon: Compass,
  },
  {
    step: "05",
    phase: "Marital Bond",
    title: "Mangalsutra & Sindoor Daan",
    nativeTitle: "मंगळसूत्र धारण व सिंदूर दान",
    desc: "The sacred black-beaded gold pendant is tied around the bride's neck with Vedic blessings, followed by the auspicious sindoor ceremony.",
    familyMoment: "Auspicious Mangalashtak and shubh chimes mark the sacred union.",
    icon: Crown,
  },
  {
    step: "06",
    phase: "Family Blessings",
    title: "Ashirwad & Kansar Sanskar",
    nativeTitle: "आचार्य व वडीलधाऱ्यांचा आशीर्वाद",
    desc: "Elder family members shower auspicious akshata and blessings on the newly wedded couple, concluding with sweet feeding and dakshina sankalp.",
    familyMoment: "Warm blessings from elders followed by traditional sweet Kansar.",
    icon: Sun,
  },
];

export function CeremonyVidhiSteps({
  locationName,
  sectionTitle,
  sectionSubtitle,
  steps,
}: CeremonyVidhiStepsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSteps =
    steps && steps.length > 0
      ? steps.map((s) => ({ ...s, icon: ICON_MAP[s.iconName] || Sparkles }))
      : RITUAL_STEPS;
  const current = activeSteps[activeIndex] || activeSteps[0];
  const ActiveIcon = current.icon;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? activeSteps.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === activeSteps.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="rounded-3xl border border-[#DFD2BC] bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
      <div className="w-full">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div className="max-w-2xl text-left">
              <div className="flex items-center gap-2 mb-2">
                <LotusIcon size={18} className="text-[#B45309]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A5B13]">
                  Shastric Sequence
                </span>
              </div>
              <h2 className="font-heading font-normal text-2xl sm:text-3xl text-[#1F1D1A] tracking-tight">
                {sectionTitle || `Sacred Wedding Rituals Conducted in ${locationName}`}
              </h2>
              <p className="text-xs sm:text-sm text-[#3F3A34] mt-2 font-body leading-relaxed">
                {sectionSubtitle || "Every ritual is conducted in accordance with authentic Vedic scriptures with clear bilingual explanations for all family members."}
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF6EE] border border-[#E2D5BE] text-[11px] font-medium text-charcoal/80 shrink-0 self-start sm:self-auto">
              <Globe size={13} className="text-gold-dark" />
              <span>Marathi · Hindi · English</span>
            </div>
          </div>
        </Reveal>

        {/* Interactive Sacred Ritual Stage */}
        <Reveal delay={0.08}>
          <div className="rounded-3xl bg-[#FAF6EE]/80 border border-[#E2D5BE] p-4 sm:p-6 lg:p-7 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
              {/* Left Rail: 6-Step Interactive Selector */}
              <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-2">
                {activeSteps.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const StepIcon = item.icon;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative text-left px-3.5 py-3 rounded-2xl transition-colors duration-200 cursor-pointer flex items-center gap-3 z-10 ${isActive
                          ? "text-charcoal"
                          : "text-charcoal/70 hover:text-charcoal hover:bg-[#FFFDF8]/60"
                        }`}
                    >
                      {isActive && (
                        <m.span
                          layoutId="vidhi-active-step-card"
                          transition={{ type: "spring", ...motionTokens.spring.stiff }}
                          className="absolute inset-0 rounded-2xl bg-[#FFFDF8] border border-[#D4A96A]/70 shadow-sm -z-10"
                        />
                      )}

                      {/* Active Left Accent Indicator */}
                      {isActive && (
                        <m.span
                          layoutId="vidhi-active-bar"
                          transition={{ type: "spring", ...motionTokens.spring.stiff }}
                          className="hidden lg:block absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-gradient-to-b from-[#D97706] to-[#B4322B]"
                        />
                      )}

                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-heading font-semibold shrink-0 transition-colors ${isActive
                            ? "bg-gradient-to-br from-[#D97706] to-[#B4322B] text-white shadow-2xs"
                            : "bg-white border border-[#E2D5BE] text-gold-dark"
                          }`}
                      >
                        {item.step}
                      </span>

                      <div className="min-w-0 flex-1">
                        <span className="block font-heading text-xs sm:text-sm font-medium leading-tight truncate">
                          {item.title}
                        </span>
                        <span className="hidden sm:block text-[11px] text-charcoal/55 truncate mt-0.5">
                          {item.phase}
                        </span>
                      </div>

                      <StepIcon
                        size={15}
                        className={`hidden sm:block shrink-0 transition-colors ${isActive ? "text-[#D97706]" : "text-gold/50"
                          }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Stage: Spotlight Ritual Card */}
              <div className="lg:col-span-7 flex">
                <SpotlightCard className="w-full rounded-3xl bg-[#FFFDF8] border border-[#E2D5BE] ring-1 ring-inset ring-[#B08D4F]/20 shadow-sm relative overflow-hidden flex flex-col justify-between">
                  {/* Top Gold-Vermilion Rim */}
                  <div className="h-1 w-full bg-gradient-to-r from-[#D97706] via-[#B4322B] to-[#D97706]" />

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between relative">
                    {/* Faint Watermark Numeral */}
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-6 font-heading text-[88px] sm:text-[112px] leading-none text-[#B08D4F]/10 select-none pointer-events-none"
                    >
                      {current.step}
                    </span>

                    <AnimatePresence mode="wait">
                      <m.div
                        key={current.step}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -14 }}
                        transition={{ duration: motionTokens.duration.fast, ease: motionTokens.easing.easeOutExpo }}
                        className="space-y-4 relative z-10"
                      >
                        {/* Phase & Step Pill */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[#B45309] text-[11px] font-semibold uppercase tracking-wider">
                            <ActiveIcon size={12} />
                            <span>{current.phase}</span>
                          </span>
                          <span className="text-[11px] font-semibold text-charcoal/50 uppercase tracking-wider">
                            Step {current.step} of 06
                          </span>
                        </div>

                        {/* Titles */}
                        <div>
                          <h3 className="font-heading text-2xl sm:text-3xl text-charcoal font-normal leading-snug">
                            {current.title}
                          </h3>
                          <p className="font-[family-name:var(--font-devanagari)] text-base sm:text-lg text-[#8F2420] font-medium mt-1">
                            {current.nativeTitle}
                          </p>
                        </div>

                        <div className="h-px w-full bg-[#EFE7D8]" />

                        {/* Description */}
                        <p className="text-sm sm:text-[15px] text-charcoal/80 leading-relaxed font-body">
                          {current.desc}
                        </p>

                        {/* Family Moment Callout */}
                        <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#E8DFD3] flex items-start gap-3">
                          <DiyaIcon size={18} className="text-[#D97706] shrink-0 mt-0.5" />
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-gold-dark block mb-0.5">
                              Family Experience
                            </span>
                            <p className="text-xs sm:text-sm text-charcoal/80 font-body leading-snug">
                              {current.familyMoment}
                            </p>
                          </div>
                        </div>
                      </m.div>
                    </AnimatePresence>

                    {/* Bottom Controls: Progress Dots + Prev/Next */}
                    <div className="pt-6 mt-6 border-t border-[#EFE7D8] flex items-center justify-between gap-3 relative z-10">
                      <div className="flex items-center gap-1.5" role="tablist" aria-label="Ritual steps">
                        {activeSteps.map((s, idx) => (
                          <button
                            key={s.step}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`View Step ${s.step}: ${s.title}`}
                            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${idx === activeIndex
                                ? "w-6 bg-[#D97706]"
                                : "w-2 bg-[#E2D5BE] hover:bg-[#B08D4F]"
                              }`}
                          />
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label="Previous ritual step"
                          className="w-9 h-9 rounded-full border border-[#E2D5BE] bg-white hover:bg-[#FAF6EE] text-charcoal flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          className="px-4 py-2 rounded-full bg-[#7A1E1A] hover:bg-[#601714] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <span>Next Ritual</span>
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
