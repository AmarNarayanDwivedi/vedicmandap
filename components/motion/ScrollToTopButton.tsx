"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowUp } from "lucide-react";
import { motionTokens } from "@/lib/motion/tokens";

export function ScrollToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {show && (
        <m.button
          key="scroll-to-top"
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          whileHover={{ y: -2, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: motionTokens.duration.fast, ease: motionTokens.easing.easeOutExpo }}
          className="fixed bottom-20 left-4 sm:bottom-6 sm:left-6 z-40 w-10 h-10 rounded-full bg-[#FFFDF8]/95 backdrop-blur-xs border border-[#D4A96A]/60 text-[#7A1E1A] shadow-md hover:shadow-lg hover:border-[#B08D4F] flex items-center justify-center cursor-pointer"
        >
          <ArrowUp size={18} />
        </m.button>
      )}
    </AnimatePresence>
  );
}
