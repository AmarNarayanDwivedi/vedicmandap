"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { m } from "motion/react";
import {
  ShieldCheck,
  CalendarCheck2,
  Award,
  Globe2,
  HeartHandshake,
  BookOpen,
  Sparkles,
  ArrowRight,
  Flame,
  CheckCircle2,
  ScrollText,
  Volume2,
  Quote,
  Clock,
  Coins,
} from "lucide-react";
import { AnimatedStatsCounter } from "@/components/content/AnimatedStatsCounter";
import { Accordion } from "@/components/ui/Accordion";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";

// Sanskrit Slokas Data
const SANSKRIT_SLOKAS = [
  {
    title: "Māngalya Dhāraṇam (Sacred Thread of Auspiciousness)",
    sanskrit: "माङ्गल्यं तन्तुनानेन लोकजीवनहेतुना ।\nकण्ठे बध्नामि सुभगे सञ्जीव शरदः शतम् ॥",
    transliteration:
      "Māṅgalyaṁ tantunānena loka-jīvana-hetunā |\nKaṇṭhe badhnāmi subhage sañjīva śaradaḥ śatam ||",
    meaning:
      "I bind this sacred thread of auspiciousness around your neck for my life's blessed purpose and happiness. O noble one, may you live joyfully and in good health for a hundred autumns.",
    ritual: "Mangalsutra & Kankana Dharanam",
  },
  {
    title: "Hṛdaya Sparśam (Union of Hearts & Minds)",
    sanskrit: "यदेतद्धृदयं तव तदस्तु हृदयं मम ।\nयदिदं हृदयं मम तदस्तु हृदयं तव ॥",
    transliteration:
      "Yad etad dhṛdayaṁ tava tad astu hṛdayaṁ mama |\nYad idaṁ hṛdayaṁ mama tad astu hṛdayaṁ tava ||",
    meaning:
      "May that which is your heart become my heart, and may that which is my heart become your heart. May our spirits resonate in mutual compassion, understanding, and truth.",
    ritual: "Hridaya Sparsha Sanskar",
  },
  {
    title: "Dharma & Kāma Vachanam (The Sacred Triad Pledge)",
    sanskrit: "धर्मे च अर्थे च कामे च नाति चरितव्यम् ।\nनातिचरामि ॥",
    transliteration:
      "Dharme ca arthe ca kāme ca nāti caritavyam |\nNāticarāmi ||",
    meaning:
      "In righteous duty (Dharma), in rightful prosperity (Artha), and in sacred marital love (Kama), neither shall walk ahead without the other. With Agni as witness, we pledge lifelong fidelity.",
    ritual: "Pani-Grahana & Saptapadi Pratijna",
  },
  {
    title: "Saptapadī Sakhyam (The Seventh Step to Eternal Friendship)",
    sanskrit: "सखा सप्तपदा भव । सख्यं ते गमेयम् ।\nसख्यात्ते मा व्योषम् । सख्यान्मे मा व्योष्ठाः ॥",
    transliteration:
      "Sakhā saptapadā bhava | Sakhyaṁ te gameyam |\nSakhyātte mā vyoṣam | Sakhyānme mā vyoṣṭhāḥ ||",
    meaning:
      "Having walked these seven sacred steps together, become my eternal companion. Having entered this divine bond of friendship, may I never drift from you, and may you never drift from me.",
    ritual: "Saptapadi Final Vow",
  },
];

// All Traditions Data
const TRADITIONS = [
  {
    name: "North Indian Vedic Vivah",
    subtitle: "Sanatan Shastric Rites",
    rituals: ["Jaimala & Madhuparka", "Gathbandhan & Kanyadaan", "Agni Pradakshina", "Saptapadi & Sindoor Daan"],
    description: "Conducted with authentic Shukla Yajurvedic chants, emphasizing the sacred vows around the holy havan fire.",
  },
  {
    name: "Maharashtrian Lagna",
    subtitle: "Traditional Marathi Vidhi",
    rituals: ["Sakharpuda & Kelvan", "Antarpat & Mangalashtaka", "Kanyadaan & Saptapadi", "Karmasamapti & Sunmukh"],
    description: "Deeply melodious ceremonies honoring authentic Peshwa-era and shastric Marathi customs with complete samagri.",
  },
  {
    name: "South Indian Vivaham",
    subtitle: "Telugu, Tamil & Kannada Rites",
    rituals: ["Jeelakarra Bellam", "Kanyadaanam & Mangalyadharanam", "Oonjal (Swing Ceremony)", "Talambralu (Sacred Rice)"],
    description: "Vedic precision observing regional southern rituals with authentic chanting and metric recitation.",
  },
  {
    name: "Marwari & Rajasthani",
    subtitle: "Regal Vedic Heritage",
    rituals: ["Pithi & Mudda", "Toran Bandhan", "Hathlewa & Granthisthapan", "Chaar Pheras & Ashirwad"],
    description: "Vibrant traditional rites conducted with royal Vedic dignity, accommodating all ancestral clan traditions.",
  },
  {
    name: "Gujarati Vivah Sanskar",
    subtitle: "Sacred Gujarati Customs",
    rituals: ["Mandap Muhurat", "Jaan Agaman & Ponkvu", "Hastamelap & Chero Pakaryo", "Kanya Viday"],
    description: "Warm, celebratory family atmosphere combined with precise scriptural vows and bilingual explanations.",
  },
  {
    name: "Cross-Cultural & NRI Weddings",
    subtitle: "Harmonious Fusion Rites",
    rituals: ["Combined Multi-Tradition Rituals", "Fluent English Narratives", "Concise 90-Min Formats", "Guest Participation"],
    description: "Custom-curated ceremonies that celebrate both families' heritage, making every guest feel connected and included.",
  },
];

