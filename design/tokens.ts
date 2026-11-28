/**
 * Design Tokens — Vedic Wedding Brand System
 * Source: Premium_Indian_Wedding_Brand_Style_Guide.png & Vedic_Wedding_Ornament_Styleboard.png
 */

export const colors = {
  // Core palette
  ivory: "#FAF6EE",         // Page background
  card: "#FFFDF8",          // Card background
  sand: "#EFE7D8",          // Alternate sections background
  gold: "#B08D4F",          // Antique gold: accents, hairlines, icons
  vermilion: "#B4322B",     // Primary buttons, links, active breadcrumb
  ink: "#1F1D1A",           // Primary text
  whatsapp: "#1FA463",      // Dedicated WhatsApp button & badge

  // Derived tokens
  goldLight: "#D4A96A",
  goldDark: "#8C6527",
  goldHairline: "rgba(176, 141, 79, 0.45)",
  goldHairlineSubtle: "rgba(176, 141, 79, 0.20)",
  inkSoft: "rgba(31, 29, 26, 0.65)",
  inkMuted: "rgba(31, 29, 26, 0.45)",
  vermilionDark: "#8F2420",
  vermilionLight: "#C7443D",
  darkBg: "#1A1714",        // Charcoal for jaali lattice footer & CTA band
  darkBorder: "#3A2E22",
  sandTint: "rgba(239, 231, 216, 0.50)",
} as const;

export const typography = {
  // Fluid scale definitions
  fontSize: {
    h1: "clamp(2.5rem, 5.5vw, 4rem)",      // 40px to 64px
    h2: "clamp(1.875rem, 4vw, 2.5rem)",     // 30px to 40px
    h3: "clamp(1.5rem, 2.5vw, 1.75rem)",    // 24px to 28px
    bodyLarge: "1.125rem",                  // 18px
    bodyMedium: "1rem",                     // 16px
    bodySmall: "0.875rem",                  // 14px
    eyebrow: "0.6875rem",                   // 11px uppercase
    fineprint: "0.75rem",                   // 12px
  },
  lineHeight: {
    heading: 1.15,
    body: 1.6,
    relaxed: 1.75,
  },
  letterSpacing: {
    eyebrow: "0.22em",
    heading: "-0.01em",
  },
} as const;

export const radii = {
  card: "14px",
  input: "10px",
  image: "12px",
  chip: "9999px",
  button: "9999px",
  pill: "9999px",
} as const;

export const shadows = {
  card: "0 8px 24px rgba(31, 29, 26, 0.06)",
  cardHover: "0 14px 36px rgba(176, 141, 79, 0.14)",
  modal: "0 24px 64px rgba(31, 29, 26, 0.22)",
  goldGlow: "0 0 24px rgba(176, 141, 79, 0.25)",
} as const;

export const spacing = {
  sectionPaddingY: "clamp(4rem, 8vw, 6.5rem)",
  containerMax: "1320px",
} as const;

