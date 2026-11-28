"use client";

import { useState } from "react";
import Image from "next/image";
import { m } from "motion/react";
import {
  ChatBubbleIcon,
  CalendarIcon,
  DocumentIcon,
  UsersIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from "@/components/ui/icons";
import { CeremonyDossierModal } from "./CeremonyDossierModal";
import { motionTokens } from "@/lib/motion/tokens";

interface Step {
  numeral: string;
  phase: string;
  title: string;
  timing: string;
  description: string;
  highlights: [string, string];
  icon: typeof ChatBubbleIcon;
  hasModal?: boolean;
}

const STEPS: Step[] = [
  {
    numeral: "01",
    phase: "Sankalpa & Muhurat",
    title: "Consult & Align",
    timing: "Day 0 • Immediate",
    description:
      "Share your family gotra, regional traditions, and preferred dates. We calculate auspicious lagna windows.",
    highlights: ["Gotra & kuldevi alignment", "Auspicious lagna calculation"],
    icon: ChatBubbleIcon,
  },
  {
    numeral: "02",
    phase: "Vidhi & Samagri",
    title: "Bespoke Planning",
    timing: "Within 48 Hours",
    description:
      "Senior Acharyas curate your customized ritual sequence and verify 100% pure samagri checklist.",
    highlights: ["Custom ritual timeline", "Verified pure samagri audit"],
    icon: CalendarIcon,
  },
  {
    numeral: "03",
    phase: "Vivah Patrika",
    title: "Ceremony Dossier",
    timing: "10 Days Prior",
    description:
      "Receive an exhaustive printed + digital handbook with mantras, vow meanings, and coordination cues.",
    highlights: ["Bilingual mantra & vow guide", "Minute-by-minute timeline"],
    icon: DocumentIcon,
    hasModal: true,
  },
  {
    numeral: "04",
    phase: "Vivah Pratishtha",
    title: "Ceremony Day",
    timing: "Auspicious Muhurat",
    description:
      "Initiated Gurukul Acharyas conduct your Vivah Homa with serene, patient explanations for all guests.",
    highlights: ["Experienced Gurukul scholars", "Clear bilingual guest narration"],
    icon: UsersIcon,
  },
];

export function HowItWorksTimeline() {
  const [dossierOpen, setDossierOpen] = useState(false);

  return (
    <div className="relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* ─── Left Column: Sticky Editorial Header & Ornament ─────────── */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div className="w-40 h-7 relative pointer-events-none select-none" aria-hidden="true">
            <Image
              src="/images/ornaments/borders/Central diamond ornament divider.avif"
              alt=""
              fill
              className="object-contain object-left mix-blend-multiply opacity-85"
              sizes="160px"
            />
          </div>

          <div>
            <p className="eyebrow mb-2">Your Sacred Journey</p>
            <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[42px] text-charcoal leading-[1.18] mb-4">
              How We Plan Your{" "}
              <span className="italic text-vermilion font-normal">
                Sacred Ceremony
              </span>
            </h2>
            <p className="text-ink-muted text-sm sm:text-base leading-relaxed font-body">
              A serene, transparent four-step process from first consultation to the final Ashirvad — with zero surprises and complete family clarity.
            </p>
          </div>

          {/* Editorial Dossier Highlight */}
          <div className="pt-4 border-t border-gold/30 flex flex-col sm:flex-row lg:flex-col items-start gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark mb-1">
                Complimentary Pre-Wedding Blueprint
              </p>
              <p className="text-xs sm:text-sm text-ink-muted font-body leading-relaxed">
                Every family receives a custom Vivah Patrika dossier 10 days before the wedding with mantra translations and seating cues.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDossierOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-vermilion hover:bg-vermilion-dk text-warm-white text-xs sm:text-sm font-medium transition-all shadow-xs cursor-pointer group shrink-0"
            >
              <span>Preview Dossier Sample</span>
              <ArrowRightIcon size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* ─── Right Column: Open Vertical Sacred Timeline ─────────── */}
        <div className="lg:col-span-7 relative">
          {/* Continuous Vertical Gold Line */}
          <div
            className="absolute left-6 sm:left-7 top-6 bottom-8 w-[1.5px] bg-gradient-to-b from-gold via-gold/50 to-gold/10 pointer-events-none"
            aria-hidden="true"
          />

          <div className="space-y-10 sm:space-y-12">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <m.div
                  key={step.numeral}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: motionTokens.duration.base,
                    delay: i * 0.08,
                    ease: motionTokens.easing.easeOutExpo,
                  }}
                  className="relative pl-16 sm:pl-20 group"
                >
                  {/* Circular Gold Medallion Node */}
                  <div className="absolute left-0 top-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#FFFDF8] border-2 border-gold/60 group-hover:border-vermilion flex items-center justify-center text-gold-dark group-hover:text-vermilion shadow-xs transition-colors duration-300 z-10">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  {/* Step Content (Borderless Editorial) */}
                  <div className="pb-8 border-b border-gold/25 group-last:border-b-0 group-last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-heading text-sm font-semibold text-vermilion">
                          {step.numeral}
                        </span>
                        <span className="w-4 h-[1px] bg-gold/60" aria-hidden="true" />
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                          {step.phase}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-ink-muted bg-[#FFFDF8] px-2.5 py-0.5 rounded-full border border-gold/30">
                        {step.timing}
                      </span>
                    </div>

                    <h3 className="font-heading font-normal text-2xl sm:text-[26px] text-charcoal mb-2 leading-snug group-hover:text-vermilion transition-colors">
                      {step.title}
                    </h3>

                    <p className="text-sm text-ink-muted leading-relaxed font-body mb-4 max-w-xl">
                      {step.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                      {step.highlights.map((item, idx) => (
                        <div key={idx} className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal">
                          <CheckCircleIcon size={14} className="text-gold-dark shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}

                      {step.hasModal && (
                        <button
                          type="button"
                          onClick={() => setDossierOpen(true)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-vermilion hover:text-vermilion-dk underline underline-offset-4 cursor-pointer"
                        >
                          <span>View Sample</span>
                          <ArrowRightIcon size={12} />
                        </button>
                      )}
                    </div>
                  </div>
                </m.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Dossier Sample Modal */}
      <CeremonyDossierModal
        isOpen={dossierOpen}
        onClose={() => setDossierOpen(false)}
      />
    </div>
  );
}
