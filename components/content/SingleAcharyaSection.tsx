"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { m } from "motion/react";
import {
  ShieldCheck,
  Calendar,
  Globe2,
  HeartHandshake,
  BookOpen,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";

interface SingleAcharyaSectionProps {
  showTitle?: boolean;
  headingAs?: "h1" | "h2";
}

export function SingleAcharyaSection({
  showTitle = true,
  headingAs = "h2",
}: SingleAcharyaSectionProps) {
  const whatsappUrl = buildWhatsAppLink({ pageContext: "Acharyas" });
  const HeadingTag = headingAs;

  return (
    <div className="w-full">
      {showTitle && (
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="eyebrow text-gold-dark font-medium tracking-widest text-xs uppercase">
              Sacred Lineage & Wisdom
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <HeadingTag className="font-heading font-normal text-3xl sm:text-4xl lg:text-[42px] text-charcoal leading-[1.2] mb-3">
            Our Revered Vedic Acharya
          </HeadingTag>
          <p className="text-charcoal/75 text-sm sm:text-base font-body leading-relaxed">
            Preserving traditional Gurukul Shastra protocol with warmth, metric precision, and complete bilingual ceremonial guidance.
          </p>
        </div>
      )}

      {/* Main 2-Column Open Editorial Split: Photo Left, About Right (No Outer Box) */}
      <m.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="group relative"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
          {/* ──────────────── Left Column: Photo with Arch, Mandala & Badges ──────────────── */}
          <div className="lg:col-span-5 flex flex-col items-center relative">
            {/* Subtle Mandala Ornament behind Arch */}
            <div
              className="absolute -top-10 left-1/2 -translate-x-1/2 w-[380px] h-[380px] pointer-events-none opacity-25 -z-10"
              aria-hidden="true"
            >
              <Image
                src="/images/ornaments/mandala.avif"
                alt=""
                fill
                className="object-contain mix-blend-multiply"
                sizes="380px"
              />
            </div>

            <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-t-full rounded-b-2xl overflow-hidden border-2 border-gold/55 bg-gradient-to-b from-[#FAF6EE] to-[#FFFDF8] shadow-lg group-hover:border-gold group-hover:shadow-xl transition-all duration-300">
              {/* Inner Keyline Frame */}
              <div className="absolute inset-2 rounded-t-full rounded-b-xl border border-gold/30 pointer-events-none z-10" />

              {/* Shimmer sweep effect */}
              <div
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-gold/20 to-transparent pointer-events-none z-20"
                aria-hidden="true"
              />

              <Image
                src="/images/acharyas/frontphoto.webp"
                alt="Acharya Aditya Narayan Dwivedi — Senior Head Vedic Acharya"
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 320px, 380px"
              />

              {/* Bottom gradient overlay for badge legibility */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent z-10" />

              {/* Overlay Badge at Bottom of Photo */}
              <div className="absolute bottom-3 inset-x-4 z-20 flex items-center justify-between text-white text-xs">
                <span className="flex items-center gap-1.5 font-medium bg-charcoal/70 backdrop-blur-xs px-2.5 py-1 rounded-full border border-gold/40">
                  <ShieldCheck size={14} className="text-gold" />
                  Gurukul Initiated
                </span>
                <span className="font-heading text-gold-light tracking-wide text-xs">
                  12+ Yrs Service
                </span>
              </div>
            </div>

            {/* Quick mini credentials under image */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 max-w-[340px]">
              <span className="inline-flex items-center gap-1 text-[11px] px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#E8DFD3] text-charcoal/80 font-medium">
                <Sparkles size={12} className="text-gold" />
                500+ Weddings Organised
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#E8DFD3] text-charcoal/80 font-medium">
                <BookOpen size={12} className="text-gold" />
                All Vedic Traditions
              </span>
            </div>
          </div>

          {/* ──────────────── Right Column: Short About & Highlights ──────────────── */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs uppercase tracking-widest font-semibold text-gold-dark">
                HEAD VEDIC ACHARYA &amp; SHULBA PRECEPTOR
              </span>
            </div>

            {/* Name & Title */}
            <h3 className="font-heading font-normal text-3xl sm:text-4xl text-charcoal group-hover:text-gold transition-colors duration-300 leading-tight mb-2">
              Acharya Aditya Narayan Dwivedi
            </h3>
            <p className="text-xs sm:text-sm text-gold-dark font-medium tracking-wide mb-4">
              12+ Years Experience · Trusted by 500+ Families Across India
            </p>

            {/* Sacred Sanskrit Shloka Badge */}
            <div className="mb-5 p-3 sm:p-3.5 rounded-xl bg-gradient-to-r from-gold/10 via-[#FAF6EE] to-gold/10 border border-gold/30 hover:border-gold/60 transition-colors">
              <p className="font-devanagari text-gold-dark text-base sm:text-lg font-normal mb-1">
                धर्मे च अर्थे च कामे च नाति चरितव्यम्
              </p>
              <p className="text-[11px] sm:text-xs text-charcoal/70 italic font-body">
                &ldquo;In righteousness, in rightful prosperity, and in sacred marital companionship, we shall walk together.&rdquo;
              </p>
            </div>

            {/* Short Bio */}
            <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed font-body mb-6">
              With <strong>12+ years of dedicated Vedic experience</strong> and <strong>500+ sacred weddings</strong> served across India, Acharya Aditya Narayan Dwivedi leads a trusted team of initiated Acharyas known for scriptural reverence and transparency. He brings pure organic samagri, unhurried shastric precision, and patient bilingual explanations so every ritual connects deeply with all generations.
            </p>

            {/* 4 Feature Mini-Cards with Hover Effect */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              <div className="p-3.5 rounded-xl bg-[#FAF6EE] border border-[#E8DFD3] hover:border-gold hover:shadow-xs transition-all duration-200">
                <div className="flex items-center gap-2.5 mb-1">
                  <Calendar className="w-4 h-4 text-gold shrink-0" />
                  <h4 className="font-heading text-sm text-charcoal font-medium">12+ Years Experience</h4>
                </div>
                <p className="text-[11px] text-charcoal/70 leading-normal">
                  Over a decade of disciplined Gurukul Vedic study &amp; flawless metric recitation.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF6EE] border border-[#E8DFD3] hover:border-gold hover:shadow-xs transition-all duration-200">
                <div className="flex items-center gap-2.5 mb-1">
                  <Globe2 className="w-4 h-4 text-gold shrink-0" />
                  <h4 className="font-heading text-sm text-charcoal font-medium">All Indian Traditions</h4>
                </div>
                <p className="text-[11px] text-charcoal/70 leading-normal">
                  Expert in North Indian, Maharashtrian, South Indian, Gujarati &amp; Marwari vivah.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF6EE] border border-[#E8DFD3] hover:border-gold hover:shadow-xs transition-all duration-200">
                <div className="flex items-center gap-2.5 mb-1">
                  <HeartHandshake className="w-4 h-4 text-gold shrink-0" />
                  <h4 className="font-heading text-sm text-charcoal font-medium">500+ Weddings Organised</h4>
                </div>
                <p className="text-[11px] text-charcoal/70 leading-normal">
                  Turnkey ceremonial execution, pure havan samagri, and zero stress.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF6EE] border border-[#E8DFD3] hover:border-gold hover:shadow-xs transition-all duration-200">
                <div className="flex items-center gap-2.5 mb-1">
                  <BookOpen className="w-4 h-4 text-gold shrink-0" />
                  <h4 className="font-heading text-sm text-charcoal font-medium">Sanskrit Slokas &amp; Meanings</h4>
                </div>
                <p className="text-[11px] text-charcoal/70 leading-normal">
                  Every sacred mantra translated into clear English and Hindi during the rites.
                </p>
              </div>
            </div>

            {/* CTAs: "Open About Page to Read More" & WhatsApp */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-charcoal hover:bg-gold text-white text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md group/btn"
              >
                <span>Read Full Story on About Page</span>
                <ArrowRight
                  size={16}
                  className="group-hover/btn:translate-x-1 transition-transform"
                />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-gold/70 bg-[#FFFDF8] hover:bg-gold/10 text-charcoal text-sm font-medium transition-all duration-200 shadow-2xs group/wa"
              >
                <WhatsAppIcon size={17} className="text-[#1FA463] group-hover/wa:scale-110 transition-transform" />
                <span>Consult on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </m.div>
    </div>
  );
}

export default SingleAcharyaSection;
