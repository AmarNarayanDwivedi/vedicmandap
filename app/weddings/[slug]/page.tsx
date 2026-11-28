import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  getAllServices,
  getServiceBySlug,
  getAcharyaBySlug,
  getFaqsByIds,
} from "@/lib/content";
import {
  constructMetadata,
  buildServiceJsonLd,
  buildBreadcrumbListJsonLd,
  buildFaqPageJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { FaqList } from "@/components/content/FaqList";
import { CeremonyMobileBar } from "@/components/ceremonies/CeremonyMobileBar";
import { CeremonyReviewsSection } from "@/components/ceremonies/CeremonyReviewsSection";
import {
  WeddingServiceInteractive,
  type CeremonyPackageTier,
} from "@/components/ceremonies/WeddingServiceInteractive";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import siteConfig from "@/content/site.json";
import { LotusIcon, WhatsAppIcon } from "@/components/ui/icons";
import {
  Clock,
  Users,
  Flame,
  Sparkles,
  BookOpen,
  ArrowRight,
  Coins,
  Calendar,
  MapPin,
  ScrollText,
  Compass,
} from "lucide-react";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const services = getAllServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return constructMetadata({
    title: service.seo.title,
    description: service.seo.description,
    pathname: `/weddings/${service.slug}`,
    image: service.heroImage?.src || "/images/services/service-vivah.avif",
    noindex: service.placeholder || !service.indexable,
  });
}

