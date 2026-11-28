"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import PlanCeremonyButton from "@/components/layout/PlanCeremonyButton";
import {
  ShieldCheckIcon,
  DiyaIcon,
  LotusIcon,
  WhatsAppIcon,
  ArrowRightIcon,
} from "@/components/ui/icons";

interface HomeHeroProps {
  heroWaLink: string;
}

export function HomeHero({ heroWaLink }: HomeHeroProps) {
  const [selectedCeremony, setSelectedCeremony] = useState("wedding");
  const [selectedCity, setSelectedCity] = useState("Udaipur");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRefs = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);

  const stopTanpura = () => {
    if (gainNodeRef.current && audioContextRef.current) {
      try {
        gainNodeRef.current.gain.exponentialRampToValueAtTime(0.0001, audioContextRef.current.currentTime + 0.8);
        setTimeout(() => {
          oscillatorRefs.current.forEach((osc) => {
            try { osc.stop(); osc.disconnect(); } catch { }
          });
          oscillatorRefs.current = [];
          if (audioContextRef.current && audioContextRef.current.state !== "closed") {
            audioContextRef.current.close().catch(() => { });
          }
          setIsPlayingAudio(false);
        }, 850);
      } catch {
        setIsPlayingAudio(false);
      }
    } else {
      setIsPlayingAudio(false);
    }
  };

  // Stop synthetic tanpura drone when component unmounts
  useEffect(() => {
    return () => {
      stopTanpura();
    };
  }, []);

  const startTanpura = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.01, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 1.2);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Authentic Pa - Sa meditative tanpura frequencies (Root: C# / 138.59 Hz, Fifth: G# / 207.65 Hz)
      const frequencies = [138.59, 207.65, 277.18, 415.3];
      oscillatorRefs.current = frequencies.map((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = i % 2 === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        const oscGain = ctx.createGain();
        oscGain.gain.setValueAtTime(0.25 / (i + 1), ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start();
        return osc;
      });

      setIsPlayingAudio(true);

      // Auto stop after 14 seconds
      setTimeout(() => {
        stopTanpura();
      }, 14000);
    } catch {
      setIsPlayingAudio(false);
    }
  };

  const toggleAudio = () => {
    if (isPlayingAudio) {
      stopTanpura();
    } else {
      startTanpura();
    }
  };

  const handleCheckAvailability = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("open-enquiry", {
          detail: {
            ceremony: selectedCeremony,
            city: selectedCity,
          },
        })
      );
    }
  };

  const renderAudioButton = (className: string) => (
    <button
      type="button"
      onClick={toggleAudio}
      className={`inline-flex items-center gap-2 rounded-full border text-xs font-medium transition-all duration-300 cursor-pointer ${isPlayingAudio
        ? "bg-gold/25 border-gold text-charcoal shadow-xs"
        : "bg-[#FAF6EE]/90 border-[#E2D5BE] text-charcoal/85 hover:border-gold hover:text-charcoal"
        } ${className}`}
      title="Preview Vedic Shanti drone"
    >
      {isPlayingAudio ? (
        <span className="flex items-center gap-0.5 h-3">
          <span className="w-1 h-3 bg-gold-dark animate-pulse rounded-full" />
          <span className="w-1 h-2 bg-gold-dark animate-ping rounded-full" />
          <span className="w-1 h-3.5 bg-gold-dark animate-pulse rounded-full" />
        </span>
      ) : (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-gold shrink-0">
          <path d="M8 5v14l11-7z" />
        </svg>
      )}
      <span>{isPlayingAudio ? "Chanting Playing (Pa-Sa)" : "Listen to Vedic Tone"}</span>
    </button>
  );

  return (
    <section
      data-mood="dawn"
      className="relative lg:min-h-[780px] flex flex-col justify-between overflow-hidden bg-[#FAF6EE] border-b border-[#EAE3D2]/70"
    >
      {/* 1. Classic Full-Bleed Vedic Ceremony Background (Desktop Only — Mobile uses above-the-fold framed visual) */}
      <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none select-none" aria-hidden="true">
        <Image
          src="/images/hero/hero-mobile.avif"
          alt="Authentic Vedic Vivah ceremony with couple and Acharya around sacred Agni"
          fill
          priority
          fetchPriority="high"
          className="object-cover object-right"
          sizes="100vw"
          quality={90}
        />
        {/* Left-to-right warm ivory fade so all copy remains crisp while revealing the ceremony on the right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #FAF6EE 0%, #FAF6EE 34%, rgba(250, 246, 238, 0.85) 46%, rgba(250, 246, 238, 0.25) 60%, rgba(250, 246, 238, 0) 74%)",
          }}
        />
        {/* Subtle bottom feather into the Trust Bar */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FAF6EE] via-[#FAF6EE]/50 to-transparent" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6 sm:py-10 lg:py-14 w-full flex-grow flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 xl:gap-12 items-center w-full">

          {/* ────────────────────────────────────────────
              MOBILE ABOVE-THE-FOLD VISUAL (Top on < lg)
          ──────────────────────────────────────────── */}
          <div className="lg:hidden w-full">
            <div className="relative w-full aspect-[16/9] sm:aspect-[16/10] rounded-2xl overflow-hidden border border-gold/45 shadow-[0_8px_24px_rgba(31,29,26,0.08)]">
              <Image
                src="/images/hero/hero-mobile.avif"
                alt="Authentic Vedic Vivah ceremony with couple and Acharya around sacred Agni"
                fill
                priority
                fetchPriority="high"
                className="object-cover object-center"
                sizes="(max-width: 1023px) 100vw, 50vw"
                quality={85}
              />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1F1D1A]/45 via-[#1F1D1A]/15 to-transparent pointer-events-none" />
              <div className="absolute bottom-2.5 left-2.5 z-10">
                {renderAudioButton("px-3 py-1.5 backdrop-blur-md shadow-sm")}
              </div>
            </div>
          </div>

          {/* ────────────────────────────────────────────
              LEFT COLUMN: Editorial Copy, Concierge & CTAs
          ──────────────────────────────────────────── */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            {/* Sacred Inscription & Cultural Eyebrow */}
            <div className="flex flex-wrap items-center gap-2 mb-2.5 sm:mb-3">
              <span className="font-devanagari text-xs sm:text-sm text-gold-dark font-medium tracking-wide">
                ॐ स्वस्ति न इन्द्रो वृद्धश्रवाः
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold/50" aria-hidden="true" />
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold/10 border border-gold/30 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-charcoal">
                Authentic Vedic Vivah Rites
              </span>
            </div>

            {/* Regal Editorial Headline */}
            <h1 className="font-heading font-normal text-[28px] sm:text-5xl lg:text-[52px] xl:text-[58px] text-charcoal leading-[1.15] lg:leading-[1.12] mb-3 sm:mb-4 text-balance">
              Your Sacred Vivah,{" "}
              <span className="italic text-vermilion font-normal block sm:inline">
                Performed with Pristine Vedic Sanctity
              </span>
            </h1>

            {/* Culturally Grounded Copy */}
            <p className="text-charcoal/85 text-[15px] sm:text-lg font-body leading-relaxed mb-4 sm:mb-6 max-w-xl">
              Authentic ceremonies guided by initiated Gurukul Acharyas. Every Sanskrit vow explained in clear Hindi &amp; English so your families feel every sacred step.
              <span className="hidden sm:inline">
                {" "}Unhurried rituals, pure cow-ghee samagri, and zero hidden dakshina across India.
              </span>
            </p>

            {/* Credibility & Social Proof Strip */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-x-4 mb-4 sm:mb-6 text-[11px] sm:text-sm text-charcoal/80">
              <div className="flex items-center gap-1.5 sm:gap-2 bg-white/75 backdrop-blur-xs px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-[#E5DAC6] shadow-2xs">
                <span className="flex text-[#E5A93C] text-xs sm:text-sm tracking-tighter" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
                <span className="font-semibold text-charcoal">4.98/5</span>
                <span className="text-charcoal/40">•</span>
                <span className="text-charcoal/70">450+ Sacred Vivahs</span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-gold-dark font-medium bg-[#FAF6EE] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-gold/30">
                <ShieldCheckIcon size={14} className="text-gold-dark shrink-0" />
                <span>Rig &amp; Yajur Lineage</span>
              </div>
              <div className="hidden sm:inline-flex items-center gap-1.5 text-xs text-charcoal/75 bg-[#FAF6EE] px-3 py-1.5 rounded-full border border-[#E5DAC6]">
                <LotusIcon size={14} className="text-gold shrink-0" />
                <span>100% Bilingual Guidance</span>
              </div>
            </div>

            {/* ────────────────────────────────────────
                HIGH-INTENT CONCIERGE WIDGET
            ──────────────────────────────────────── */}
            <div className="w-full max-w-xl bg-white/95 backdrop-blur-md border border-gold/45 rounded-2xl p-3 sm:p-4 shadow-[0_12px_36px_rgba(31,29,26,0.08)] mb-4 sm:mb-6 transition-all duration-300 hover:border-gold">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark mb-2 sm:mb-2.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <DiyaIcon size={15} className="text-gold shrink-0" />
                  <span>Check Acharya Availability &amp; Shubh Lagna</span>
                </span>
                <span className="text-[10px] text-ink-muted font-normal lowercase tracking-wide hidden sm:inline">
                  Direct Acharya Desk
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-12 gap-2 sm:gap-2.5">
                {/* Ceremony Selector */}
                <div className="col-span-1 sm:col-span-5 relative">
                  <label htmlFor="hero-ceremony" className="sr-only">Ceremony</label>
                  <select
                    id="hero-ceremony"
                    value={selectedCeremony}
                    onChange={(e) => setSelectedCeremony(e.target.value)}
                    className="w-full min-h-[44px] sm:min-h-0 bg-[#FAF9F5] hover:bg-white focus:bg-white border border-[#E8DFC8] rounded-xl pl-3 pr-7 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-1 focus:ring-gold appearance-none cursor-pointer transition-colors"
                  >
                    <option value="wedding">Vedic Vivah (Wedding)</option>
                    <option value="pre-wedding">Pre-Wedding &amp; Haldi Pooja</option>
                    <option value="engagement">Engagement (Sagai)</option>
                    <option value="muhurat">Muhurat &amp; Kundali Matching</option>
                    <option value="post-wedding">Post-Wedding &amp; Griha Pravesh</option>
                  </select>
                  <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/50 text-xs">
                    ▾
                  </div>
                </div>

                {/* City / Destination Selector */}
                <div className="col-span-1 sm:col-span-4 relative">
                  <label htmlFor="hero-city" className="sr-only">Destination</label>
                  <select
                    id="hero-city"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full min-h-[44px] sm:min-h-0 bg-[#FAF9F5] hover:bg-white focus:bg-white border border-[#E8DFC8] rounded-xl pl-3 pr-7 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-1 focus:ring-gold appearance-none cursor-pointer transition-colors"
                  >
                    <option value="Udaipur">Udaipur (Palace)</option>
                    <option value="Jaipur">Jaipur (Heritage)</option>
                    <option value="Goa">Goa (Destination)</option>
                    <option value="Pune">Pune</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Varanasi">Varanasi</option>
                    <option value="Other">Other Location</option>
                  </select>
                  <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/50 text-xs">
                    ▾
                  </div>
                </div>

                {/* Submit Action */}
                <div className="col-span-2 sm:col-span-3">
                  <button
                    type="button"
                    onClick={handleCheckAvailability}
                    className="w-full h-full min-h-[44px] sm:min-h-[40px] bg-vermilion hover:bg-[#8F2420] text-warm-white font-medium text-sm py-2 px-3 rounded-xl transition-all shadow-xs hover:shadow-md flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98]"
                  >
                    <span>Check Date</span>
                    <ArrowRightIcon size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* CTAs & Desktop Audio Preview Pill */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
              <PlanCeremonyButton className="w-full sm:w-auto min-h-[44px] sm:min-h-0" />

              <a
                href={heroWaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full border border-gold/70 bg-[#FFFDF8] hover:bg-gold/10 text-charcoal text-sm font-medium transition-all duration-200 shadow-2xs hover:shadow-sm group cursor-pointer"
              >
                <WhatsAppIcon size={17} className="text-[#1FA463] shrink-0 group-hover:scale-110 transition-transform" />
                <span className="font-heading tracking-wide whitespace-nowrap">Direct WhatsApp</span>
              </a>

              {/* Meditative Chanting Audio Micro-Experience (Desktop — Mobile sits on hero image) */}
              {renderAudioButton("hidden lg:inline-flex px-3.5 py-2 bg-white/80")}
            </div>
          </div>

          {/* ────────────────────────────────────────────
              RIGHT COLUMN: Open Window for Ceremony Background (Desktop)
          ──────────────────────────────────────────── */}
          <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />

        </div>
      </div>

      {/* Bottom subtle antique gold divider strip */}
      <div className="relative z-10 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </section>
  );
}

export default HomeHero;
