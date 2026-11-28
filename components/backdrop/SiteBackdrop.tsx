"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { isReducedMotion, isLowPowerDevice } from "@/lib/motion/tokens";

export type MoodId =
  | "dawn"
  | "rose"
  | "peacock"
  | "sandalwood"
  | "mehendi"
  | "dusk"
  | "gold"
  | "terracotta"
  | "wine"
  | "sand";

export interface MoodConfig {
  id: MoodId;
  bgA: string;
  bgB: string;
  bgC: string;
  glow: string;
}

export const MOODS: Record<MoodId, MoodConfig> = {
  dawn: {
    id: "dawn",
    bgA: "#FFFFFF",
    bgB: "#FFFDF8",
    bgC: "#FAF7EE",
    glow: "#FFFFFF",
  },
  rose: {
    id: "rose",
    bgA: "#FFFFFF",
    bgB: "#FCF9F7",
    bgC: "#F8F4F0",
    glow: "#FFFDFC",
  },
  peacock: {
    id: "peacock",
    bgA: "#FFFFFF",
    bgB: "#F9FAF9",
    bgC: "#F4F6F4",
    glow: "#FFFFFF",
  },
  sandalwood: {
    id: "sandalwood",
    bgA: "#FFFFFF",
    bgB: "#FAF8F3",
    bgC: "#F5F2E9",
    glow: "#FFFDF8",
  },
  mehendi: {
    id: "mehendi",
    bgA: "#FFFFFF",
    bgB: "#FAF9F5",
    bgC: "#F5F4EC",
    glow: "#FFFFFF",
  },
  dusk: {
    id: "dusk",
    bgA: "#FFFFFF",
    bgB: "#FAF8F9",
    bgC: "#F6F3F5",
    glow: "#FFFFFF",
  },
  gold: {
    id: "gold",
    bgA: "#FFFFFF",
    bgB: "#FAF8F2",
    bgC: "#F6F2E7",
    glow: "#FFFDF5",
  },
  terracotta: {
    id: "terracotta",
    bgA: "#FFFFFF",
    bgB: "#FAF8F6",
    bgC: "#F6F2EE",
    glow: "#FFFFFF",
  },
  wine: {
    id: "wine",
    bgA: "#FFFFFF",
    bgB: "#FAF8FA",
    bgC: "#F5F2F4",
    glow: "#FFFFFF",
  },
  sand: {
    id: "sand",
    bgA: "#FFFFFF",
    bgB: "#FAF8F4",
    bgC: "#F6F3EB",
    glow: "#FFFDF8",
  },
};

/**
 * SiteBackdrop
 * Fixed, full-screen celebratory backdrop moving beneath floating ivory sheets.
 * Transitions smoothly between 10 section moods via CSS variables.
 */
