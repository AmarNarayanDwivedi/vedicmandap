export interface PackageDefinition {
  id: string;
  name: string;
  badge?: string;
  startingPrice: number;
  startingPriceFormatted: string;
  bestFor: string;
  summary: string;
  inclusions: string[];
  numberOfAcharyas: string;
  samagriScope: string;
  samagriHighlights: string[];
  muhuratScope: string;
  duration: string;
  ritualHighlights: string[];
  languages: string[];
  dossierIncluded: boolean;
  samagriNote: string;
  grahPraveshNote?: string;
  travelNote: string;
}

export interface VerifiedAddOn {
  id: string;
  name: string;
  description: string;
  status: "Available — requires business confirmation" | "Price to be confirmed with our team";
}

export const WEDDING_PACKAGES: PackageDefinition[] = [
  {
    id: "wedding-essentials",
    name: "Wedding Essentials",
    badge: "Core Vedic Ceremony",
    startingPrice: 11000,
    startingPriceFormatted: "₹11,000",
    bestFor: "Focused Vedic Vivah ceremony with authentic samagri and initiated Acharya",
    summary: "Essential sacred Vivah ceremony covering core Vedic pooja, 1 initiated Acharya, and turnkey pooja samagri.",
    numberOfAcharyas: "1 Initiated Gurukul Acharya",
    samagriScope: "Pure copper havan kund, certified Desi cow bilona ghee, sacred samidha wood & 40+ organic herbs included.",
    samagriHighlights: [
      "Pure insulated copper havan kund with fire-mat safety compliance",
      "Certified Desi cow A2 bilona ghee for sacred ahutis",
      "Sacred dry samidha wood (Palasa, Peepal, Mango)",
      "Navagraha herbs: Jau, Til, Guggal, Camphor, Dhoop, Cardamom",
      "Roli, Kumkum, Sandalwood paste, Akshat, Haldi, Janeu & Mauli",
    ],
    muhuratScope: "Pre-ceremony Vivah Lagna auspicious timing orientation.",
    duration: "2.5 to 3.5 hours",
    languages: ["Sanskrit", "Marathi", "Hindi", "English"],
    dossierIncluded: false,
    inclusions: [
      "Wedding pooja",
      "Pooja samagri",
      "1 Initiated Gurukul Acharya",
      "Bilingual ritual explanation",
      "Fire-safe insulated havan setup",
    ],
    ritualHighlights: [
      "Ganesh Pujan & Punyahavachanam",
      "Antarpat & Mangalashtak recitation",
      "Kanyadaan & Hastamelap",
      "Vivah Homa & Laja Homa (Sacred Fire Oblations)",
      "Saptapadi (The 7 Sacred Vows & Steps)",
      "Mangalsutra Dharan & Sindoor Daan",
      "Vedic Aashirwad & Elders' Blessings",
    ],
    samagriNote: "Pure pooja samagri included. (Fresh flowers, garlands, and fresh coconuts/fruits are arranged by family).",
    travelNote: "Travel arrangements depend on the location and will be confirmed with our team.",
  },
  {
    id: "wedding-and-muhurat",
    name: "Wedding & Muhurat",
    badge: "Most Popular",
    startingPrice: 31000,
    startingPriceFormatted: "₹31,000",
    bestFor: "Couples planning both engagement and wedding with Shastric astrological guidance",
    summary: "Full dual-ceremony coverage: engagement and wedding poojas with certified Shastric muhurat calculations.",
    numberOfAcharyas: "1–2 Experienced Vedic Acharyas",
    samagriScope: "Complete turnkey havan and pooja samagri provided for both Engagement and Wedding ceremonies.",
    samagriHighlights: [
      "Dual-ceremony samagri: Complete kits for both Engagement and Wedding",
      "Insulated copper havan kund with fire safety compliance",
      "Certified Desi cow A2 bilona ghee & sacred samidha wood",
      "Engagement thali sanctification materials & sacred threads",
      "Full organic herbal havan blends & camphor",
    ],
    muhuratScope: "2 Certified Shastric Muhurats (Engagement Muhurat + Wedding Vivah Lagna) by senior Jyotish Acharya.",
    duration: "Dual Milestones: Engagement (~2 hrs) + Wedding (3.5–4 hrs)",
    languages: ["Sanskrit", "Marathi", "Hindi", "English"],
    dossierIncluded: true,
    inclusions: [
      "Engagement pooja",
      "Engagement muhurat",
      "Wedding pooja",
      "Wedding muhurat",
      "1–2 Experienced Vedic Acharyas",
      "Complete samagri for both ceremonies",
      "Written Ceremony Dossier for families",
    ],
    ritualHighlights: [
      "Engagement Shastric Roka / Sagai Sankalp",
      "Pre-ceremony family briefing & lagna orientation",
      "Ganesh Pujan, Kalash Sthapana & Punyahavachanam",
      "Antarpat & Traditional Mangalashtak",
      "Kanyadaan, Hastamelap & Vivah Homa",
      "Saptapadi with live bilingual vow translation",
      "Sindoor Daan, Mangalsutra Dharan & Surya Darshan",
      "Purna Ahuti & Maha Aashirwad",
    ],
    samagriNote: "Complete samagri for both milestones included. (Fresh florals & coconuts arranged by family).",
    travelNote: "Travel arrangements depend on the location and will be confirmed with our team.",
  },
  {
    id: "complete-wedding-rituals",
    name: "Complete Wedding Rituals",
    badge: "All-Inclusive Traditional",
    startingPrice: 51000,
    startingPriceFormatted: "₹51,000",
    bestFor: "End-to-end traditional journey including Kundali Milan, Haldi, and separate Grah Pravesh",
    summary: "Comprehensive multi-ritual coverage from horoscope matching to post-wedding sacred home entry.",
    numberOfAcharyas: "2 Senior Gurukul Acharyas",
    samagriScope: "All-inclusive turnkey sacred samagri packages across Haldi, Engagement, Vivah, and Grah Pravesh.",
    samagriHighlights: [
      "Comprehensive multi-milestone samagri kits for all 4 ceremonial phases",
      "Insulated copper havan kund & sacred fire altar accessories",
      "Haldi mangala snanam consecrated turmeric & sacred herbs",
      "A2 Desi cow bilona ghee, medicinal wood & navagraha samidha",
      "Full Grah Pravesh kalash, coconut, mango leaves, and milk-boiling samagri",
    ],
    muhuratScope: "Complete Astrological Suite: Kundali Milan (Ashta Kuta analysis) + Engagement, Wedding & Grah Pravesh Muhurats.",
    duration: "Comprehensive Multi-Milestone Coverage (Haldi + Engagement + Wedding + Grah Pravesh)",
    languages: ["Sanskrit", "Marathi", "Hindi", "English"],
    dossierIncluded: true,
    inclusions: [
      "Engagement pooja",
      "Engagement muhurat",
      "Wedding pooja",
      "Wedding muhurat",
      "Kundali Milan",
      "Haldi pooja",
      "One separate Grah Pravesh ceremony",
      "2 Senior Gurukul Acharyas (Lead Purohit + Associate Chanting Acharya)",
      "Turnkey samagri for all 4 ceremonial milestones",
      "Full Ceremony Dossier with translated Vedic vows",
    ],
    ritualHighlights: [
      "Detailed Ashta Kuta Kundali Milan compatibility analysis",
      "Formal Engagement ceremony & ring sanctification",
      "Haldi ceremony sanctification with Vedic purificatory mantras",
      "Ganesh Sthapana, Kalash Pujan & Navagraha Homa",
      "Antarpat & Traditional Mangalashtak recitation",
      "Vivah Homa, Laja Homa & Ashmarohana (Stone stepping)",
      "Saptapadi with profound bilingual commentary for guests",
      "Sindoor Daan, Mangalsutra & Dhruva-Arundhati Darshan",
      "One separate dedicated Grah Pravesh ceremony (flexible date)",
      "Final Purna Ahuti, Shanti Paath & Maha Aashirwad",
    ],
    samagriNote: "All-inclusive samagri for 4 ceremonial milestones. (Fresh flowers & fruits arranged by family).",
    grahPraveshNote: "Includes exactly one separate Grah Pravesh ceremony (scheduled flexibly before or after the wedding day as per auspicious muhurat).",
    travelNote: "Travel arrangements depend on the location and will be confirmed with our team.",
  },
];

