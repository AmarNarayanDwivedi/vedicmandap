"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { LotusIcon } from "@/components/ui/icons";
import { isReducedMotion, motionTokens } from "@/lib/motion/tokens";

/**
 * Lightweight initial Vedic lotus page-load veil.
 * Fades out smoothly after hydration without blocking SEO or reduced-motion users.
 */
export function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (isReducedMotion()) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 420);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          key="vedic-page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: motionTokens.easing.easeOutExpo } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF6EE] pointer-events-none"
          aria-hidden="true"
        >
          <m.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: motionTokens.easing.easeOutExpo }}
            className="flex flex-col items-center gap-3"
          >
            <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-white border border-[#E2D5BE] shadow-sm">
              <LotusIcon size={30} className="text-[#B08D4F]" />
              <m.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#D97706] border-r-[#B4322B]/50"
              />
            </div>

            <div className="text-center space-y-0.5">
              <p className="font-heading text-lg text-[#7A1E1A] tracking-wide">
                Vedic Mandap
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#B08D4F] font-semibold">
                Shubh Vivah Concierge
              </p>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