export function SiteBackdrop() {
  const [enableParticles, setEnableParticles] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const pathname = usePathname();
  const isHeroPage = pathname === "/";

  useEffect(() => {
    // Only enable particles if not reduced motion and not low power
    if (!isReducedMotion() && !isLowPowerDevice() && window.innerWidth >= 768) {
      setEnableParticles(true);
    }

    // Pause all CSS and RAF animations when tab is hidden
    const handleVisibilityChange = () => {
      setIsPaused(document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Section Mood IntersectionObserver (observes [data-mood])
    const sections = document.querySelectorAll<HTMLElement>("[data-mood]");
    if (sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const mood = entry.target.getAttribute("data-mood");
              if (mood) {
                document.documentElement.setAttribute("data-mood", mood);
              }
            }
          });
        },
        { threshold: 0.35, rootMargin: "-10% 0px -10% 0px" }
      );

      sections.forEach((s) => observer.observe(s));
      return () => {
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        observer.disconnect();
      };
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 pointer-events-none select-none z-[-1] h-[100lvh] overflow-hidden ${isPaused ? "backdrop-paused" : ""
        }`}
      aria-hidden="true"
    >
      {/* 1. Global Fixed Sacred Backdrop for All Other Pages (Except Hero Page) */}
      {!isHeroPage ? (
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          <Image
            src="/images/hero/Elegant Indian Wedding Pooja Backdrop.avif"
            alt="Sacred Vedic Ceremony Background"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
            quality={95}
          />
          {/* Subtle warm luxury scrim for high text contrast without washing out the festive details */}
          <div className="absolute inset-0 bg-[#FAF6EE]/35 backdrop-blur-[0.5px]" />
          {/* Silk / Paper Grain Texture */}
          <div
            className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />
        </div>
      ) : (
        /* 2. Hero Page (Home) Dedicated Ceremonial Festive Atmosphere */
        <>
          {/* 2a. Dynamic Festive Color Wash */}
          <div className="absolute inset-0 festive-color-wash transition-all duration-[1200ms] ease-in-out" />

          {/* 2b. Silk / Paper Grain Texture */}
          <div
            className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* 2c. Primary Rotating Gold Mandala (900px, 160s slow rotation) */}
          <div
            className="absolute -top-[15%] -right-[15%] w-[880px] h-[880px] opacity-[0.14] pointer-events-none will-change-transform"
          >
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full text-gold animate-spin-mandala-slow"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            >
              <circle cx="100" cy="100" r="95" strokeDasharray="3 3" />
              <circle cx="100" cy="100" r="85" />
              <circle cx="100" cy="100" r="70" />
              <circle cx="100" cy="100" r="50" strokeDasharray="2 4" />
              <circle cx="100" cy="100" r="30" />
              <circle cx="100" cy="100" r="10" fill="currentColor" fillOpacity="0.2" />
              {/* 16 Radial Lotus Petals */}
              {Array.from({ length: 16 }).map((_, i) => {
                const rot = i * 22.5;
                return (
                  <g key={i} transform={`rotate(${rot} 100 100)`}>
                    <path
                      d="M100 30 C92 50 92 70 100 85 C108 70 108 50 100 30 Z"
                      fill="currentColor"
                      fillOpacity="0.12"
                    />
                    <circle cx="100" cy="20" r="2.5" fill="currentColor" />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 2d. Secondary Counter-Rotating Mandala (540px, bottom-left) */}
          <div
            className="absolute -bottom-[10%] -left-[10%] w-[540px] h-[540px] opacity-[0.10] pointer-events-none will-change-transform"
          >
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full text-gold animate-spin-mandala-reverse"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
            >
              <circle cx="100" cy="100" r="90" />
              <circle cx="100" cy="100" r="65" strokeDasharray="4 4" />
              <circle cx="100" cy="100" r="40" />
              {Array.from({ length: 12 }).map((_, i) => (
                <path
                  key={i}
                  transform={`rotate(${i * 30} 100 100)`}
                  d="M100 45 C88 65 88 80 100 90 C112 80 112 65 100 45 Z"
                  fill="currentColor"
                  fillOpacity="0.08"
                />
              ))}
            </svg>
          </div>

          {/* 2e. Ambient Diya Glow Drift Pools */}
          <div className="absolute top-[20%] left-[15%] w-[420px] h-[420px] rounded-full diya-glow-1 pointer-events-none" />
          <div className="absolute bottom-[25%] right-[20%] w-[500px] h-[500px] rounded-full diya-glow-2 pointer-events-none" />

          {/* 2f. Drifting Marigold Petals & Golden Sparks (Desktop only) */}
          {enableParticles && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`absolute marigold-petal marigold-petal-${(i % 5) + 1}`}
                  style={{
                    left: `${(i * 10 + 5) % 95}%`,
                    animationDelay: `${i * 1.8}s`,
                    animationDuration: `${14 + (i % 6) * 3}s`,
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-[#E67E22] opacity-75 transform rotate-45"
                  >
                    <path
                      d="M12 2 C8 7 6 12 12 22 C18 12 16 7 12 2 Z"
                      fill="currentColor"
                      fillOpacity="0.8"
                    />
                  </svg>
                </div>
              ))}
            </div>
          )}

          {/* 2g. Subtle Edge Vignette */}
          <div className="absolute inset-0 bg-radial-[ellipse_at_center] from-transparent via-black/5 to-black/25 pointer-events-none" />
        </>
      )}
    </div>
  );
}