export const VERIFIED_ADD_ONS: VerifiedAddOn[] = [
  {
    id: "ganesh-sthapana",
    name: "Ganesh Sthapana",
    description: "Auspicious invocation of Lord Ganesha to remove obstacles prior to wedding festivities.",
    status: "Price to be confirmed with our team",
  },
  {
    id: "mandap-pooja",
    name: "Mandap Pooja",
    description: "Sacred consecration of the wedding mandap and four foundational pillars before rituals.",
    status: "Price to be confirmed with our team",
  },
  {
    id: "kalash-sthapana",
    name: "Kalash Sthapana",
    description: "Ceremonial invocation of Varuna and the sacred rivers into the consecrated brass/copper kalash.",
    status: "Price to be confirmed with our team",
  },
  {
    id: "additional-muhurat",
    name: "Additional Muhurat Consultation",
    description: "Extended astronomical chart analysis for pre-wedding events, departure, or reception timings.",
    status: "Price to be confirmed with our team",
  },
  {
    id: "post-wedding-rituals",
    name: "Post-Wedding Rituals",
    description: "Traditional blessings, Satyanarayan pooja, or Kuldevi/Kuldevata abhishek following nuptials.",
    status: "Price to be confirmed with our team",
  },
  {
    id: "additional-family-poojas",
    name: "Additional Family Poojas",
    description: "Navagraha Shanti, Gauri Hara pooja, or customized ancestral blessing ceremonies for extended family.",
    status: "Price to be confirmed with our team",
  },
  {
    id: "additional-samagri",
    name: "Additional Pooja Samagri",
    description: "Extended supplies of certified Desi cow bilona ghee, medicinal wood, and custom organic havan herbs.",
    status: "Price to be confirmed with our team",
  },
  {
    id: "ceremony-coordination",
    name: "Additional Ceremony Coordination",
    description: "Dedicated on-ground ritual coordinator to manage thali handoffs, flower distributions, and timing.",
    status: "Price to be confirmed with our team",
  },
];

