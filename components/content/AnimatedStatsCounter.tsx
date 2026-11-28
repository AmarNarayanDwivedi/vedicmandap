"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { m, useInView } from "motion/react";
import { Users, Flame, Sparkles, HeartHandshake } from "lucide-react";

interface StatItem {
  target: number;
  suffix?: string;
  prefix?: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  highlight?: boolean;
}

const STATS: StatItem[] = [
  {
    target: 4000,
    suffix: "+",
    title: "Spiritual Guides",
    subtitle: "Initiated Priests, Pandits & Vedacharyas",
    icon: Users,
    highlight: false,
  },
  {
    target: 500,
    suffix: "+",
    title: "Types of Pooja",
    subtitle: "Covering all major Vedic rituals & sanskars",
    icon: Flame,
    highlight: false,
  },
  {
    target: 10000,
    suffix: "+",
    title: "Poojas Performed",
    subtitle: "Bringing sacred Vedic blessings across India",
    icon: Sparkles,
    highlight: true,
  },
  {
    target: 500,
    suffix: "+",
    title: "Weddings Organised",
    subtitle: "Conducted with 100% sacred shastric perfection",
    icon: HeartHandshake,
    highlight: false,
  },
];

function CounterDigit({
  target,
  prefix = "",
  suffix = "",
  inView,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) {
      setCount(0);
      return;
    }

    const duration = 850; // Fast and snappy counting effect (850ms)
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Fast exponential ease-out formula
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = Math.floor(easeProgress * target);

      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(target);
      }
    };

    const animId = requestAnimationFrame(updateCounter);
    return () => cancelAnimationFrame(animId);
  }, [inView, target]);

  return (
    <span className="inline-flex items-baseline font-heading tracking-tight">
      {prefix && <span className="text-gold text-2xl sm:text-3xl mr-0.5">{prefix}</span>}
      <span className="tabular-nums">{count.toLocaleString()}</span>
      {suffix && (
        <span className="text-gold font-serif font-light text-2xl sm:text-3xl lg:text-4xl ml-1">
          {suffix}
        </span>
      )}
    </span>
  );
}

export function AnimatedStatsCounter({
  className = "",
  variant = "cards",
}: {
  className?: string;
  variant?: "cards" | "editorial";
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Animate on scroll every time it enters the viewport
  const isInView = useInView(ref, { amount: 0.25, once: false });

  if (variant === "editorial") {
    return (
      <div ref={ref} className={`w-full ${className}`}>
        <div className="rounded-3xl border border-[#DFD2BC] bg-[#FAF6EE] overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Photo & Legacy Callout */}
            <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] bg-[#1F1D1A]">
              <Image
                src="/images/real-pooja-photo/shadi.webp"
                alt="Traditional Vedic wedding ritual presided over by our Acharyas"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1D1A]/90 via-[#1F1D1A]/40 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8 text-white">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5C27A] mb-2">
                  Pan-India Vedic Legacy
                </span>
                <h2 className="font-heading font-normal text-3xl sm:text-4xl text-white leading-tight">
                  Devotion Backed by Numbers
                </h2>
                <p className="text-xs sm:text-sm text-white/85 mt-2 leading-relaxed max-w-sm">
                  Decades of Gurukul discipline, sacred fire rituals, and multi-generational family trust across India.
                </p>
              </div>
            </div>

            {/* Right 2x2 Architectural Ledger Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#DFD2BC] bg-white">
              {STATS.map((stat, idx) => {
                const Icon = stat.icon;
                const borderTop = idx >= 2 ? "sm:border-t sm:border-[#DFD2BC]" : "";
                return (
                  <m.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 18 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className={`p-6 sm:p-8 flex flex-col justify-between gap-4 ${borderTop} ${
                      stat.highlight ? "bg-[#FFFDF8]" : "bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-full bg-[#FAF6EE] border border-[#DFD2BC] flex items-center justify-center text-[#7A1E1A]">
                        <Icon size={18} />
                      </div>
                      {stat.highlight && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#7A1E1A] text-white">
                          Sacred Milestone
                        </span>
                      )}
                    </div>

                    <div>
                      <div className="font-heading font-normal text-4xl sm:text-[44px] text-[#1F1D1A] leading-none mb-2">
                        <CounterDigit
                          target={stat.target}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                          inView={isInView}
                        />
                      </div>
                      <h3 className="font-heading font-medium text-lg text-[#1F1D1A]">
                        {stat.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A433B] mt-1 leading-relaxed">
                        {stat.subtitle}
                      </p>
                    </div>
                  </m.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className={`w-full ${className}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        {STATS.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <m.div
              key={stat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative rounded-2xl p-6 sm:p-7 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl cursor-default overflow-hidden ${
                stat.highlight
                  ? "bg-gradient-to-b from-white/55 via-[#FFFDF8]/40 to-gold/15 backdrop-blur-md border-2 border-gold/75 shadow-[0_8px_30px_rgba(176,141,79,0.18)]"
                  : "bg-white/40 hover:bg-white/65 backdrop-blur-md border border-gold/30 hover:border-gold/75 shadow-[0_4px_20px_rgba(176,141,79,0.08)] hover:shadow-xl"
              }`}
            >
              {/* Subtle gold sheen sweep on hover */}
              <div
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-gold/20 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* Decorative corner accent */}
              <div
                className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-gold/20 to-transparent rounded-bl-3xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gold/15 border border-gold/35 flex items-center justify-center text-gold group-hover:scale-110 group-hover:bg-gold group-hover:text-white transition-all duration-300 shrink-0">
                  <Icon size={22} />
                </div>
                {stat.highlight && (
                  <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full bg-gold/25 text-[#8C6527] border border-gold/40">
                    Sacred Milestone
                  </span>
                )}
              </div>

              {/* Animated number with luxury editorial serif typography */}
              <div className="font-heading font-medium text-4xl sm:text-5xl lg:text-[52px] text-charcoal tracking-tight group-hover:text-gold transition-colors duration-300 leading-none mb-2.5">
                <CounterDigit
                  target={stat.target}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  inView={isInView}
                />
              </div>

              {/* Title & Subtitle */}
              <h3 className="font-heading font-medium text-lg sm:text-xl text-charcoal mb-1">
                {stat.title}
              </h3>
              <p className="text-xs sm:text-sm text-charcoal/75 font-body leading-relaxed">
                {stat.subtitle}
              </p>

              {/* Bottom gold accent bar */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/40 to-transparent group-hover:via-gold transition-all duration-300"
                aria-hidden="true"
              />
            </m.div>
          );
        })}
      </div>
    </div>
  );
}

export default AnimatedStatsCounter;
