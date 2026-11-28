"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { m, AnimatePresence } from "motion/react";
import { Sparkles, Globe2, Users, BookOpen, Compass } from "lucide-react";
import {
  LotusIcon,
  ArrowRightIcon,
  WhatsAppIcon,
  ShieldCheckIcon,
} from "@/components/ui/icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { motionTokens } from "@/lib/motion/tokens";

export interface TraditionRitualDetail {
  name: string;
  meaning: string;
  participants: string;
}

export interface TraditionRichItem {
  slug: string;
  shortName: string;
  name: string;
  devanagari: string;
  tagline: string;
  region: string;
  shastricRoot: string;
  pheraCount: string;
  signatureMoment: string;
  duration: string;
  attire: string;
  languages: string[];
  image: string;
  overview: string;
  shloka: {
    script: string;
    transliteration: string;
    meaning: string;
  };
  preWeddingCustoms: string[];
  rituals: TraditionRitualDetail[];
  accentGradient: string;
}

interface TraditionsInteractiveExperienceProps {
  traditions: TraditionRichItem[];
}

export function TraditionsInteractiveExperience({
  traditions,
}: TraditionsInteractiveExperienceProps) {
  const [activeSlug, setActiveSlug] = useState(traditions[0].slug);
  const [family1, setFamily1] = useState("maharashtrian");
  const [family2, setFamily2] = useState("north-indian");

  const active =
    traditions.find((t) => t.slug === activeSlug) || traditions[0];

  const fam1Obj = traditions.find((t) => t.slug === family1) || traditions[0];
  const fam2Obj = traditions.find((t) => t.slug === family2) || traditions[1];

  const fusionSteps = [
    {
      step: "01",
      title: "Unified Ganesh Pujan & Sankalpa",
      detail: `Honors both ${fam1Obj.shortName} and ${fam2Obj.shortName} gotra lineages in one auspicious Panchang muhurat.`,
    },
    {
      step: "02",
      title: `Welcoming: ${fam1Obj.rituals[0]?.name} + ${fam2Obj.rituals[0]?.name}`,
      detail: "Seamless threshold welcoming so both sets of parents and elders feel equally cherished.",
    },
    {
      step: "03",
      title: `Signature Union: ${fam1Obj.signatureMoment} & ${fam2Obj.signatureMoment}`,
      detail: "Interwoven ceremonial highlights paced cleanly without tiring guests.",
    },
    {
      step: "04",
      title: "Vedic Vivah Homa & Saptapadi",
      detail: `Chanted in Sanskrit with live narration in ${Array.from(
        new Set([...fam1Obj.languages, ...fam2Obj.languages])
      )
        .slice(0, 4)
        .join(", ")}.`,
    },
  ];

  const fusionWaLink = buildWhatsAppLink({
    pageContext: `Fusion Wedding (${fam1Obj.shortName} + ${fam2Obj.shortName})`,
    customText: `Namaste Acharya Ji! We are planning an inter-tradition wedding blending ${fam1Obj.shortName} and ${fam2Obj.shortName} customs. Could you share a custom ritual blueprint and Acharya availability?`,
  });

  return (
    <>
      {/* ───────────────────────────────────────────────────────────
          1. ANIMATED EDITORIAL HERO + 5-LINEAGE ARCH STRIP
      ─────────────────────────────────────────────────────────── */}
      <section className="pt-10 pb-12 sm:py-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#FFFDF8]/92 backdrop-blur-sm border border-[#DFD2BC] p-6 sm:p-10 lg:p-12 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <m.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: motionTokens.duration.base,
                  ease: motionTokens.easing.easeOutExpo,
                }}
                className="lg:col-span-6 space-y-5"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF6EE] border border-gold/45 text-gold-dark text-xs font-semibold tracking-wide">
                  <LotusIcon size={14} className="text-gold-dark" />
                  <span className="uppercase tracking-[0.16em]">
                    Regional Shastric Heritage
                  </span>
                </div>

                <h1 className="font-heading font-normal text-3xl sm:text-5xl lg:text-[50px] text-charcoal leading-[1.13] text-balance">
                  Sacred Regional Traditions,{" "}
                  <span className="italic text-vermilion font-normal">
                    One Timeless Vedic Root
                  </span>
                </h1>

                <p className="text-ink-muted text-sm sm:text-base lg:text-lg leading-relaxed font-body">
                  Every Indian community preserves cherished ancestral wedding customs — from Maharashtrian Mangalashtaka and Gujarati Hastamelap to South Indian Mangalya Dharanam. Our Gurukul Acharyas officiate each lineage with scriptural fidelity and warm bilingual narration.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#tradition-explorer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-vermilion hover:bg-vermilion-dk text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs"
                  >
                    <span>Explore 5 Lineages</span>
                    <ArrowRightIcon size={14} />
                  </a>
                  <a
                    href="#fusion-builder"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold/60 bg-[#FAF6EE] hover:border-vermilion text-charcoal text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <Sparkles size={14} className="text-gold-dark" />
                    <span>Fusion Wedding Builder</span>
                  </a>
                </div>
              </m.div>

              {/* 5-Lineage Interactive Arch Strip */}
              <div className="lg:col-span-6 grid grid-cols-5 gap-2 sm:gap-3 items-end">
                {traditions.map((t, idx) => {
                  const isActive = t.slug === activeSlug;
                  return (
                    <m.button
                      key={t.slug}
                      type="button"
                      onClick={() => {
                        setActiveSlug(t.slug);
                        document
                          .getElementById("tradition-explorer")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      whileHover={{ y: -8, scale: 1.04 }}
                      className={`group relative aspect-[3/5] rounded-t-full rounded-b-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        isActive
                          ? "border-vermilion shadow-lg"
                          : "border-gold/50 hover:border-vermilion"
                      } ${idx % 2 === 1 ? "-translate-y-3" : "translate-y-0"}`}
                    >
                      <Image
                        src={t.image}
                        alt={t.name}
                        fill
                        priority
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="140px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent group-hover:from-vermilion/80 transition-colors" />
                      <span className="absolute bottom-2 inset-x-1 text-center font-heading text-[10px] sm:text-xs text-[#FFFDF8] leading-tight">
                        {t.shortName}
                      </span>
                    </m.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          2. STICKY LINEAGE BAR + INTERACTIVE TRADITION SPOTLIGHT
      ─────────────────────────────────────────────────────────── */}
      <section id="tradition-explorer" className="pb-12 scroll-mt-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Sticky Pill Selector */}
          <div className="sticky top-[70px] z-30 rounded-full bg-[#FFFDF8]/95 backdrop-blur-md border border-gold/40 p-1.5 shadow-sm flex flex-wrap items-center justify-center gap-1.5">
            {traditions.map((t) => {
              const isSelected = t.slug === activeSlug;
              return (
                <button
                  key={t.slug}
                  type="button"
                  onClick={() => setActiveSlug(t.slug)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "text-white"
                      : "text-charcoal hover:text-vermilion"
                  }`}
                >
                  {isSelected && (
                    <m.span
                      layoutId="tradition-active-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-vermilion to-[#D97706] shadow-xs z-0"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{t.shortName}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Cross-Fading Tradition Spotlight */}
          <AnimatePresence mode="wait">
            <m.div
              key={active.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="rounded-3xl bg-[#FFFDF8]/95 backdrop-blur-sm border border-[#DFD2BC] p-6 sm:p-10 shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left: Photo + Signature Shloka + Pre-Wedding Customs */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="relative aspect-[4/3] rounded-t-[110px] rounded-b-2xl overflow-hidden border-2 border-gold/55 shadow-md">
                    <Image
                      src={active.image}
                      alt={active.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 480px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3 inset-x-4 flex items-center justify-between text-[#FFFDF8]">
                      <span className="font-devanagari text-xs text-gold-light">
                        {active.devanagari}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider bg-charcoal/70 px-2.5 py-0.5 rounded-full border border-gold/40">
                        {active.duration}
                      </span>
                    </div>
                  </div>

                  {/* Signature Shloka Spotlight */}
                  <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-gold/40 space-y-2">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-gold-dark">
                      <BookOpen size={13} />
                      <span>Sacred Verse Spotlight</span>
                    </div>
                    <p className="font-devanagari text-base text-vermilion leading-relaxed">
                      {active.shloka.script}
                    </p>
                    <p className="text-xs font-medium text-charcoal italic">
                      {active.shloka.transliteration}
                    </p>
                    <p className="text-xs text-ink-muted leading-relaxed">
                      &ldquo;{active.shloka.meaning}&rdquo;
                    </p>
                  </div>

                  {/* Pre-Wedding Customs */}
                  <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-gold/30">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gold-dark mb-2">
                      Pre-Wedding &amp; Threshold Customs
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {active.preWeddingCustoms.map((c) => (
                        <Link
                          key={c}
                          href="/weddings/pre-wedding-poojas"
                          className="text-[11px] px-2.5 py-1 rounded-full bg-[#FFFDF8] border border-gold/30 hover:border-vermilion text-charcoal transition-colors"
                        >
                          {c}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Story, Rituals with Role Tags, Attire & CTA */}
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-dark">
                        {active.tagline}
                      </span>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#FAF6EE] border border-gold/30 text-charcoal font-medium">
                        {active.shastricRoot}
                      </span>
                    </div>

                    <h2 className="font-heading font-normal text-3xl sm:text-4xl text-charcoal">
                      {active.name}
                    </h2>
                    <p className="text-xs text-ink-muted mt-1">{active.region}</p>
                  </div>

                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed font-body">
                    {active.overview}
                  </p>

                  {/* 4 Signature Rituals with "Who Participates" Tags */}
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                      Signature Ceremonial Rituals &amp; Family Roles
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {active.rituals.map((r) => (
                        <div
                          key={r.name}
                          className="p-4 rounded-2xl bg-[#FAF6EE] border border-gold/30 hover:border-vermilion/50 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h4 className="font-heading font-medium text-base text-charcoal">
                              {r.name}
                            </h4>
                          </div>
                          <p className="text-xs text-ink-muted leading-relaxed mb-2">
                            {r.meaning}
                          </p>
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-gold-dark bg-[#FFFDF8] px-2 py-0.5 rounded-full border border-gold/25">
                            <Users size={10} />
                            <span>{r.participants}</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Attire & Languages */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-[#FAF6EE] border border-gold/30">
                      <span className="font-semibold text-charcoal block mb-0.5">
                        Traditional Attire:
                      </span>
                      <span className="text-ink-muted">{active.attire}</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF6EE] border border-gold/30">
                      <span className="font-semibold text-charcoal block mb-0.5">
                        Spoken Commentary:
                      </span>
                      <span className="text-ink-muted">
                        {active.languages.join(" · ")}
                      </span>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/traditions/${active.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-vermilion hover:bg-vermilion-dk text-white text-xs sm:text-sm font-semibold transition-all shadow-xs group"
                    >
                      <span>Explore Complete {active.shortName} Guide</span>
                      <ArrowRightIcon
                        size={14}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                    <Link
                      href="/acharyas"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-gold/50 bg-[#FAF6EE] hover:border-vermilion text-charcoal text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <span>Meet Lineage Acharyas</span>
                    </Link>
                  </div>
                </div>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          3. ALL 5 LINEAGES COLORFUL HOVER GALLERY
      ─────────────────────────────────────────────────────────── */}
      <section className="py-10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <m.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
          >
            <div>
              <p className="eyebrow mb-1">Browse Every Lineage</p>
              <h2 className="font-heading font-normal text-3xl text-charcoal">
                Regional Vivah Guides
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted">
              Click any lineage to view its full mantra sequence, attire &amp; samagri checklist.
            </p>
          </m.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {traditions.map((t, idx) => (
              <m.div
                key={t.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
              >
                <Link
                  href={`/traditions/${t.slug}`}
                  className="group relative flex flex-col h-full rounded-3xl overflow-hidden bg-[#FFFDF8]/95 border border-gold/35 hover:border-transparent hover:-translate-y-2 transition-all duration-300 shadow-xs hover:shadow-[0_16px_40px_rgba(180,50,43,0.18)]"
                >
                  <div
                    className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none p-[2px] bg-gradient-to-br ${t.accentGradient}`}
                  >
                    <div className="w-full h-full bg-[#FFFDF8] rounded-[22px]" />
                  </div>

                  <div className="relative z-10 aspect-[4/3] overflow-hidden rounded-t-[22px]">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 640px) 100vw, 260px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent group-hover:from-vermilion/85 transition-colors duration-300" />
                    <div className="absolute bottom-3 inset-x-3 text-[#FFFDF8]">
                      <p className="font-devanagari text-[10px] text-gold-light">
                        {t.devanagari}
                      </p>
                      <h3 className="font-heading text-xl leading-tight">
                        {t.shortName}
                      </h3>
                    </div>
                  </div>

                  <div className="relative z-10 p-4 flex-1 flex flex-col justify-between gap-3">
                    <p className="text-xs text-ink-muted leading-relaxed">
                      {t.tagline}
                    </p>
                    <div className="pt-2 border-t border-gold/20 flex items-center justify-between text-xs font-semibold text-vermilion">
                      <span>{t.duration}</span>
                      <ArrowRightIcon
                        size={13}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </div>
                </Link>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          4. SIDE-BY-SIDE 5-TRADITION COMPARISON MATRIX
      ─────────────────────────────────────────────────────────── */}
      <section className="py-10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="rounded-3xl bg-[#FFFDF8]/95 backdrop-blur-sm border border-[#DFD2BC] p-6 sm:p-8 lg:p-10 shadow-sm overflow-hidden"
          >
            <div className="mb-6">
              <p className="eyebrow mb-1">At-a-Glance Comparison</p>
              <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
                Compare Sacred Lineages Side by Side
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-gold/35 text-[11px] uppercase tracking-wider text-gold-dark">
                    <th className="py-3 pr-4 font-bold">Tradition</th>
                    <th className="py-3 px-4 font-bold">Vedic Sutra / Root</th>
                    <th className="py-3 px-4 font-bold">Signature Moment</th>
                    <th className="py-3 px-4 font-bold">Pheras &amp; Duration</th>
                    <th className="py-3 pl-4 font-bold">Languages</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/20 text-xs sm:text-sm">
                  {traditions.map((t) => (
                    <tr
                      key={t.slug}
                      className="hover:bg-[#FAF6EE] transition-colors"
                    >
                      <td className="py-4 pr-4 font-heading text-base text-charcoal">
                        <Link
                          href={`/traditions/${t.slug}`}
                          className="hover:text-vermilion transition-colors font-medium"
                        >
                          {t.shortName}
                        </Link>
                      </td>
                      <td className="py-4 px-4 text-ink-muted">
                        {t.shastricRoot}
                      </td>
                      <td className="py-4 px-4 text-charcoal font-medium">
                        {t.signatureMoment}
                      </td>
                      <td className="py-4 px-4 text-ink-muted">
                        {t.pheraCount} · {t.duration}
                      </td>
                      <td className="py-4 pl-4 text-ink-muted">
                        {t.languages.join(", ")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </m.div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          5. INTERACTIVE FUSION WEDDING BLUEPRINT BUILDER
      ─────────────────────────────────────────────────────────── */}
      <section id="fusion-builder" className="py-10 scroll-mt-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="rounded-3xl bg-gradient-to-br from-[#FFFDF8]/95 via-[#FAF6EE]/95 to-[#F4EDE0]/95 backdrop-blur-sm border border-gold/45 p-6 sm:p-10 lg:p-12 shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-gold-dark text-xs font-semibold uppercase tracking-wider">
                  <ShieldCheckIcon size={14} />
                  <span>Interactive Fusion Planner</span>
                </div>
                <h2 className="font-heading font-normal text-3xl sm:text-4xl text-charcoal leading-tight">
                  Planning an{" "}
                  <span className="italic text-vermilion">
                    Inter-Tradition
                  </span>{" "}
                  Vivah?
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Select both families&apos; lineages below to preview how our Gurukul Acharyas weave both traditions into one harmonious ceremony.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 pt-1">
                  <div>
                    <label
                      htmlFor="fam1-select"
                      className="text-xs font-semibold uppercase tracking-wider text-gold-dark block mb-1.5"
                    >
                      Family 1 Lineage
                    </label>
                    <select
                      id="fam1-select"
                      value={family1}
                      onChange={(e) => setFamily1(e.target.value)}
                      className="w-full rounded-xl bg-[#FFFDF8] border border-gold/45 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-vermilion/30"
                    >
                      {traditions.map((t) => (
                        <option key={t.slug} value={t.slug}>
                          {t.shortName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="fam2-select"
                      className="text-xs font-semibold uppercase tracking-wider text-gold-dark block mb-1.5"
                    >
                      Family 2 Lineage
                    </label>
                    <select
                      id="fam2-select"
                      value={family2}
                      onChange={(e) => setFamily2(e.target.value)}
                      className="w-full rounded-xl bg-[#FFFDF8] border border-gold/45 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-vermilion/30"
                    >
                      {traditions.map((t) => (
                        <option key={t.slug} value={t.slug}>
                          {t.shortName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <a
                  href={fusionWaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-vermilion hover:bg-vermilion-dk text-white text-xs sm:text-sm font-semibold transition-all shadow-xs"
                >
                  <WhatsAppIcon size={16} />
                  <span>
                    Consult on {fam1Obj.shortName} + {fam2Obj.shortName} Vivah
                  </span>
                </a>
              </div>

              {/* Right: Live Blended Ritual Sequence */}
              <div className="lg:col-span-7 space-y-3.5">
                <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
                  Sample Blended Blueprint: {fam1Obj.shortName} ×{" "}
                  {fam2Obj.shortName}
                </p>
                {fusionSteps.map((fs) => (
                  <div
                    key={fs.step}
                    className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF8] border border-gold/30 flex items-start gap-4"
                  >
                    <span className="w-9 h-9 rounded-full bg-[#FAF6EE] border border-gold/50 text-vermilion font-heading font-semibold text-sm flex items-center justify-center shrink-0">
                      {fs.step}
                    </span>
                    <div>
                      <h3 className="font-heading text-lg text-charcoal">
                        {fs.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed mt-0.5">
                        {fs.detail}
                      </p>
                    </div>
                  </div>
                ))}

                {/* NRI & Destination Callout */}
                <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-gold/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs text-charcoal">
                    <Globe2 size={16} className="text-gold-dark shrink-0" />
                    <span>
                      Hosting an NRI or destination wedding in Udaipur, Goa, or Pune?
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <Link
                      href="/nri"
                      className="text-xs font-semibold text-vermilion hover:underline"
                    >
                      NRI Guide →
                    </Link>
                    <Link
                      href="/location"
                      className="text-xs font-semibold text-gold-dark hover:underline inline-flex items-center gap-1"
                    >
                      <Compass size={12} />
                      <span>42 Locations</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </m.div>
        </div>
      </section>
    </>
  );
}