export const COMPARISON_CRITERIA = [
  {
    label: "Number of Acharyas",
    description: "Initiated Gurukul Vedic priests with fluent pronunciation and translation",
    essentials: "1 Initiated Gurukul Acharya",
    muhurat: "1–2 Experienced Acharyas",
    complete: "2 Senior Gurukul Acharyas",
  },
  {
    label: "Pooja Samagri Details",
    description: "Copper havan kund, certified cow ghee, sacred wood & organic herbal blends",
    essentials: "Turnkey Samagri Included",
    muhurat: "Samagri for Both Ceremonies",
    complete: "All-Inclusive Multi-Milestone Samagri",
  },
  {
    label: "Muhurat Scope",
    description: "Astrological Vivah Lagna and milestone timing calculations",
    essentials: "Lagna Time Alignment",
    muhurat: "2 Certified Muhurats (Engagement + Wedding)",
    complete: "Full Astrological Suite (Kundali + 3 Muhurats)",
  },
  {
    label: "Wedding Pooja (Vivah Homa)",
    description: "Authentic Vivah Homa, Saptapadi, Kanyadaan & Mangalashtak",
    essentials: "Included",
    muhurat: "Included",
    complete: "Included",
  },
  {
    label: "Engagement Pooja",
    description: "Traditional Sagai / Roka ritual sanctifying the alliance with family blessings",
    essentials: "Optional Add-on",
    muhurat: "Included",
    complete: "Included",
  },
  {
    label: "Kundali Milan",
    description: "Detailed Ashta Kuta horoscope compatibility analysis for the bride & groom",
    essentials: "Optional Add-on",
    muhurat: "Optional Add-on",
    complete: "Included (Ashta Kuta Analysis)",
  },
  {
    label: "Haldi Pooja",
    description: "Auspicious turmeric ceremony sanctification with Vedic mantras and purificatory rites",
    essentials: "Optional Add-on",
    muhurat: "Optional Add-on",
    complete: "Included",
  },
  {
    label: "Separate Grah Pravesh",
    description: "One dedicated ritual ceremony welcoming the bride into her new home (scheduled flexibly)",
    essentials: "Optional Add-on",
    muhurat: "Optional Add-on",
    complete: "Included (1 Dedicated Ceremony)",
  },
  {
    label: "Estimated Duration",
    description: "Total ceremony engagement across ritual sessions",
    essentials: "2.5 to 3.5 Hours",
    muhurat: "Dual Sessions (~6 Hours total)",
    complete: "Multi-Day Milestone Journey",
  },
  {
    label: "Bilingual Explanation",
    description: "Clear live explanation of vows & mantras in Sanskrit with Marathi/Hindi/English",
    essentials: "Included",
    muhurat: "Included",
    complete: "Included",
  },
  {
    label: "Ceremony Dossier",
    description: "Written guide detailing each ritual, Sanskrit mantras, and significance for family",
    essentials: "Optional Add-on",
    muhurat: "Included",
    complete: "Included",
  },
  {
    label: "Travel & Logistics Note",
    description: "Local & outstation priest transit guidance based on venue proximity",
    essentials: "Varies by location*",
    muhurat: "Varies by location*",
    complete: "Varies by location*",
  },
];