const VERIFIED_TIERS_BY_SLUG: Record<string, CeremonyPackageTier[]> = {
  "wedding-ceremony": [
    {
      id: "wedding-essentials",
      name: "Core Vivah",
      badge: "Intimate Wedding",
      priceAmount: 11000,
      priceFormatted: "₹11,000",
      originalFormatted: "₹13,000",
      duration: "2.5 – 3 Hours",
      acharyas: "1 Senior Acharya",
      bestFor: "Registered-plus-Vedic home or temple weddings (up to 50 guests)",
      samagriNote: "Samagri checklist shared · Core puja items brought",
      description:
        "Focused Vedic Vivah with Ganesh Pujan, Kanyadaan, Vivah Homa, Saptapadi & Mangalsutra.",
      highlights: [
        "1 Gurukul-initiated Acharya",
        "Complete Saptapadi & Vivah Homa",
        "Bilingual Hindi/Marathi & English narration",
        "Free Muhurat timing check",
        "Zero hidden dakshina demands",
      ],
    },
    {
      id: "wedding-and-muhurat",
      name: "Wedding & Muhurat",
      badge: "Most Popular",
      priceAmount: 31000,
      priceFormatted: "₹31,000",
      originalFormatted: "₹36,000",
      duration: "3.5 – 4 Hours + Pre-Event",
      acharyas: "1–2 Acharyas",
      bestFor: "Traditional banquet hall & hotel weddings (100–350 guests)",
      samagriNote: "Turnkey pure samagri kit + Engagement included",
      description:
        "Engagement (Sagai/Sakharpuda) + Main Wedding Ceremony with 2 Shastric Muhurats & turnkey samagri.",
      highlights: [
        "Covers Engagement + Main Wedding Day",
        "2 Panchang-verified Shubh Muhurats",
        "40+ pure A2 ghee & organic havan herbs",
        "Printed Vivah Patrika & Saptapadi guide",
        "Planner & photographer cue coordination",
      ],
      popular: true,
    },
    {
      id: "complete-wedding-rituals",
      name: "Complete Wedding Suite",
      badge: "End-to-End Journey",
      priceAmount: 51000,
      priceFormatted: "₹51,000",
      originalFormatted: "₹58,000",
      duration: "Multi-Day (3–4 Events)",
      acharyas: "2–3 Senior Acharyas",
      bestFor: "Grand destination, resort & 3-day family weddings",
      samagriNote: "All VVIP samagri + Kundali + 4 ceremonies covered",
      description:
        "Full sacred journey: Kundali Milan, Engagement, Haldi/Graha Shanti, Vivah Sanskar & Griha Pravesh.",
      highlights: [
        "Kundali Milan + Sagai + Haldi + Vivah",
        "Post-wedding Griha Pravesh included",
        "2–3 Senior Vedacharyas on mandap",
        "All copper Kalash & VVIP samagri included",
        "Dedicated pre-wedding family briefing",
      ],
    },
  ],
  "engagement-ceremony": [
    {
      id: "eng-essential",
      name: "Essential Vagdan",
      badge: "Home & Intimate",
      priceAmount: 11000,
      priceFormatted: "₹11,000",
      originalFormatted: "₹13,000",
      duration: "1.5 Hours",
      acharyas: "1 Acharya",
      bestFor: "Home Roka, Sakharpuda & intimate family ring exchange",
      samagriNote: "Checklist provided · Family arranges dry items",
      description:
        "Ganesh Pujan, Gotra Sankalpa, Tilak, ring sanctification & elders' Ashirwad.",
      highlights: [
        "1 Gurukul-initiated Acharya",
        "Gotra & lineage Vagdan Sankalpa",
        "Ring sanctification with Vedic chants",
        "Free Engagement Muhurat check",
        "Clear regional vidhi guidance",
      ],
    },
    {
      id: "eng-complete",
      name: "Complete Sagai",
      badge: "Most Popular",
      priceAmount: 15000,
      priceFormatted: "₹15,000",
      originalFormatted: "₹17,500",
      duration: "2 – 2.5 Hours",
      acharyas: "1–2 Acharyas",
      bestFor: "Banquet hall Sakharpuda, Gol Dhana & Sagai (80–200 guests)",
      samagriNote: "Pure dry samagri & copper Kalash included",
      description:
        "Full regional engagement ceremony with turnkey samagri, Lagna Patrika & bilingual narration.",
      highlights: [
        "All dry puja samagri & Kalash included",
        "Sakharpuda / Gol Dhana / Tilak customs",
        "Bilingual Marathi/Hindi & English narration",
        "Auspicious Lagna Patrika reading",
        "Photo-friendly ceremony pacing",
      ],
      popular: true,
    },
    {
      id: "eng-grand",
      name: "Grand Betrothal",
      badge: "Hotel & Lawn",
      priceAmount: 21000,
      priceFormatted: "₹21,000",
      originalFormatted: "₹24,500",
      duration: "2.5 – 3 Hours",
      acharyas: "2–3 Senior Acharyas",
      bestFor: "5-star hotel engagements & combined Sagai + Vivah Muhurat",
      samagriNote: "VVIP samagri + Vivah Muhurat & Kundali check",
      description:
        "Dual-Acharya Vedic chanting, Sankalpa Homa, Lagna Patrika scroll & Kundali verification.",
      highlights: [
        "2–3 Senior Gurukul Acharyas",
        "Sankalpa Homa + Lagna Patrika scroll",
        "Vivah Muhurat & Kundali check included",
        "Complete VVIP samagri & brass vessels",
        "Extended family Samman & Ashirwad",
      ],
    },
  ],
  "pre-wedding-poojas": [
    {
      id: "pre-essential",
      name: "Single Ritual",
      badge: "Haldi / Ganesh",
      priceAmount: 11000,
      priceFormatted: "₹11,000",
      originalFormatted: "₹13,000",
      duration: "1.5 – 2 Hours",
      acharyas: "1 Acharya",
      bestFor: "Focused home Ganesh Pujan, Mandap Muhurat, or Vedic Haldi",
      samagriNote: "Checklist provided · Organic turmeric & Kankan",
      description:
        "Dedicated Ganesh Sthapana, Mandap Muhurat, or Haridraa Lagna (Haldi) sanctification.",
      highlights: [
        "1 Initiated Gurukul Acharya",
        "Ganesh & Kalash Sthapana",
        "Vedic Haldi & Kankan Bandhan",
        "Free pre-wedding Muhurat check",
        "Bilingual mantra explanation",
      ],
    },
    {
      id: "pre-complete",
      name: "Graha Shanti Suite",
      badge: "Most Popular",
      priceAmount: 15000,
      priceFormatted: "₹15,000",
      originalFormatted: "₹18,000",
      duration: "3 – 3.5 Hours",
      acharyas: "2 Acharyas",
      bestFor: "Complete Devkarya, Graha Shanti Homa & Haldi in one morning",
      samagriNote: "All pure samagri + 9 Navagraha woods included",
      description:
        "Ganesh, Gauri-Matrika, Kuldevi Sthapana, Navagraha Shanti Homa & Haldi with A2 cow ghee.",
      highlights: [
        "2 Gurukul Acharyas for Veda chanting",
        "Navagraha Shanti Homa with A2 cow ghee",
        "All 9 planetary samidha woods included",
        "Low-smoke apartment & hotel havan",
        "Devkarya & Haldi sequenced smoothly",
      ],
      popular: true,
    },
    {
      id: "pre-grand",
      name: "Full Pre-Wedding",
      badge: "1–2 Day Suite",
      priceAmount: 25000,
      priceFormatted: "₹25,000",
      originalFormatted: "₹29,000",
      duration: "4 – 5 Hours (1–2 Days)",
      acharyas: "2–3 Senior Acharyas",
      bestFor: "Resort/destination weddings covering Haldi, Mehendi & Graha Shanti",
      samagriNote: "Turnkey VVIP samagri for all pre-wedding rites",
      description:
        "Mandap Ropan, Devpujan, Kuldevata Sthapana, Graha Shanti, Haldi & Mehendi Pooja.",
      highlights: [
        "2–3 Senior Acharyas across 1–2 days",
        "Devkarya + Graha Shanti + Haldi + Mehendi",
        "Complete VVIP samagri & brass kunds",
        "Nandi Shradh & ancestor blessings",
        "Coordinated with resort & event team",
      ],
    },
  ],
  "muhurat-and-kundali-matching": [
    {
      id: "muh-essential",
      name: "Basic Gun Milan",
      badge: "Quick Check",
      priceAmount: 500,
      priceFormatted: "₹500",
      originalFormatted: "₹750",
      duration: "15–20 Min Call (24h Delivery)",
      acharyas: "1 Vedic Astrologer",
      bestFor: "Initial horoscope compatibility & Manglik/Nadi verification",
      samagriNote: "WhatsApp compatibility note + 15-min call",
      description:
        "Manual 36-point Ashtakoot Gun Milan and Mangal/Nadi Dosha check for one couple.",
      highlights: [
        "36-Point Ashtakoot Gun Milan",
        "Manglik (Kuja) & Nadi Dosha check",
        "Bhakoot & Graha Maitri review",
        "WhatsApp summary compatibility note",
        "15-minute phone/WhatsApp call",
      ],
    },
    {
      id: "muh-complete",
      name: "Kundali + Muhurat",
      badge: "Most Popular",
      priceAmount: 1100,
      priceFormatted: "₹1,100",
      originalFormatted: "₹1,500",
      duration: "30–40 Min Call (24–48h PDF)",
      acharyas: "Senior Jyotish Acharya",
      bestFor: "Couples finalizing marriage & locking 3–5 wedding dates",
      samagriNote: "Written PDF Dossier + 3–5 Vivah Muhurats",
      description:
        "Full Kundali & Navamsa (D-9) analysis, Dosha Parihar remedies & 3–5 Shubh Vivah Muhurats.",
      highlights: [
        "Ashtakoot + Navamsa (D-9) & Dasha check",
        "3–5 Panchang-verified Vivah Muhurats",
        "Engagement (Sagai/Sakharpuda) Muhurat",
        "Dosha Parihar & Shanti guidance",
        "Detailed PDF report + 30-min family call",
      ],
      popular: true,
    },
    {
      id: "muh-grand",
      name: "Complete Lagna Patrika",
      badge: "Multi-Profile & NRI",
      priceAmount: 2100,
      priceFormatted: "₹2,100",
      originalFormatted: "₹2,800",
      duration: "60 Min Video Session",
      acharyas: "Chief Jyotishi Panel",
      bestFor: "Comparing up to 3 profiles or full multi-event NRI wedding calendar",
      samagriNote: "Lagna Patrika PDF + all 5 ceremony Muhurats",
      description:
        "Up to 3 profile comparisons, full wedding-week Muhurat calendar & formatted Lagna Patrika.",
      highlights: [
        "Compare up to 3 prospective horoscopes",
        "Sagai, Haldi, Mandap, Vivah & Griha Pravesh",
        "Timezone-calibrated NRI birth rectification",
        "Formatted traditional Lagna Patrika PDF",
        "60-min video call + priority WhatsApp desk",
      ],
    },
  ],
  "post-wedding-ceremonies": [
    {
      id: "post-essential",
      name: "Griha Pravesh",
      badge: "Threshold Welcome",
      priceAmount: 11000,
      priceFormatted: "₹11,000",
      originalFormatted: "₹13,000",
      duration: "2 – 2.5 Hours",
      acharyas: "1 Acharya",
      bestFor: "Newlywed home entry, Dwaar Pooja & kitchen milk boiling",
      samagriNote: "Checklist provided · Threshold Kalash setup",
      description:
        "Traditional Dwaar Pooja, Kalash Pravesh, Ganesh Pujan, Dugdha Utplavan & Aarti.",
      highlights: [
        "1 Gurukul-initiated Acharya",
        "Dwaar Pooja & Kalash Pravesh vidhi",
        "Kitchen Dugdha Utplavan (milk boiling)",
        "Free Griha Pravesh Muhurat check",
        "Bilingual Marathi/Hindi & English guidance",
      ],
    },
    {
      id: "post-complete",
      name: "Griha Pravesh + Katha",
      badge: "Most Popular",
      priceAmount: 15000,
      priceFormatted: "₹15,000",
      originalFormatted: "₹18,000",
      duration: "3 – 3.5 Hours",
      acharyas: "1–2 Acharyas",
      bestFor: "Post-wedding thanksgiving with 5-chapter Satyanarayan Katha",
      samagriNote: "Complete pure dry samagri + low-smoke havan",
      description:
        "Threshold welcome followed by full Shri Satyanarayan Mahapuja, 5-chapter Katha & Havan.",
      highlights: [
        "Full 5-chapter Satyanarayan Katha",
        "Low-smoke apartment-safe Havan",
        "Pure A2 ghee & copper Kalash included",
        "Clear Hindi/Marathi & English storytelling",
        "Sapad Bhaksha / Prasad sankalpa",
      ],
      popular: true,
    },
    {
      id: "post-grand",
      name: "Homecoming & Vastu",
      badge: "Complete Blessing",
      priceAmount: 21000,
      priceFormatted: "₹21,000",
      originalFormatted: "₹24,500",
      duration: "4 – 4.5 Hours",
      acharyas: "2–3 Acharyas",
      bestFor: "New marital homes combining Griha Pravesh, Vastu Shanti & Katha",
      samagriNote: "All Vastu, Navgraha & Satyanarayan samagri",
      description:
        "Complete Griha Pravesh, 64-Pada Vastu Shanti, Navgraha Homa & Shri Satyanarayan Katha.",
      highlights: [
        "2–3 Senior Gurukul Acharyas",
        "Vastu Shanti + 9-Samidha Navgraha Homa",
        "Full Shri Satyanarayan Mahapuja included",
        "Complete VVIP samagri & brass kunds",
        "Home altar (Deoghar) Vastu orientation",
      ],
    },
  ],
};

