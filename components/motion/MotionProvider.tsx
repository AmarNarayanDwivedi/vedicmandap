"use client";

import React from "react";
import { LazyMotion, domAnimation } from "motion/react";

/**
 * Global lightweight motion provider using LazyMotion and domAnimation.
 * Ensures the bundle size remains strictly within budgets (< 170 KB gzipped).
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict={false}>
      {children}
    </LazyMotion>
  );
}