export interface RecommendationResult {
  recommendedPackage: PackageDefinition;
  reason: string;
  matchedFeatures: string[];
}

export function recommendPackage(selectedRituals: string[]): RecommendationResult {
  const hasGrahPravesh = selectedRituals.includes("grah-pravesh");
  const hasHaldi = selectedRituals.includes("haldi");
  const hasKundali = selectedRituals.includes("kundali");
  const hasEngagement = selectedRituals.includes("engagement-pooja") || selectedRituals.includes("engagement-muhurat");
  const hasWeddingMuhurat = selectedRituals.includes("wedding-muhurat");

  if (hasGrahPravesh || hasHaldi || hasKundali) {
    const pkg = WEDDING_PACKAGES.find((p) => p.id === "complete-wedding-rituals")!;
    const matched = [];
    if (hasGrahPravesh) matched.push("One separate Grah Pravesh ceremony");
    if (hasHaldi) matched.push("Haldi pooja");
    if (hasKundali) matched.push("Kundali Milan (Horoscope Matching)");
    if (hasEngagement) matched.push("Engagement pooja & muhurat");
    matched.push("Wedding pooja & wedding muhurat");
    matched.push("2 Senior Gurukul Acharyas");

    return {
      recommendedPackage: pkg,
      reason:
        "Based on your requirement for comprehensive pre/post-wedding rituals (including Haldi, Kundali Milan, and a separate Grah Pravesh with 2 Senior Acharyas), the Complete Wedding Rituals package offers the most complete coverage without needing multiple individual add-ons.",
      matchedFeatures: matched,
    };
  }

  if (hasEngagement || hasWeddingMuhurat) {
    const pkg = WEDDING_PACKAGES.find((p) => p.id === "wedding-and-muhurat")!;
    const matched = [];
    if (hasEngagement) matched.push("Engagement pooja & engagement muhurat");
    if (hasWeddingMuhurat) matched.push("Wedding muhurat consultation");
    matched.push("Core wedding pooja");
    matched.push("1–2 Experienced Vedic Acharyas");

    return {
      recommendedPackage: pkg,
      reason:
        "You selected ceremonies spanning both the engagement and wedding milestones with muhurat timing. The Wedding & Muhurat package aligns perfectly with dual-ceremony Shastric guidance.",
      matchedFeatures: matched,
    };
  }

  const pkg = WEDDING_PACKAGES.find((p) => p.id === "wedding-essentials")!;
  return {
    recommendedPackage: pkg,
    reason:
      "For couples focusing purely on the core Vedic wedding day ceremony, the Wedding Essentials package provides authentic Vivah pooja, 1 initiated Acharya, along with complete pooja samagri.",
    matchedFeatures: ["Wedding pooja", "Pure pooja samagri", "1 Initiated Gurukul Acharya"],
  };
}

export interface BookingEnquiryPayload {
  customerName: string;
  contactNumber: string;
  locationName: string;
  packageId: string;
  approxDate: string;
  venueStatus?: string;
  selectedAddOns: string[];
  notes?: string;
}

export function buildWhatsAppEnquiryText(payload: BookingEnquiryPayload): string {
  const pkg = WEDDING_PACKAGES.find((p) => p.id === payload.packageId) || WEDDING_PACKAGES[0];

  const lines = [
    "Namaste Vedic Pooja Team,",
    "",
    "I would like to enquire about planning a Vedic wedding ceremony.",
    "",
    `📍 Location: ${payload.locationName}`,
    `⚜️ Package: ${pkg.name} (Starting from ${pkg.startingPriceFormatted})`,
    `👨‍🦲 Acharyas: ${pkg.numberOfAcharyas}`,
    `🌿 Samagri Scope: ${pkg.samagriScope}`,
    `📅 Approximate Date / Month: ${payload.approxDate || "To be discussed"}`,
    `👤 Name: ${payload.customerName}`,
    `📞 Contact: ${payload.contactNumber}`,
  ];

  if (payload.venueStatus) {
    lines.push(`🏛️ Venue Status: ${payload.venueStatus}`);
  }

  if (payload.selectedAddOns.length > 0) {
    lines.push(`✨ Selected Add-ons to Discuss: ${payload.selectedAddOns.join(", ")}`);
  }

  if (payload.notes && payload.notes.trim()) {
    lines.push(`📝 Notes / Specific Traditions: ${payload.notes.trim()}`);
  }

  lines.push(
    "",
    "Please check Acharya availability and share details on travel arrangements and next steps.",
    "",
    "(Note: I understand that booking is confirmed manually by your team after review.)"
  );

  return lines.join("\n");
}