const RELATED_SERVICES_CATALOG = [
  {
    slug: "wedding-ceremony",
    title: "Vedic Wedding Ceremony",
    desc: "Vivah Homa, Kanyadaan, Hastamelap & Saptapadi.",
    image: "/images/services/service-vivah.avif",
  },
  {
    slug: "pre-wedding-poojas",
    title: "Sacred Pre-Wedding Poojas",
    desc: "Ganesh Pujan, Haldi, Mandap Ropan & Graha Shanti.",
    image: "/images/services/service-pre-wedding.avif",
  },
  {
    slug: "engagement-ceremony",
    title: "Vedic Engagement (Vagdan)",
    desc: "Ganesh Pujan, Sankalpa & Lagna Patrika.",
    image: "/images/services/service-engagement.avif",
  },
  {
    slug: "muhurat-and-kundali-matching",
    title: "Muhurat & Kundali Matching",
    desc: "Janma Kundali Gun Milan & Shubh Lagna timings.",
    image: "/images/services/service-muhurat.avif",
  },
  {
    slug: "post-wedding-ceremonies",
    title: "Post-Wedding Ceremonies",
    desc: "Griha Pravesh, Satyanarayan Katha & Blessings.",
    image: "/images/services/service-post-wedding.avif",
  },
];

interface ServiceIntentConfig {
  snapshotLabel3: string;
  snapshotValue3: string;
  prepEyebrow: string;
  prepTitle: string;
  prepAccent: string;
  leftTabLabel: string;
  rightTabLabel: string;
  leftTabHeading: string;
  rightTabHeading: string;
  rightBoxHeading: string;
  familyList: string[];
  cityRouteBuilder: (citySlug: string) => string;
}

