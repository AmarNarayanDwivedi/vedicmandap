"use client";

import React, { useState } from "react";
import { MOODS, MoodId } from "@/components/backdrop/SiteBackdrop";
import { Reveal } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { TiltCard } from "@/components/motion/TiltCard";

export default function BackdropStyleguidePage() {
  const [activeMood, setActiveMood] = useState<MoodId>("dawn");

  const setMood = (m: MoodId) => {
    setActiveMood(m);
    document.documentElement.setAttribute("data-mood", m);
  };

  const moodList: MoodId[] = [
    "dawn",
    "rose",
    "peacock",
    "sandalwood",
    "mehendi",
    "dusk",
    "gold",
    "terracotta",
    "wine",
    "sand",
  ];

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      {/* Floating Sheet Preview Container */}
      <div className="max-w-5xl mx-auto sheet-surface rounded-[28px] p-8 sm:p-12 mb-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8 pb-6 border-b border-[#E2D5BE]/70">
          <div>
            <span className="eyebrow block mb-1">Backdrop &amp; Motion Lab</span>
            <h1 className="font-heading text-3xl sm:text-4xl text-charcoal">
              Festive Wedding Backdrop Matrix
            </h1>
            <p className="text-sm text-charcoal/70 mt-1 font-body">
              Click a mood to preview smooth 1.2s CSS @property gradient wash transitions and examine sheet contrast.
            </p>
          </div>

          <div className="px-4 py-2 rounded-full bg-gold/15 border border-gold/40 text-xs font-semibold uppercase tracking-wider text-charcoal">
            Active: <span className="text-vermilion">{activeMood}</span>
          </div>
        </div>

        {/* 10 Mood Buttons */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {moodList.map((m) => {
            const config = MOODS[m];
            const isActive = activeMood === m;
            return (
              <button
                key={m}
                onClick={() => setMood(m)}
                className={`flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-medium cursor-pointer transition-all duration-200 ${
                  isActive
                    ? "bg-charcoal text-warm-white shadow-sm ring-2 ring-gold"
                    : "bg-[#FFFDF8] text-charcoal border border-[#E2D5BE] hover:border-gold"
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                  style={{ backgroundColor: config.bgB }}
                />
                <span className="capitalize">{m}</span>
              </button>
            );
          })}
        </div>

        {/* Contrast & Readability Verification Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Card 1: Ivory Sheet Surface */}
          <SpotlightCard className="p-6 rounded-2xl bg-[#FAF6EE] border border-[#E2D5BE]/80 shadow-xs">
            <span className="text-[11px] font-mono text-gold-dark uppercase tracking-wider block mb-2">
              Sheet Surface · Contrast PASS (14:1)
            </span>
            <h3 className="font-heading text-xl text-charcoal mb-2">Sacred Vivah Mantras</h3>
            <p className="text-xs text-charcoal/80 leading-relaxed font-body">
              Reading surfaces rest on 94% opaque ivory sheets with organic paper grain, ensuring optimal WCAG AAA readability while festive colors frame the margins.
            </p>
          </SpotlightCard>

          {/* Card 2: 3D Tilt Card with Glare */}
          <TiltCard className="p-6 rounded-2xl bg-[#FFFDF8] border border-[#E2D5BE]/80 shadow-xs">
            <span className="text-[11px] font-mono text-vermilion uppercase tracking-wider block mb-2">
              3D Tilt Card (≤5°)
            </span>
            <h3 className="font-heading text-xl text-charcoal mb-2">Weighted Motion</h3>
            <p className="text-xs text-charcoal/80 leading-relaxed font-body">
              Interactive cards tilt smoothly on desktop mouse-move with soft directional glare, preserving luxury restraint.
            </p>
          </TiltCard>

          {/* Card 3: Color Palette Specs */}
          <div className="p-6 rounded-2xl bg-[#F8F2E4] border border-[#E2D5BE]/80 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono text-charcoal/60 uppercase tracking-wider block mb-2">
                Active Hex Tokens
              </span>
              <div className="space-y-1.5 text-xs font-mono text-charcoal/85">
                <div>bg-a: {MOODS[activeMood].bgA}</div>
                <div>bg-b: {MOODS[activeMood].bgB}</div>
                <div>bg-c: {MOODS[activeMood].bgC}</div>
                <div>glow: {MOODS[activeMood].glow}</div>
              </div>
            </div>
            <div className="text-[11px] text-charcoal/60 italic mt-4 font-body">
              Transitions smoothly via CSS @property in 1.2s.
            </div>
          </div>
        </div>

        {/* Window Section Demo */}
        <div className="mt-8 pt-8 border-t border-[#E2D5BE]/70">
          <div className="text-center max-w-xl mx-auto">
            <span className="eyebrow block mb-2">Window Section Demo</span>
            <h2 className="font-heading text-2xl text-charcoal mb-3">
              Direct Backdrop Window
            </h2>
            <p className="text-xs sm:text-sm text-charcoal/75 leading-relaxed font-body mb-6">
              Between sheets, window sections reveal the pure backdrop mood with floating ivory quote cards, perfect for &ldquo;Words of Devotion&rdquo;.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

