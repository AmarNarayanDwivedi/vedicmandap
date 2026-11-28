/**
 * Shared Motion Tokens for Luxury Vedic Ceremony Web Experience
 * Precision easing, slow weighted timings, responsive springs, and accessibility guardrails.
 */

export const motionTokens = {
  duration: {
    micro: 0.2,     // 200ms - micro interactions, buttons, pills, ripples
    fast: 0.35,     // 350ms - tabs, tooltips, popovers
    base: 0.65,     // 650ms - card lifts, dialogs, accordions
    hero: 1.05,     // 1050ms - hero entrance, mask expansions
    mood: 1.2,      // 1200ms - smooth backdrop color transitions
    ambient: 16.0,  // 16s - Ken Burns, slow subtle floats
  },
  easing: {
    // Crisp, luxurious deceleration curve for entrances (no aggressive bounce)
    easeOutExpo: [0.16, 1, 0.3, 1] as const,
    // Smooth gentle easing for page and backdrop transitions
    easeInOutCubic: [0.65, 0, 0.35, 1] as const,
    // Gentle sine wave for ambient drift and breathing loops
    easeInOutSine: [0.37, 0, 0.63, 1] as const,
  },
  spring: {
    // Crisp responsive spring for interactive elements (magnetic buttons, pills)
    stiff: { stiffness: 260, damping: 28 },
    // Soft, luxurious spring for dialogs and carousel cards
    gentle: { stiffness: 140, damping: 22 },
  },
  stagger: {
    fast: 0.05, // 50ms - fast list items, chips
    base: 0.08, // 80ms - standard card grid reveals
    slow: 0.12, // 120ms - hero elements, large text lines
  },
};

/**
 * Checks whether user prefers reduced motion or device is low-memory.
 */
export function isReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isLowPowerDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  // @ts-expect-error deviceMemory is supported in Chromium browsers
  const memory = navigator.deviceMemory;
  const cores = navigator.hardwareConcurrency;
  if (memory && memory <= 4) return true;
  if (cores && cores <= 4) return true;
  return false;
}