const SERVICE_INTENT_BY_SLUG: Record<string, ServiceIntentConfig> = {
  "wedding-ceremony": {
    snapshotLabel3: "Samagri",
    snapshotValue3: "Pure A2 Cow Ghee",
    prepEyebrow: "Zero-Stress Mandap Preparation",
    prepTitle: "Vivah Samagri &",
    prepAccent: "Mandap Inclusions",
    leftTabLabel: "Acharya Brings",
    rightTabLabel: "Family Arranges",
    leftTabHeading: "100% Arranged by Acharya Team",
    rightTabHeading: "Ceremonial & Fresh Items by Family",
    rightBoxHeading: "Included in Every Vivah Booking",
    familyList: [
      "Fresh Jaimala garlands & loose petals for Mangalashtak",
      "Mangalsutra, Sindoor & Antarpat ceremonial cloth",
      "Kanyadaan silver/brass thali & bridal attire items",
      "5 varieties of seasonal fruits, betel leaves & coconuts",
      "Sweets / Kansar & seating mats (Asan) for elders",
    ],
    cityRouteBuilder: (c) => `/destinations/${c}`,
  },
  "engagement-ceremony": {
    snapshotLabel3: "Samagri",
    snapshotValue3: "Kalash & Tilak Kit",
    prepEyebrow: "Zero-Stress Engagement Prep",
    prepTitle: "Sagai Samagri &",
    prepAccent: "Ceremony Inclusions",
    leftTabLabel: "Acharya Brings",
    rightTabLabel: "Family Arranges",
    leftTabHeading: "100% Arranged by Acharya Team",
    rightTabHeading: "Rings, Gifts & Fresh Items by Family",
    rightBoxHeading: "Included in Every Engagement Booking",
    familyList: [
      "Engagement rings for mantra sanctification & exchange",
      "Sakharpuda sugar pouch / Gol Dhana / ceremonial saree & gifts",
      "Fresh marigold & rose garlands + mango-leaf toran",
      "2 husked coconuts, betel leaves & 5 seasonal fruits",
      "Mithai / pedha for Prasad & clean seating mats",
    ],
    cityRouteBuilder: (c) => `/destinations/${c}/poojas/engagement-ceremony`,
  },
  "pre-wedding-poojas": {
    snapshotLabel3: "Samagri",
    snapshotValue3: "9-Wood & Haldi Kit",
    prepEyebrow: "Zero-Stress Pre-Wedding Prep",
    prepTitle: "Haldi & Havan",
    prepAccent: "Samagri Inclusions",
    leftTabLabel: "Acharya Brings",
    rightTabLabel: "Family Arranges",
    leftTabHeading: "100% Arranged by Acharya Team",
    rightTabHeading: "Fresh Turmeric & Items by Family",
    rightBoxHeading: "Included in Every Pre-Wedding Booking",
    familyList: [
      "Fresh organic Haldi paste / turmeric roots & rose water",
      "Fresh mango-leaf toran & marigold garlands for Mandap",
      "2 coconuts, betel leaves, Tulsi & 5 seasonal fruits",
      "Kankan / ceremonial attire items & sweets for Prasad",
      "2 clean cotton asanas & wooden chowki (pat)",
    ],
    cityRouteBuilder: (c) => `/destinations/${c}/poojas/pre-wedding-poojas`,
  },
  "muhurat-and-kundali-matching": {
    snapshotLabel3: "Method",
    snapshotValue3: "Manual Drig Ganita",
    prepEyebrow: "Simple 2-Minute Intake",
    prepTitle: "Consultation Deliverables &",
    prepAccent: "Birth Details Needed",
    leftTabLabel: "Jyotishi Delivers",
    rightTabLabel: "You Share",
    leftTabHeading: "Manual Panchang & Chart Deliverables",
    rightTabHeading: "Birth Details Shared on WhatsApp",
    rightBoxHeading: "Included in Every Jyotish Consultation",
    familyList: [
      "Bride & Groom full names (and Gotra if known)",
      "Exact Date of Birth (DD/MM/YYYY)",
      "Exact Time of Birth (with AM/PM)",
      "Birth City / Town & State (or Country for NRIs)",
      "Preferred wedding season / tentative venue dates",
    ],
    cityRouteBuilder: (c) => `/destinations/${c}/poojas/muhurat-and-kundali-matching`,
  },
  "post-wedding-ceremonies": {
    snapshotLabel3: "Samagri",
    snapshotValue3: "Low-Smoke Havan",
    prepEyebrow: "Zero-Stress Home Prep",
    prepTitle: "Griha Pravesh &",
    prepAccent: "Katha Samagri",
    leftTabLabel: "Acharya Brings",
    rightTabLabel: "Family Arranges",
    leftTabHeading: "100% Arranged by Acharya Team",
    rightTabHeading: "Fresh Kitchen & Prasad Items by Family",
    rightBoxHeading: "Included in Every Post-Wedding Booking",
    familyList: [
      "1.5 liters fresh milk & new vessel for Dugdha Utplavan",
      "4 banana stems / leaves, mango-leaf toran & fresh Tulsi",
      "Panchamrit dairy (milk, curd, honey) & 5 fruits",
      "Sapad Bhaksha (sheera) or Panjiri Prasad & 2 coconuts",
      "Wooden Chaurang (pat), clean cloth & brass niranjan",
    ],
    cityRouteBuilder: (c) => `/destinations/${c}/poojas/griha-pravesh-pooja`,
  },
};