// FAQ Data
const ABOUT_FAQS = [
  {
    id: "inter-tradition-weddings",
    title: "How does Acharya Ji conduct weddings for families from different regional traditions?",
    content:
      "Acharya Ji has guided over 500+ weddings, many of which brought together families from distinct cultural backgrounds (e.g., North Indian + South Indian, or Maharashtrian + Gujarati). Prior to the wedding, Acharya Ji consults with both families to create a harmonious ceremony itinerary that honors the sacred core rites of both traditions without feeling rushed or contradictory.",
  },
  {
    id: "language-explanations",
    title: "Are the Sanskrit mantras explained in English or Hindi during the ceremony?",
    content:
      "Absolutely. Acharya Ji believes that marital vows are sacred only when understood by the bride, groom, and their loved ones. Every key ritual—such as Kanyadaan, Hastamelap, and the seven steps of Saptapadi—is articulated with melodious Sanskrit chanting followed immediately by its spiritual, psychological, and practical meaning in fluent English, Hindi, or Marathi.",
  },
  {
    id: "booking-muhurat",
    title: "How early should we book Acharya Ji for our wedding Muhurat?",
    content:
      "Because auspicious wedding Muhurats (Shubh Lagna) are concentrated within specific lunar dates throughout the year, popular wedding dates book out 3 to 6 months in advance. We encourage families to connect early to verify their Kundali Muhurats and reserve Acharya Ji's calendar.",
  },
  {
    id: "destination-travel",
    title: "Does Acharya Ji travel for destination weddings across India and abroad?",
    content:
      "Yes. Acharya Ji regularly presides over weddings in premier destination hubs including Udaipur, Jaipur, Goa, Kerala, Varanasi, Delhi NCR, and international venues. Our coordination team manages all travel logistics and samagri sourcing so the family experiences zero hassle.",
  },
  {
    id: "sacred-samagri",
    title: "What materials and samagri are arranged for the havan?",
    content:
      "We believe that toxic or synthetic fuels have no place in a sacred ceremony. Acharya Ji uses 100% certified organic A2 cow ghee, authentic hand-blended herbal havan samagri, dried sacred samidha woods, unpolished grains, and pure copper/brass havan kunds for a pure, fragrant, and smokeless havan experience.",
  },
  {
    id: "kundali-matching-service",
    title: "Can Acharya Ji assist with Kundali matching and Lagna Muhurat calculation?",
    content:
      "Yes. Acharya Ji is deeply versed in Jyotish Shastra and provides accurate Kundali matching, Guna Milan analysis, and precise Lagna Muhurat selection based on birth charts and planetary transits.",
  },
];

export function AboutInteractiveContent() {
  const [activeSloka, setActiveSloka] = useState(0);
  const whatsappUrl = buildWhatsAppLink({ pageContext: "About Page" });

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full space-y-24 md:space-y-32"
    >
      {/* ─────────────────────────────────────────────────────────────
          1. HERO SHOWCASE: Acharya Profile & 12+ Years Lineage
      ───────────────────────────────────────────────────────────── */}
      <section className="relative">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white/60 hover:bg-white/80 backdrop-blur-md border border-[#E8DFD3] rounded-3xl p-6 sm:p-10 lg:p-12 hover:border-gold/70 hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
        >
          {/* Subtle gold glow corner */}
          <div
            className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-gold/15 via-transparent to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Acharya Photo with Sacred Arch */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-t-full rounded-b-2xl overflow-hidden border-2 border-gold/50 bg-[#FAF6EE] shadow-lg group">
                <div className="absolute inset-2 rounded-t-full rounded-b-xl border border-gold/30 pointer-events-none z-10" />

                <Image
                  src="/images/acharyas/frontphoto.webp"
                  alt="Acharya Aditya Narayan Dwivedi — Senior Head Vedic Acharya"
                  fill
                  priority
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 320px, 400px"
                />

                {/* Shimmer sweep */}
                <div
                  className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-gold/25 to-transparent pointer-events-none z-20"
                  aria-hidden="true"
                />

                <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-white bg-charcoal/80 backdrop-blur-xs px-3 py-1 rounded-full border border-gold/40 flex items-center gap-1.5">
                    <ShieldCheck size={13} className="text-gold" />
                    100% Gurukul Initiated
                  </span>
                  <span className="text-[11px] font-heading text-gold-light bg-charcoal/80 backdrop-blur-xs px-3 py-1 rounded-full border border-gold/40">
                    12+ Years Lineage
                  </span>
                </div>
              </div>

              {/* Tag badges */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-5 text-xs text-charcoal/80 font-medium">
                <span className="px-3 py-1 rounded-full bg-white/70 backdrop-blur-xs border border-gold/30 flex items-center gap-1.5">
                  <Sparkles size={13} className="text-gold" />
                  500+ Sacred Weddings
                </span>
                <span className="px-3 py-1 rounded-full bg-white/70 backdrop-blur-xs border border-gold/30 flex items-center gap-1.5">
                  <Award size={13} className="text-gold" />
                  100% Authentic Shastras
                </span>
              </div>
            </div>

            {/* Right: Detailed Biography & Mission */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-8 h-[1px] bg-gold" />
                <span className="eyebrow text-gold-dark font-medium tracking-widest text-xs uppercase">
                  Sacred Shastric Heritage
                </span>
              </div>

              <h1 className="font-heading font-normal text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight mb-4">
                Acharya Aditya Narayan Dwivedi
              </h1>
              <p className="text-sm sm:text-base text-gold-dark font-medium mb-6">
                Senior Head Vedic Acharya · Trusted by 500+ Families Across India
              </p>

              {/* Sanskrit Accent Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-gold/15 via-white/60 to-gold/15 border border-gold/30 mb-6 backdrop-blur-xs">
                <p className="font-devanagari text-gold-dark text-lg sm:text-xl font-normal mb-1">
                  गुरवे सर्वलोकानां भिषजे भवरोगिणाम् । निधये सर्वविद्यानां दक्षिणामूर्तये नमः ॥
                </p>
                <p className="text-xs text-charcoal/70 italic font-body">
                  Salutations to the revered preceptor, the repository of sacred wisdom and eternal guidance.
                </p>
              </div>

              <div className="space-y-4 text-charcoal/80 text-sm sm:text-base leading-relaxed font-body">
                <p>
                  With <strong>12+ years of dedicated Vedic experience</strong>, Acharya Aditya Narayan Dwivedi has earned the trust of families across India by preserving the sanctity of Sanatana marriage rites. Trained under venerable Shastris in Shukla Yajurveda, Rigveda, and Vivah Shulba Sutras, he leads a dedicated team of initiated Acharyas under his direct guidance.
                </p>
                <p>
                  Together with his team, Acharya Ji has served and solemnized <strong>over 500+ weddings</strong> across India and international destination venues—ensuring every ritual is <strong>100% authentic</strong>, warmly explained in Hindi and English, and free of commercial compromises.
                </p>
              </div>

              {/* Quick stats pills */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 mt-8 pt-6 border-t border-gold/20">
                <div className="p-3.5 rounded-xl bg-white/60 backdrop-blur-xs border border-gold/30 hover:border-gold transition-colors">
                  <p className="font-heading text-xl text-gold font-normal">12+ Years</p>
                  <p className="text-[11px] text-charcoal/70 uppercase tracking-wider font-medium">Sacred Lineage</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white/60 backdrop-blur-xs border border-gold/30 hover:border-gold transition-colors">
                  <p className="font-heading text-xl text-gold font-normal">500+</p>
                  <p className="text-[11px] text-charcoal/70 uppercase tracking-wider font-medium">Weddings Organised</p>
                </div>
                <div className="col-span-2 sm:col-span-1 p-3.5 rounded-xl bg-white/60 backdrop-blur-xs border border-gold/30 hover:border-gold transition-colors">
                  <p className="font-heading text-xl text-gold font-normal">100% Authentic</p>
                  <p className="text-[11px] text-charcoal/70 uppercase tracking-wider font-medium">Vedic Shastras</p>
                </div>
              </div>
            </div>
          </div>
        </m.div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. NUMERIC PROOF SECTION WITH ANIMATED COUNTING
      ───────────────────────────────────────────────────────────── */}
      <section className="relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="eyebrow text-gold-dark font-medium tracking-widest text-xs uppercase">
              Proven Trust &amp; Scale
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[40px] text-charcoal leading-[1.2] mb-3">
            A Legacy of Devotion in Numbers
          </h2>
          <p className="text-charcoal/70 text-sm sm:text-base font-body leading-relaxed">
            Delivering authentic shastric blessings across homes, grand mandaps, and pilgrimage cities pan-India.
          </p>
        </div>

        {/* Real-time Animated Counting Component with Frosted Glass Numbers */}
        <AnimatedStatsCounter />
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2b. PANDIT JI'S STORY: The Sacred Vow of 100% Authentic Rites
      ───────────────────────────────────────────────────────────── */}
      <section className="relative">
        <m.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white/60 hover:bg-white/75 backdrop-blur-md border-2 border-gold/45 rounded-3xl p-6 sm:p-10 lg:p-14 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
        >
          {/* Subtle sacred radiant glow */}
          <div
            className="absolute -top-32 -left-32 w-80 h-80 bg-gold/15 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-32 -right-32 w-80 h-80 bg-gold/15 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          {/* Section Header */}
          <div className="max-w-3xl mx-auto text-center mb-12 relative z-10">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="eyebrow text-gold-dark font-medium tracking-widest text-xs uppercase">
                The Sacred Calling
              </span>
              <span className="w-8 h-[1px] bg-gold" />
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[42px] text-charcoal leading-[1.18] mb-4">
              Pandit Ji&apos;s Story: A Lifelong Vow to 100% Authentic Shastras
            </h2>
            <p className="text-charcoal/75 text-sm sm:text-base font-body leading-relaxed max-w-2xl mx-auto">
              Why our founder chose not to become an impersonal commercial priest, but dedicated his life to restoring absolute spiritual authenticity, dignity, and sacred trust to Sanatana Vivah Sanskars.
            </p>
          </div>

          {/* Story Narrative with Personal Quote */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-14 relative z-10">
            {/* Story Letter / Personal Narrative */}
            <div className="lg:col-span-7 space-y-4 text-charcoal/85 text-sm sm:text-base leading-relaxed font-body">
              <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-gold/15 via-white/70 to-gold/10 border border-gold/40 relative">
                <Quote className="text-gold/30 absolute top-3 right-4 w-12 h-12 pointer-events-none" />
                <p className="font-serif italic text-charcoal text-base sm:text-lg leading-relaxed relative z-10 mb-3">
                  &ldquo;A Vedic marriage is not a decorative stage production; it is an eternal cosmic covenant solemnized before the sacred Agni. When a priest cuts short the mantras or compromises on samagri, he deprives two souls of their rightful shastric blessings.&rdquo;
                </p>
                <p className="text-xs font-semibold text-gold-dark tracking-wide uppercase">
                  — Acharya Aditya Narayan Dwivedi, Founder &amp; Head Preceptor
                </p>
              </div>

              <p>
                Over twelve years ago, while observing the commercialization of modern weddings, Pandit Ji witnessed a troubling trend: sacred three-hour Vivah Sanskars being compressed into rushed twenty-minute performances, critical vows truncated without explanation, synthetic chemical fuels poured into the sacred fire, and embarrassing monetary negotiations erupting right at the mandap threshold.
              </p>
              <p>
                Trained for over a decade in traditional Gurukuls of Kashi and Maharashtra under revered Vedic Shastris, Pandit Ji knew that the Vedic Vivah Sanskar is a scientific, spiritual union of minds, bodies, and ancestral lineages. He took a solemn vow: <strong>To offer families an unwavering guarantee of 100% Authentic Vedic Purity, complete transparent dakshina, and heartfelt bilingual clarity.</strong>
              </p>
              <p>
                Today, having served more than <strong>500+ weddings</strong> pan-India and globally, Pandit Ji and his initiated team of Gurukul Acharyas stand as guardians of authentic Sanatana traditions—where every Sanskrit shloka carries its intended spiritual potency and every family experiences genuine peace of mind.
              </p>
            </div>

            {/* Authenticity Certificate Box / Trust Seal */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-white/90 via-[#FAF6EE]/80 to-white/90 backdrop-blur-md border-2 border-gold/60 shadow-xl relative overflow-hidden text-center">
                <div className="w-16 h-16 rounded-full bg-gold/20 border-2 border-gold/70 flex items-center justify-center text-gold mx-auto mb-4">
                  <ShieldCheck size={36} />
                </div>

                <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-gold-dark block mb-1">
                  Sacred Assurance
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl text-charcoal font-normal mb-2">
                  100% Authentic Guarantee
                </h3>
                <p className="text-xs sm:text-sm text-charcoal/70 mb-6 font-body leading-relaxed">
                  Every ceremony conducted under Pandit Ji&apos;s guidance adheres strictly to classical Shastric injunctions.
                </p>

                <div className="space-y-3 text-left border-t border-gold/25 pt-5">
                  <div className="flex items-center gap-2.5 text-xs text-charcoal/85 font-medium">
                    <CheckCircle2 size={16} className="text-gold shrink-0" />
                    <span><strong>100% Authentic</strong> Vedic Mantras &amp; Swara</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-charcoal/85 font-medium">
                    <CheckCircle2 size={16} className="text-gold shrink-0" />
                    <span><strong>100% Pure</strong> A2 Desi Cow Ghee &amp; Organic Samagri</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-charcoal/85 font-medium">
                    <CheckCircle2 size={16} className="text-gold shrink-0" />
                    <span><strong>100% Transparent</strong> Fixed Dakshina (Zero Surprises)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-charcoal/85 font-medium">
                    <CheckCircle2 size={16} className="text-gold shrink-0" />
                    <span><strong>100% Punctual</strong> Muhurat (Exact Lagna Second)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-charcoal/85 font-medium">
                    <CheckCircle2 size={16} className="text-gold shrink-0" />
                    <span><strong>100% Meaningful</strong> English &amp; Hindi Translation</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gold/20 flex items-center justify-center gap-2 text-[11px] text-gold-dark font-semibold uppercase tracking-wider">
                  <Sparkles size={13} className="text-gold" />
                  <span>Verified Gurukul Lineage Parampara</span>
                </div>
              </div>
            </div>
          </div>

          {/* 6 Key Pillars of Unshakable Trust */}
          <div className="relative z-10 pt-4 border-t border-gold/20">
            <h4 className="font-heading text-center text-xl sm:text-2xl text-charcoal mb-8">
              The 6 Shastric Standards We Never Compromise On
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="p-5 rounded-2xl bg-white/60 hover:bg-white/85 backdrop-blur-xs border border-gold/30 hover:border-gold/75 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center text-gold mb-3">
                  <ScrollText size={20} />
                </div>
                <h5 className="font-heading font-medium text-lg text-charcoal mb-1">
                  100% Authentic Mantras
                </h5>
                <p className="text-xs text-charcoal/75 leading-relaxed font-body">
                  Chanted according to Shukla Yajurveda and Rigveda with metric cadence. No shortcuts, no invented mantras.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/60 hover:bg-white/85 backdrop-blur-xs border border-gold/30 hover:border-gold/75 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center text-gold mb-3">
                  <Flame size={20} />
                </div>
                <h5 className="font-heading font-medium text-lg text-charcoal mb-1">
                  100% Pure Organic Samagri
                </h5>
                <p className="text-xs text-charcoal/75 leading-relaxed font-body">
                  Certified Gir Cow A2 bilona ghee, natural camphor, and hand-selected samidha wood for a clean, smokeless havan.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/60 hover:bg-white/85 backdrop-blur-xs border border-gold/30 hover:border-gold/75 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center text-gold mb-3">
                  <Coins size={20} />
                </div>
                <h5 className="font-heading font-medium text-lg text-charcoal mb-1">
                  100% Transparent Dakshina
                </h5>
                <p className="text-xs text-charcoal/75 leading-relaxed font-body">
                  Zero hidden demands or uncomfortable mandap disputes. All Dakshina and travel terms are settled transparently in writing.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/60 hover:bg-white/85 backdrop-blur-xs border border-gold/30 hover:border-gold/75 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center text-gold mb-3">
                  <Clock size={20} />
                </div>
                <h5 className="font-heading font-medium text-lg text-charcoal mb-1">
                  100% Punctual Muhurat
                </h5>
                <p className="text-xs text-charcoal/75 leading-relaxed font-body">
                  Exact Lagna calculations honoring planetary alignments. We arrive 90 minutes before the muhurat to prepare sacred vedi.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/60 hover:bg-white/85 backdrop-blur-xs border border-gold/30 hover:border-gold/75 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center text-gold mb-3">
                  <BookOpen size={20} />
                </div>
                <h5 className="font-heading font-medium text-lg text-charcoal mb-1">
                  100% Fluent Explanations
                </h5>
                <p className="text-xs text-charcoal/75 leading-relaxed font-body">
                  Sanskrit vows translated live in English and Hindi. The couple and both families understand every sacred promise.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/60 hover:bg-white/85 backdrop-blur-xs border border-gold/30 hover:border-gold/75 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center text-gold mb-3">
                  <HeartHandshake size={20} />
                </div>
                <h5 className="font-heading font-medium text-lg text-charcoal mb-1">
                  100% Family Harmony
                </h5>
                <p className="text-xs text-charcoal/75 leading-relaxed font-body">
                  Deep mastery across North Indian, Maharashtrian, South Indian, Gujarati, Marwari, and blended inter-cultural weddings.
                </p>
              </div>
            </div>
          </div>

          {/* ─────────────────────────────────────────────────────────
              GURUKUL PARAMPARA JOURNEY TIMELINE (12+ Years)
          ───────────────────────────────────────────────────────── */}
          <div className="relative z-10 pt-10 mt-10 border-t border-gold/20">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-[11px] font-semibold text-gold-dark uppercase tracking-widest block mb-1">
                Gurukul Parampara Journey
              </span>
              <h4 className="font-heading text-2xl sm:text-3xl text-charcoal">
                From Sacred Kashi to 500+ Blessed Mandaps
              </h4>
              <p className="text-xs text-charcoal/70 font-body mt-1">
                A lifelong journey of orthodox Vedic discipline, scriptural initiation, and pan-India service.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
              {/* Step 1 */}
              <div className="p-5 rounded-2xl bg-white/70 hover:bg-white/90 backdrop-blur-xs border border-gold/30 hover:border-gold transition-all duration-300 relative group">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono font-bold text-gold px-2.5 py-0.5 rounded-full bg-gold/10 border border-gold/25">
                    Age 8
                  </span>
                  <span className="text-[10px] text-charcoal/50 uppercase tracking-widest font-medium">Initiation</span>
                </div>
                <h5 className="font-heading font-medium text-base text-charcoal mb-1.5 group-hover:text-gold transition-colors">
                  Upanayana &amp; Kashi Gurukul
                </h5>
                <p className="text-xs text-charcoal/70 leading-relaxed font-body">
                  Sacred thread ceremony and initiation into rigorous residential Gurukul study on the holy Ghats of Varanasi under traditional Vedacharyas.
                </p>
              </div>

              {/* Step 2 */}
              <div className="p-5 rounded-2xl bg-white/70 hover:bg-white/90 backdrop-blur-xs border border-gold/30 hover:border-gold transition-all duration-300 relative group">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono font-bold text-gold px-2.5 py-0.5 rounded-full bg-gold/10 border border-gold/25">
                    Age 18
                  </span>
                  <span className="text-[10px] text-charcoal/50 uppercase tracking-widest font-medium">Mastery</span>
                </div>
                <h5 className="font-heading font-medium text-base text-charcoal mb-1.5 group-hover:text-gold transition-colors">
                  Veda Adhyayana &amp; Sutras
                </h5>
                <p className="text-xs text-charcoal/70 leading-relaxed font-body">
                  Exhaustive study of Shukla Yajurveda, Rigvedic suktas, metric swara accents, Vivah Shulba Sutras, and ceremonial geometry of the sacred vedi.
                </p>
              </div>

              {/* Step 3 */}
              <div className="p-5 rounded-2xl bg-white/70 hover:bg-white/90 backdrop-blur-xs border border-gold/30 hover:border-gold transition-all duration-300 relative group">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono font-bold text-gold px-2.5 py-0.5 rounded-full bg-gold/10 border border-gold/25">
                    2014–2019
                  </span>
                  <span className="text-[10px] text-charcoal/50 uppercase tracking-widest font-medium">250+ Vivahs</span>
                </div>
                <h5 className="font-heading font-medium text-base text-charcoal mb-1.5 group-hover:text-gold transition-colors">
                  Regional Vivah Sanskars
                </h5>
                <p className="text-xs text-charcoal/70 leading-relaxed font-body">
                  Consecrating traditional weddings across Pune, Mumbai, Nashik, and North India, establishing a reputation for uncompromising shastric dignity.
                </p>
              </div>

              {/* Step 4 */}
              <div className="p-5 rounded-2xl bg-white/70 hover:bg-white/90 backdrop-blur-xs border border-gold/30 hover:border-gold transition-all duration-300 relative group">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono font-bold text-gold px-2.5 py-0.5 rounded-full bg-gold/10 border border-gold/25">
                    2020–Present
                  </span>
                  <span className="text-[10px] text-charcoal/50 uppercase tracking-widest font-medium">Global</span>
                </div>
                <h5 className="font-heading font-medium text-base text-charcoal mb-1.5 group-hover:text-gold transition-colors">
                  500+ Mandaps &amp; NRI Service
                </h5>
                <p className="text-xs text-charcoal/70 leading-relaxed font-body">
                  Pioneering clear bilingual explanations in English and Hindi for modern Indian and NRI families across 35+ destination wedding locations worldwide.
                </p>
              </div>
            </div>
          </div>

          {/* ─────────────────────────────────────────────────────────
              INTERACTIVE SHUBH LAGNA & MUHURAT CONSULTATION CARD
          ───────────────────────────────────────────────────────── */}
          <div className="relative z-10 mt-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-gold/15 via-[#FFFDF8]/90 to-gold/15 border-2 border-gold/50 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-xl text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/20 text-gold-dark text-[11px] font-semibold uppercase tracking-wider mb-2">
                <CalendarCheck2 size={13} />
                <span>Direct Vedacharya Consultation</span>
              </span>
              <h4 className="font-heading text-2xl sm:text-3xl text-charcoal mb-2">
                Check Pandit Ji&apos;s Availability for Your Shubh Lagna
              </h4>
              <p className="text-xs sm:text-sm text-charcoal/75 font-body leading-relaxed">
                Receive personalized Vivah Muhurat assessment, Kundali matching analysis, and gotra-specific ceremony guidance directly from our senior Acharya.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.dispatchEvent(
                      new CustomEvent("open-enquiry", {
                        detail: { ceremony: "Pandit Ji Muhurat Consultation" },
                      })
                    );
                  }
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-vermilion hover:bg-[#8F2420] text-white text-xs sm:text-sm font-medium tracking-wide transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <CalendarCheck2 size={16} />
                <span>Check Shubh Lagna Dates</span>
              </button>

              <Link
                href={buildWhatsAppLink({
                  pageContext: "About Page - Pandit Ji Consultation",
                  customText:
                    "Namaste Acharya Ji! I would like to check your availability for our upcoming wedding and request an auspicious Muhurat consultation.",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-white hover:bg-[#FAF6EE] text-charcoal border border-gold/40 text-xs sm:text-sm font-medium transition-all shadow-2xs flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>Consult on WhatsApp</span>
              </Link>
            </div>
          </div>
        </m.div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. 12+ YEARS OF EXPERIENCE: Gurukul Parampara & Purity
      ───────────────────────────────────────────────────────────── */}
      <section className="relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="eyebrow text-gold-dark font-medium tracking-widest text-xs uppercase">
              Over a Decade of Mastery
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[40px] text-charcoal leading-[1.2] mb-3">
            12+ Years of Sacred Priesthood &amp; Lineage
          </h2>
          <p className="text-charcoal/70 text-sm sm:text-base font-body leading-relaxed">
            Experience that translates into profound spiritual composure, flawless metric recitation, and serene ceremony execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <m.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group p-8 rounded-3xl bg-white/60 hover:bg-white/85 backdrop-blur-md border border-[#E8DFD3] hover:border-gold hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-6 group-hover:scale-110 group-hover:bg-gold group-hover:text-white transition-all duration-300">
                <Award size={26} />
              </div>
              <h3 className="font-heading font-normal text-2xl text-charcoal mb-3 group-hover:text-gold transition-colors">
                Authentic Gurukul Initiation
              </h3>
              <p className="text-sm text-charcoal/75 leading-relaxed font-body">
                Unlike freelance commercial priests, Acharya Ji spent over 12 rigorous years residing in recognized Vedic Gurukuls, studying under legendary Vedacharyas in Shukla Yajurveda, Rigveda, and Shulba Sutras.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-gold/20 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-dark">
              <CheckCircle2 size={14} className="text-gold" />
              <span>Exact Metric Pronunciation</span>
            </div>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group p-8 rounded-3xl bg-white/60 hover:bg-white/85 backdrop-blur-md border border-[#E8DFD3] hover:border-gold hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-6 group-hover:scale-110 group-hover:bg-gold group-hover:text-white transition-all duration-300">
                <Flame size={26} />
              </div>
              <h3 className="font-heading font-normal text-2xl text-charcoal mb-3 group-hover:text-gold transition-colors">
                100% Pure Organic Samagri
              </h3>
              <p className="text-sm text-charcoal/75 leading-relaxed font-body">
                Over 12+ years, Acharya Ji has maintained strict ethical standards: certified Desi Gir cow ghee, chemical-free herbal havan blends, pure copper havan kunds, and natural camphor for a fragrant, pure, and smokeless havan.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-gold/20 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-dark">
              <CheckCircle2 size={14} className="text-gold" />
              <span>Zero Toxic Substitutes</span>
            </div>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="group p-8 rounded-3xl bg-white/60 hover:bg-white/85 backdrop-blur-md border border-[#E8DFD3] hover:border-gold hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-6 group-hover:scale-110 group-hover:bg-gold group-hover:text-white transition-all duration-300">
                <Globe2 size={26} />
              </div>
              <h3 className="font-heading font-normal text-2xl text-charcoal mb-3 group-hover:text-gold transition-colors">
                Trilingual Explanation
              </h3>
              <p className="text-sm text-charcoal/75 leading-relaxed font-body">
                Fluent in English, Hindi, Sanskrit, and Marathi. Every sacred promise—from Kanyadaan to Saptapadi—is articulated clearly, allowing the modern bride, groom, and their international guests to deeply connect with the vows.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-gold/20 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-dark">
              <CheckCircle2 size={14} className="text-gold" />
              <span>Generations Connected</span>
            </div>
          </m.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. SPECIALIST IN WEDDING ORGANIZING: 500+ WEDDINGS
      ───────────────────────────────────────────────────────────── */}
      <section className="relative">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/60 hover:bg-white/75 backdrop-blur-md border border-gold/40 rounded-3xl p-8 sm:p-12 hover:border-gold hover:shadow-xl transition-all duration-300"
        >
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="text-xs uppercase tracking-widest font-semibold text-gold-dark mb-2 block">
              Turnkey Ceremonial Mastery
            </span>
            <h2 className="font-heading font-normal text-3xl sm:text-4xl text-charcoal leading-tight mb-4">
              Specialist in Wedding Organizing: 500+ Weddings Organised Successfully
            </h2>
            <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed font-body">
              A Vedic wedding involves dozens of delicate variables: auspicious timings, multiple family customs, hundreds of samagri items, and mandap coordination. With over 500+ successfully conducted weddings, Acharya Ji and his preceptors provide complete peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-5 rounded-2xl bg-white/70 hover:bg-white/90 backdrop-blur-xs border border-gold/30 hover:border-gold hover:shadow-md transition-all duration-200">
              <div className="font-heading text-2xl text-gold font-normal mb-2">01. Muhurat</div>
              <h4 className="font-heading font-medium text-base text-charcoal mb-2">Auspicious Lagna Matching</h4>
              <p className="text-xs text-charcoal/70 leading-relaxed font-body">
                Precision astronomical calculation according to planetary transits and family gotras for lifelong harmony.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/70 hover:bg-white/90 backdrop-blur-xs border border-gold/30 hover:border-gold hover:shadow-md transition-all duration-200">
              <div className="font-heading text-2xl text-gold font-normal mb-2">02. Samagri</div>
              <h4 className="font-heading font-medium text-base text-charcoal mb-2">100% Pure Organic Samagri</h4>
              <p className="text-xs text-charcoal/70 leading-relaxed font-body">
                We bring 100% pure organic ghee, medicinal samidha, brass vessels, and sacred gangajal. The family brings nothing.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/70 hover:bg-white/90 backdrop-blur-xs border border-gold/30 hover:border-gold hover:shadow-md transition-all duration-200">
              <div className="font-heading text-2xl text-gold font-normal mb-2">03. Mandap</div>
              <h4 className="font-heading font-medium text-base text-charcoal mb-2">Planner &amp; Sound Sync</h4>
              <p className="text-xs text-charcoal/70 leading-relaxed font-body">
                Seamless coordination with event planners, stage teams, and audio engineers so chanting carries beautifully.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/70 hover:bg-white/90 backdrop-blur-xs border border-gold/30 hover:border-gold hover:shadow-md transition-all duration-200">
              <div className="font-heading text-2xl text-gold font-normal mb-2">04. Execution</div>
              <h4 className="font-heading font-medium text-base text-charcoal mb-2">Serene 90-Min Flow</h4>
              <p className="text-xs text-charcoal/70 leading-relaxed font-body">
                Never hurried, never exhausting. A structured, heartwarming ceremony that keeps both families deeply engaged.
              </p>
            </div>
          </div>
        </m.div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. ALL TRADITIONS: Pan-Indian Wedding Mastery
      ───────────────────────────────────────────────────────────── */}
      <section className="relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="eyebrow text-gold-dark font-medium tracking-widest text-xs uppercase">
              Pan-India Inclusivity
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[40px] text-charcoal leading-[1.2] mb-3">
            Mastery Across All Indian Wedding Traditions
          </h2>
          <p className="text-charcoal/70 text-sm sm:text-base font-body leading-relaxed">
            Honoring distinct ancestral traditions across regions while anchoring every ceremony in timeless Vedic scriptures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRADITIONS.map((trad, idx) => (
            <m.div
              key={trad.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group p-7 rounded-3xl bg-white/60 hover:bg-white/85 backdrop-blur-md border border-[#E8DFD3] hover:border-gold hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full bg-gold/15 text-gold-dark border border-gold/30 inline-block mb-3">
                  {trad.subtitle}
                </span>
                <h3 className="font-heading font-normal text-2xl text-charcoal group-hover:text-gold transition-colors mb-2">
                  {trad.name}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed font-body mb-5">
                  {trad.description}
                </p>

                {/* Key rituals list */}
                <div className="space-y-1.5 pt-4 border-t border-gold/20">
                  {trad.rituals.map((r) => (
                    <div key={r} className="flex items-center gap-2 text-xs text-charcoal/80 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-6 border-t border-gold/20 flex items-center justify-between text-xs font-semibold text-charcoal group-hover:text-gold transition-colors">
                <span>Tradition Specialist</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </m.div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. SANSKRIT RELATED SLOKAS (Devanagari, Transliteration, Meaning)
      ───────────────────────────────────────────────────────────── */}
      <section className="relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="eyebrow text-gold-dark font-medium tracking-widest text-xs uppercase">
              Vedic Chanting &amp; Mantras
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[40px] text-charcoal leading-[1.2] mb-3">
            Sacred Sanskrit Slokas of Vivah Sanskar
          </h2>
          <p className="text-charcoal/70 text-sm sm:text-base font-body leading-relaxed">
            The foundational verses recited by Acharya Ji during the ceremony, sanctifying love, companionship, and spiritual unity.
          </p>
        </div>

        {/* Sloka Cards Grid with Hover Glow */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SANSKRIT_SLOKAS.map((sloka, idx) => (
            <m.div
              key={sloka.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative p-7 sm:p-8 rounded-3xl bg-white/60 hover:bg-white/85 backdrop-blur-md border border-[#E8DFD3] hover:border-gold hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle gold sheen background on hover */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full bg-gold/15 text-gold-dark border border-gold/30">
                    {sloka.ritual}
                  </span>
                  <ScrollText size={18} className="text-gold" />
                </div>

                <h3 className="font-heading font-medium text-xl text-charcoal group-hover:text-gold transition-colors mb-4">
                  {sloka.title}
                </h3>

                {/* Devanagari Sanskrit */}
                <div className="p-4 rounded-2xl bg-white/70 backdrop-blur-xs border border-gold/30 mb-4 group-hover:border-gold/60 transition-colors">
                  <p className="font-devanagari text-gold-dark text-lg sm:text-xl font-normal leading-relaxed whitespace-pre-line">
                    {sloka.sanskrit}
                  </p>
                </div>

                {/* Transliteration */}
                <p className="text-xs text-charcoal/60 italic font-mono mb-3 leading-relaxed whitespace-pre-line">
                  {sloka.transliteration}
                </p>

                {/* Meaning */}
                <div className="pt-3 border-t border-gold/20">
                  <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed font-body">
                    <strong className="text-charcoal font-semibold">Meaning:</strong> {sloka.meaning}
                  </p>
                </div>
              </div>

              <div className="relative z-10 pt-4 mt-4 border-t border-gold/20 flex items-center justify-between text-xs text-charcoal/60">
                <span className="flex items-center gap-1.5">
                  <Volume2 size={13} className="text-gold" />
                  Recited with metric Swara
                </span>
                <span className="font-medium text-gold-dark">100% Authentic Vedic Rite</span>
              </div>
            </m.div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. FAQ SECTION IN BOTTOM (Accordion)
      ───────────────────────────────────────────────────────────── */}
      <section className="relative pt-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="eyebrow text-gold-dark font-medium tracking-widest text-xs uppercase">
                Got Questions?
              </span>
              <span className="w-8 h-[1px] bg-gold" />
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-4xl text-charcoal leading-[1.2] mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-charcoal/70 text-sm sm:text-base font-body leading-relaxed">
              Common questions answered by Acharya Aditya Narayan Dwivedi regarding Vedic weddings, tradition customization, and booking dates.
            </p>
          </div>

          <div className="bg-white/60 hover:bg-white/80 backdrop-blur-md border border-[#E8DFD3] rounded-3xl p-6 sm:p-8 hover:border-gold/60 transition-colors shadow-xs">
            <Accordion items={ABOUT_FAQS} defaultOpenId={ABOUT_FAQS[0]?.id} />
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm text-charcoal/70 mb-4">
              Have a custom date or unique ritual requirement for your wedding?
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-vermilion hover:bg-vermilion-dk text-white text-sm font-medium transition-all duration-200 shadow-xs hover:shadow-md group"
            >
              <WhatsAppIcon size={18} className="text-white group-hover:scale-110 transition-transform" />
              <span>Ask Acharya Ji on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </m.div>
  );
}

export default AboutInteractiveContent;