const TOP_CITIES_FOR_LINKS = [
  { slug: "pune", name: "Pune" },
  { slug: "mumbai", name: "Mumbai" },
  { slug: "bengaluru", name: "Bengaluru" },
  { slug: "delhi", name: "Delhi NCR" },
  { slug: "nashik", name: "Nashik" },
  { slug: "wakad", name: "Wakad, Pune" },
  { slug: "baner", name: "Baner, Pune" },
  { slug: "goa", name: "Goa" },
];

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const primaryAcharya =
    service.acharyaSlugs && service.acharyaSlugs.length > 0
      ? getAcharyaBySlug(service.acharyaSlugs[0])
      : getAcharyaBySlug("acharya-sharma");

  const sharedFaqs = service.faqIds ? getFaqsByIds(service.faqIds) : [];
  const extendedFaqs = (service.extendedFaqs || []).map((f) => ({
    ...f,
    category: service.shortTitle || service.title,
  }));
  const faqs = extendedFaqs.length > 0 ? [...extendedFaqs, ...sharedFaqs] : sharedFaqs;

  const serviceJsonLd = buildServiceJsonLd(service);
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Weddings", url: "/weddings" },
    { name: service.title, url: `/weddings/${service.slug}` },
  ]);
  const faqJsonLd = faqs.length > 0 ? buildFaqPageJsonLd(faqs) : null;

  const jsonLdData = faqJsonLd
    ? [serviceJsonLd, breadcrumbJsonLd, faqJsonLd]
    : [serviceJsonLd, breadcrumbJsonLd];

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Weddings", href: "/weddings" },
    { label: service.shortTitle || service.title },
  ];

  const whatsAppLink = buildWhatsAppLink({
    pageContext: service.shortTitle || service.title,
    customText: `Namaste Acharya Ji! I would like to enquire about ${service.title}. Could you please guide our family on auspicious muhurat timings and ceremony dakshina?`,
  });

  const otherServices = RELATED_SERVICES_CATALOG.filter(
    (s) => s.slug !== service.slug
  ).slice(0, 4);

  const titleMatch = service.title.match(/^(.*?)(?:\s*\((.*?)\))?$/);
  const mainTitle = titleMatch ? titleMatch[1].trim() : service.title;
  const subTitleInParens =
    titleMatch && titleMatch[2] ? titleMatch[2].trim() : null;

  const packageTiers =
    VERIFIED_TIERS_BY_SLUG[service.slug] ||
    VERIFIED_TIERS_BY_SLUG["wedding-ceremony"];

  const intentConfig =
    SERVICE_INTENT_BY_SLUG[service.slug] ||
    SERVICE_INTENT_BY_SLUG["wedding-ceremony"];

  const lowestPrice = packageTiers[0].priceAmount;

  const samagriIncluded = service.samagriIncluded || [
    "Certified Desi Gir Cow A2 ghee",
    "Pure organic herbal havan samagri",
    "Copper Kalash & puja utensils",
    "Sacred red Mauli and Janeu",
    "Akshat, Roli, Kumkum, and Chandan",
  ];

  const whatsIncluded = service.whatsIncluded || [
    "Senior Gurukul-initiated Acharya",
    "Pre-ceremony muhurat consultation",
    "Ceremony dossier shared 7 days prior",
    "Gotra-specific Sankalpa personalization",
    "Bilingual Hindi & English narration",
  ];

  const leftBottomContent = (
    <>
      {/* INTENT-ALIGNED CEREMONY PURPOSE, TIMING & PRICING FACTORS */}
      {(service.whoItIsFor || service.whenPerformed || service.whyPerformed) && (
        <section className="rounded-3xl border border-[#DFD2BC] bg-[#FFFDF8]/92 backdrop-blur-sm p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-gold-dark block mb-1">
              Shastric Context &amp; Planning Guide
            </span>
            <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
              When, Why &amp;{" "}
              <span className="italic text-vermilion font-normal">
                Who It Is For
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {service.whoItIsFor && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-gold/25 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-dark">
                  <Users size={14} />
                  <span>Who It Is For</span>
                </div>
                <p className="text-xs sm:text-sm text-charcoal/85 leading-relaxed">
                  {service.whoItIsFor}
                </p>
              </div>
            )}
            {service.whenPerformed && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-gold/25 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-dark">
                  <Calendar size={14} />
                  <span>Ideal Timing</span>
                </div>
                <p className="text-xs sm:text-sm text-charcoal/85 leading-relaxed">
                  {service.whenPerformed}
                </p>
              </div>
            )}
            {service.whyPerformed && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-gold/25 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-dark">
                  <ScrollText size={14} />
                  <span>Spiritual Significance</span>
                </div>
                <p className="text-xs sm:text-sm text-charcoal/85 leading-relaxed">
                  {service.whyPerformed}
                </p>
              </div>
            )}
          </div>

          {service.priceFactors && service.priceFactors.length > 0 && (
            <div className="pt-4 border-t border-gold/20">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-charcoal mb-2.5">
                <Compass size={14} className="text-gold-dark" />
                <span>What Determines Your Final Package</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {service.priceFactors.map((factor) => (
                  <span
                    key={factor}
                    className="text-xs px-3 py-1 rounded-full bg-[#FAF6EE] border border-gold/30 text-charcoal/85"
                  >
                    {factor}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* DEEP CORE EDITORIAL GUIDE (2,500+ Words) */}
      {service.longFormSections && service.longFormSections.length > 0 && (
        <section className="rounded-3xl border border-[#DFD2BC] bg-white p-6 sm:p-8 lg:p-10 shadow-sm space-y-8">
          {service.longFormSections.map((section, idx) => (
            <article
              key={idx}
              className={idx > 0 ? "pt-7 border-t border-[#E8DFD3] space-y-3" : "space-y-3"}
            >
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#9A5B13] block">
                {section.eyebrow}
              </span>
              <h2 className="font-heading font-normal text-xl sm:text-2xl text-[#7A1E1A] tracking-tight leading-snug">
                {section.heading}
              </h2>
              <div className="space-y-3.5 text-sm sm:text-[15px] text-[#2B2723] leading-relaxed font-body">
                {section.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
            </article>
          ))}

          {service.alsoKnownAs && (
            <div className="pt-6 border-t border-[#E8DFD3]">
              <span className="text-[10px] font-bold uppercase tracking-widest text-charcoal/60 block mb-1.5">
                Also Searched Across India As
              </span>
              <p className="text-xs sm:text-sm text-charcoal/75 leading-relaxed italic font-body">
                {service.alsoKnownAs}
              </p>
            </div>
          )}
        </section>
      )}

      {/* BOOK IN YOUR CITY QUICK LINKS */}
      <section className="rounded-3xl border border-[#DFD2BC] bg-[#FFFDF8]/92 backdrop-blur-sm p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-gold-dark" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-gold-dark">
            Local Acharya &amp; Jyotishi Coverage
          </span>
        </div>
        <h2 className="font-heading font-normal text-2xl text-charcoal">
          Explore {service.shortTitle || service.title} in{" "}
          <span className="italic text-vermilion font-normal">Your City</span>
        </h2>
        <p className="text-xs sm:text-sm text-ink-muted">
          View city-specific venue notes, local Panchang Muhurat guidance, and packages in your neighborhood:
        </p>
        <div className="flex flex-wrap gap-2.5 pt-1">
          {TOP_CITIES_FOR_LINKS.map((city) => (
            <Link
              key={city.slug}
              href={intentConfig.cityRouteBuilder(city.slug)}
              className="px-3.5 py-2 rounded-full bg-[#FAF6EE] border border-gold/35 hover:border-vermilion text-xs font-medium text-charcoal hover:text-vermilion transition-colors"
            >
              {service.shortTitle || service.title} in {city.name} &rarr;
            </Link>
          ))}
          <Link
            href="/destinations"
            className="px-3.5 py-2 rounded-full bg-vermilion/10 border border-vermilion/30 text-xs font-semibold text-vermilion hover:bg-vermilion hover:text-white transition-colors"
          >
            View All 42 Locations &rarr;
          </Link>
        </div>
      </section>

      {/* CEREMONY-SPECIFIC FAMILY REVIEWS */}
      <CeremonyReviewsSection
        slug={service.slug}
        ceremonyTitle={service.shortTitle || service.title}
      />

      {/* OFFICIATING ACHARYA SPOTLIGHT */}
      <section className="rounded-3xl border border-[#DFD2BC] bg-[#FFFDF8]/92 backdrop-blur-sm p-6 sm:p-8 shadow-sm">
        <span className="text-[11px] uppercase tracking-widest text-gold-dark font-bold block mb-1">
          Initiated Vedacharya
        </span>
        <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal mb-5">
          Lead Officiating Acharya
        </h2>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-5 border-b border-gold/20">
          <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-sand/30 shrink-0 border-2 border-gold/50">
            <Image
              src="/images/acharyas/frontphoto.webp"
              alt="Acharya Aditya Narayan Dwivedi — Senior Head Vedic Acharya"
              fill
              className="object-cover object-top"
              sizes="80px"
            />
          </div>
          <div>
            <h3 className="font-heading font-medium text-xl text-charcoal">
              Acharya Aditya Narayan Dwivedi
            </h3>
            <p className="text-xs text-gold-dark font-semibold">
              Senior Head Vedic Acharya · Leads Dedicated Acharya Team
            </p>
            <p className="text-xs text-ink-muted mt-1">
              12+ Years Experience · 500+ Sacred Ceremonies · Trusted Pan-India Lineage
            </p>
          </div>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-ink-muted font-medium">
              Languages:
            </span>
            {(
              primaryAcharya?.languages || [
                "Sanskrit",
                "Hindi",
                "English",
                "Marathi",
              ]
            ).map((lang) => (
              <span
                key={lang}
                className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#FAF6EE] border border-gold/30 text-charcoal font-medium"
              >
                {lang}
              </span>
            ))}
          </div>

          <Link
            href={
              primaryAcharya
                ? `/acharyas/${primaryAcharya.slug}`
                : "/acharyas"
            }
            className="text-xs font-semibold text-vermilion hover:text-vermilion-dk inline-flex items-center gap-1.5"
          >
            <span>View Acharya Credentials</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </section>

      {/* FAQs + WHATSAPP STRIP */}
      {faqs.length > 0 && (
        <section className="rounded-3xl border border-[#DFD2BC] bg-[#FFFDF8]/92 backdrop-blur-sm p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <LotusIcon size={17} className="text-gold-dark" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-gold-dark">
                Ceremony Queries
              </span>
            </div>
            <h2 className="font-heading font-normal text-2xl sm:text-3xl text-charcoal mb-5">
              Frequently Asked Questions
            </h2>
            <FaqList faqs={faqs} />
          </div>

          <div className="rounded-2xl bg-[#FAF6EE] border border-[#DFD2BC] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-heading text-lg text-charcoal">
                Need Custom Muhurat or Samagri Guidance?
              </h3>
              <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                Speak directly with our Acharya desk for regional customization at no extra charge.
              </p>
            </div>
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-5 rounded-full bg-vermilion hover:bg-vermilion-dk text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 shrink-0 self-start sm:self-auto"
            >
              <WhatsAppIcon size={15} />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </section>
      )}

      {/* RELATED WEDDING CEREMONIES */}
      <section className="rounded-3xl border border-[#DFD2BC] bg-[#FFFDF8]/92 backdrop-blur-sm p-6 sm:p-8 shadow-sm space-y-5">
        <h2 className="font-heading font-normal text-2xl text-charcoal">
          Other Phases in Your{" "}
          <span className="italic text-vermilion font-normal">
            Wedding Journey
          </span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {otherServices.map((svc) => (
            <Link
              key={svc.slug}
              href={`/weddings/${svc.slug}`}
              className="group flex items-center gap-3.5 p-3 rounded-2xl bg-[#FAF6EE] border border-gold/30 hover:border-vermilion transition-all"
            >
              <div className="relative w-16 h-14 rounded-xl overflow-hidden shrink-0 border border-gold/30">
                <Image
                  src={svc.image}
                  alt={svc.title}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-sm font-medium text-charcoal group-hover:text-vermilion truncate">
                  {svc.title}
                </h3>
                <p className="text-xs text-ink-muted truncate">{svc.desc}</p>
              </div>
              <ArrowRight
                size={14}
                className="text-gold-dark group-hover:text-vermilion shrink-0"
              />
            </Link>
          ))}
        </div>
      </section>
    </>
  );

  return (
    <>
      <JsonLd data={jsonLdData} />

      {/* Breadcrumb Bar (Translucent so SiteBackdrop stays visible) */}
      <div className="bg-[#FAF6EE]/80 backdrop-blur-xs py-3 border-b border-[#E2D5BE]/70">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      {/* Outer bg-transparent so SiteBackdrop Sacred Image Shines Through */}
      <div className="bg-transparent pb-24 lg:pb-20 relative">
        {/* 1. COMPACT AT-A-GLANCE HERO */}
        <section className="pt-8 pb-8 sm:pb-10">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-[#FFFDF8]/92 backdrop-blur-sm border border-[#DFD2BC] p-6 sm:p-8 lg:p-10 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF6EE] border border-gold/40 text-gold-dark text-xs sm:text-sm font-devanagari">
                    <Sparkles size={14} className="text-gold-dark shrink-0" />
                    <span>
                      ॥ श्री गणेशाय नमः ॥ मंगलम् भगवान विष्णुः मंगलम् गरुड़ध्वजः ॥
                    </span>
                  </div>

                  <h1 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[46px] text-charcoal leading-[1.14]">
                    {mainTitle}{" "}
                    {subTitleInParens && (
                      <span className="text-vermilion italic font-normal block sm:inline">
                        ({subTitleInParens})
                      </span>
                    )}
                  </h1>

                  <p className="text-ink-muted text-base sm:text-lg leading-relaxed font-body">
                    {service.summary}
                  </p>

                  {service.directAnswer && (
                    <p className="text-charcoal text-sm leading-relaxed font-body pl-4 border-l-2 border-gold">
                      {service.directAnswer}
                    </p>
                  )}

                  {/* Single Clean Ceremony Snapshot Strip */}
                  <div className="pt-3 border-t border-gold/25 grid grid-cols-2 sm:grid-cols-5 gap-4">
                    <div>
                      <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                        <Clock size={12} /> Duration
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-charcoal mt-0.5">
                        {service.duration || "2–3 Hours"}
                      </p>
                    </div>
                    <div>
                      <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                        <Users size={12} /> Acharyas
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-charcoal mt-0.5">
                        {service.acharyaCount || "1–2 Scholars"}
                      </p>
                    </div>
                    <div>
                      <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                        <Flame size={12} /> {intentConfig.snapshotLabel3}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-charcoal mt-0.5">
                        {intentConfig.snapshotValue3}
                      </p>
                    </div>
                    <div>
                      <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                        <BookOpen size={12} /> Narration
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-charcoal mt-0.5">
                        Hindi &amp; English
                      </p>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                        <Coins size={12} /> Starting
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-vermilion mt-0.5">
                        From ₹{lowestPrice.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Ceremony Hero Image */}
                <div className="lg:col-span-4">
                  <div className="relative aspect-[4/4.2] rounded-t-[130px] rounded-b-2xl overflow-hidden border-2 border-gold/55 shadow-md bg-sand/30">
                    <Image
                      src={
                        service.heroImage?.src ||
                        "/images/services/service-vivah.avif"
                      }
                      alt={service.heroImage?.alt || service.title}
                      fill
                      priority
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 100vw, 400px"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. INTERACTIVE 2-COLUMN CONVERSION EXPERIENCE */}
        <WeddingServiceInteractive
          serviceTitle={service.title}
          shortTitle={service.shortTitle || service.title}
          packages={packageTiers}
          ritualSequence={service.ritualSequence || []}
          samagriIncluded={samagriIncluded}
          whatsIncluded={whatsIncluded}
          whatsappNumber={siteConfig.whatsappNumber}
          leftBottomContent={leftBottomContent}
          prepSectionEyebrow={intentConfig.prepEyebrow}
          prepSectionTitle={intentConfig.prepTitle}
          prepSectionAccent={intentConfig.prepAccent}
          leftTabLabel={intentConfig.leftTabLabel}
          rightTabLabel={intentConfig.rightTabLabel}
          leftTabHeading={intentConfig.leftTabHeading}
          rightTabHeading={intentConfig.rightTabHeading}
          familySamagriList={intentConfig.familyList}
          rightBoxHeading={intentConfig.rightBoxHeading}
        />
      </div>

      {/* Mobile Sticky Floating Bottom Action Bar */}
      <CeremonyMobileBar
        title={service.shortTitle || service.title}
        startingPrice={{ amount: lowestPrice, currency: "INR" }}
        whatsAppLink={whatsAppLink}
      />
    </>
  );
}
