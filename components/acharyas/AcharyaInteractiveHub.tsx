"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  ScrollText,
} from "lucide-react";
import { LotusIcon, WhatsAppIcon } from "@/components/ui/icons";
import { PaginatedReviewGrid } from "@/components/reviews/PaginatedReviewGrid";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export interface AcharyaSpecializationItem {
  slug: string;
  trackTitle: string;
  lineage: string;
  traditions: string[];
  languages: string[];
  regionsServed: string[];
  summary: string;
  idealFor: string;
  relatedHref: string;
  relatedLabel: string;
  imageSrc: string;
  imageAlt: string;
}

const MANTRA_PREVIEWS = [
  {
    id: "saptapadi",
    label: "Saptapadi Vow",
    ritual: "7 Sacred Steps Around Agni",
    sanskrit:
      "सखा सप्तपदा भव । सख्यं ते गमेयम् ।\nसख्यात्ते मा व्योषम् । सख्यान्मे मा व्योष्ठाः ॥",
    transliteration:
      "Sakhā saptapadā bhava | Sakhyaṁ te gameyam |\nSakhyātte mā vyoṣam | Sakhyānme mā vyoṣṭhāḥ ||",
    englishMeaning:
      "Having walked these seven sacred steps together, become my lifelong friend and partner. May neither of us drift away from this shared bond.",
    familyNarration:
      "On the mandap, Acharya Ji pauses after the 7th step so the bride, groom, and guests hear this friendship pledge in clear English, Marathi, or Hindi before the elders shower akshata.",
  },
  {
    id: "mangalashtaka",
    label: "Mangalashtaka",
    ritual: "Antarpat & Shubh Lagna Moment",
    sanskrit:
      "तदेव लग्नं सुदिनं तदेव ताराबलं चन्द्रबलं तदेव ।\nविद्याबलं दैवबलं तदेव लक्ष्मीपते तेऽङ्घ्रियुगं स्मरामि ॥",
    transliteration:
      "Tadeva lagnaṁ sudinaṁ tadeva tārābalaṁ candrabalaṁ tadeva |\nVidyābalaṁ daivabalaṁ tadeva lakṣmīpate te’ṅghriyugaṁ smarāmi ||",
    englishMeaning:
      "That moment alone is auspicious, that day is blessed, and all planetary and divine strengths align when we begin this union remembering Narayana.",
    familyNarration:
      "Timed to the exact Shubh Lagna minute, the Acharya signals guests to hold akshata petals and cues photographers right before the Antarpat veil is lowered.",
  },
  {
    id: "vastu-sankalpa",
    label: "Griha Pravesh Sankalpa",
    ritual: "Threshold Kalash & Vastu Blessing",
    sanskrit:
      "गृहप्रवेशं शुभदं करोमि शान्तिप्रदं सर्वजनप्रियं च ।\nआयुर्बलारोग्यसमृद्धियुक्तं वसाम्यहं नूतनमन्दिरेऽस्मिन् ॥",
    transliteration:
      "Gṛhapraveśaṁ śubhadaṁ karomi śāntipradaṁ sarvajanapriyaṁ ca |\nĀyurbalārogyasamṛddhiyuktaṁ vasāmyahaṁ nūtanamandire’smin ||",
    englishMeaning:
      "May this entry into our new home bring peace, warmth to every guest, longevity, health, and steady prosperity for the entire family.",
    familyNarration:
      "Before boiling milk or entering the living room, the Acharya translates the Sankalpa word-for-word so even young children understand why the Kalash is placed at the threshold.",
  },
];

interface AcharyaReviewItem {
  id: string;
  name: string;
  location: string;
  ceremony: string;
  title: string;
  quote: string;
  date: string;
  rating: number;
  language: "English" | "Marathi" | "Hindi" | "Bilingual" | "Kannada";
  verified: false;
}

const ACHARYA_REVIEWS: AcharyaReviewItem[] = [
  {
    id: "ach-rev-1",
    name: "Sneha & Aditya Deshpande",
    location: "Kothrud, Pune",
    ceremony: "Maharashtrian Vivah",
    title: "Every Mangalashtaka explained clearly for all ages",
    quote:
      "Acharya Ji reached our hall 40 minutes before the morning Lagna, checked the havan placement, and explained Saptapadi in Marathi and English without rushing a single step.",
    date: "Feb 2026",
    rating: 5,
    language: "Bilingual",
    verified: false,
  },
  {
    id: "ach-rev-2",
    name: "Raghav & Meera Agarwal",
    location: "Udaipur, Rajasthan",
    ceremony: "North Indian Palace Vivah",
    title: "Calm command over a 300-guest mandap",
    quote:
      "Managing a large palace wedding with photographers and music cues is never easy, yet Acharya Ji kept every phera dignified, audible, and completely free of surprise dakshina requests.",
    date: "Nov 2025",
    rating: 5,
    language: "English",
    verified: false,
  },
  {
    id: "ach-rev-3",
    name: "प्राची व अभिजीत कुलकर्णी",
    location: "बाणेर, पुणे",
    ceremony: "शुभ विवाह व गृहप्रवेश",
    title: "शुद्ध उच्चार आणि वेळेचे काटेकोर नियोजन",
    quote:
      "सकाळी साडेआठचा मुहूर्त अगदी वेळेवर साधला. गुरुजींनी प्रत्येक मंत्राचा अर्थ मराठीत सांगितल्यामुळे लहानांपासून आजी-आजोबांपर्यंत सर्वजण विधीत सहभागी झाले.",
    date: "May 2026",
    rating: 5,
    language: "Marathi",
    verified: false,
  },
  {
    id: "ach-rev-4",
    name: "विवेक और अंजलि शर्मा",
    location: "वसंत कुंज, दिल्ली",
    ceremony: "विवाह संस्कार व गणेश पूजा",
    title: "मंत्रों का सरल हिंदी अर्थ बहुत अच्छा लगा",
    quote:
      "हवन सामग्री से लेकर फेरे तक सब कुछ पहले से तय था। आचार्य जी ने पूरे परिवार को शांत भाव से हर रस्म का महत्व समझाया।",
    date: "Jan 2026",
    rating: 5,
    language: "Hindi",
    verified: false,
  },
  {
    id: "ach-rev-5",
    name: "Vikram & Deepa Nair",
    location: "Indiranagar, Bengaluru",
    ceremony: "Inter-Tradition Wedding",
    title: "Blended South Indian and North Indian customs cleanly",
    quote:
      "Our families follow different regional traditions. The pre-wedding alignment call resolved every question beforehand; sound mic setup took 10 minutes at the hotel, then everything flowed smoothly.",
    date: "Apr 2026",
    rating: 4,
    language: "English",
    verified: false,
  },
  {
    id: "ach-rev-6",
    name: "ಸಂದೀಪ್ ಮತ್ತು ಅನನ್ಯಾ ರಾವ್",
    location: "ಜಯನಗರ, ಬೆಂಗಳೂರು",
    ceremony: "ವೈದಿಕ ವಿವಾಹ",
    title: "ಸಪ್ತಪದಿ ಮತ್ತು ಲಾಜಾ ಹೋಮದ ಸ್ಪಷ್ಟ ವಿವರಣೆ",
    quote:
      "ಪ್ರತಿಯೊಂದು ಮಂತ್ರವನ್ನು ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸರಳವಾಗಿ ವಿವರಿಸಿದ್ದರಿಂದ ಎರಡೂ ಕುಟುಂಬದವರು ಬಹಳ ಸಂತೋಷದಿಂದ ಭಾಗವಹಿಸಿದರು.",
    date: "Mar 2026",
    rating: 5,
    language: "Kannada",
    verified: false,
  },
  {
    id: "ach-rev-7",
    name: "Kiran & Pooja Deshmukh",
    location: "Thane West, Mumbai",
    ceremony: "Griha Pravesh & Vastu Shanti",
    title: "Low-smoke samagri worked smoothly in a high-rise",
    quote:
      "Our society had strict smoke-sensor guidelines. Acharya Ji positioned the havan near the balcony with dry samidha and A2 cow ghee so the ritual stayed peaceful with zero alarm issues.",
    date: "Jul 2026",
    rating: 5,
    language: "Bilingual",
    verified: false,
  },
  {
    id: "ach-rev-8",
    name: "Nikhil & Shreya Kapoor",
    location: "Civil Lines, Jaipur",
    ceremony: "Muhurat & Vivah Ceremony",
    title: "Thoughtful photographer cues during key vows",
    quote:
      "Acharya Ji gave subtle cues before Jaimala and Sindoor Daan so our photographer got clean frames without interrupting the chanting. Parking near the venue took a few extra minutes.",
    date: "Sep 2026",
    rating: 4,
    language: "Hindi",
    verified: false,
  },
];

const MATCHER_TRADITIONS = [
  "Maharashtrian",
  "North Indian",
  "South Indian",
  "Gujarati",
  "Marwari",
  "Inter-Tradition",
];

const MATCHER_CEREMONIES = [
  { label: "Shubh Vivah", href: "/weddings/wedding-ceremony" },
  { label: "Engagement / Sagai", href: "/weddings/engagement-ceremony" },
  { label: "Pre-Wedding Poojas", href: "/weddings/pre-wedding-poojas" },
  { label: "Griha Pravesh", href: "/weddings/post-wedding-ceremonies" },
  { label: "Muhurat & Kundali", href: "/weddings/muhurat-and-kundali-matching" },
];

const MATCHER_LANGUAGES = ["English", "Marathi", "Hindi", "Kannada", "Bilingual"];

interface AcharyaInteractiveHubProps {
  specializations: AcharyaSpecializationItem[];
}

export function AcharyaInteractiveHub({
  specializations,
}: AcharyaInteractiveHubProps) {
  const [selectedLangFilter, setSelectedLangFilter] = useState<string>("All");
  const [selectedMantra, setSelectedMantra] = useState<string>(MANTRA_PREVIEWS[0].id);

  // Quick Matcher state
  const [matcherTradition, setMatcherTradition] = useState("Maharashtrian");
  const [matcherCeremony, setMatcherCeremony] = useState(MATCHER_CEREMONIES[0]);
  const [matcherLanguage, setMatcherLanguage] = useState("Bilingual");

  const filteredSpecs = useMemo(() => {
    if (selectedLangFilter === "All") return specializations;
    return specializations.filter((s) =>
      s.languages.some((l) => l.toLowerCase() === selectedLangFilter.toLowerCase())
    );
  }, [specializations, selectedLangFilter]);

  const activeMantra =
    MANTRA_PREVIEWS.find((m) => m.id === selectedMantra) || MANTRA_PREVIEWS[0];

  const matcherWhatsappUrl = buildWhatsAppLink({
    pageContext: "Acharyas Matcher",
    tradition: matcherTradition,
    ceremonyType: matcherCeremony.label,
    language: matcherLanguage,
  });

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* 1. VEDIC & REGIONAL SPECIALIZATIONS DIRECTORY */}
      <section id="specializations" className="scroll-mt-24 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <LotusIcon size={16} className="text-[#7A1E1A]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#7A1E1A]">
                Vedic Parampara &amp; Regional Tracks
              </span>
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-4xl text-[#1F1D1A]">
              Specialized Acharya{" "}
              <span className="italic text-[#7A1E1A] font-normal">
                Lineages &amp; Traditions
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#4A433B] mt-2 leading-relaxed">
              Under Head Acharya Aditya Narayan Dwivedi&apos;s guidance, our team officiates across distinct Veda shakhas and regional wedding customs. Filter by ceremony language to explore each track.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", "Marathi", "Hindi", "English", "Sanskrit"].map((lang) => {
              const active = selectedLangFilter === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setSelectedLangFilter(lang)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    active
                      ? "bg-[#7A1E1A] text-white border-[#7A1E1A]"
                      : "bg-[#FFFDF8] text-[#1F1D1A] border-[#DFD2BC] hover:border-[#7A1E1A]/50"
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSpecs.map((spec) => (
            <article
              key={spec.slug}
              className="group rounded-2xl border border-[#DFD2BC] bg-white overflow-hidden shadow-xs flex flex-col justify-between hover:border-[#C29B59] transition-colors"
            >
              <div>
                <div className="relative aspect-[16/9] w-full bg-[#FAF6EE] overflow-hidden">
                  <Image
                    src={spec.imageSrc}
                    alt={spec.imageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 48vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F1D1A]/75 via-[#1F1D1A]/15 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#F3D9A4] bg-[#1F1D1A]/75 backdrop-blur-xs px-2.5 py-1 rounded-full">
                      {spec.lineage}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FFFDF8]/95 text-[#1F1D1A]">
                      {spec.languages.join(" · ")}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7 space-y-3">
                  <h3 className="font-heading font-normal text-2xl text-[#1F1D1A]">
                    {spec.trackTitle}
                  </h3>

                  <p className="text-sm text-[#2B2723] leading-relaxed">
                    {spec.summary}
                  </p>

                  <div className="pt-1 flex flex-wrap gap-1.5">
                    {spec.traditions.map((trad) => (
                      <span
                        key={trad}
                        className="text-xs px-2.5 py-1 rounded-full bg-[#FAF6EE] border border-[#DFD2BC] text-[#4A433B]"
                      >
                        {trad}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-[#4A433B] pt-1">
                    <strong className="text-[#1F1D1A]">Ideal for:</strong> {spec.idealFor}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 py-4 border-t border-[#DFD2BC]/70 bg-[#FAF6EE]/45 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/acharyas/${spec.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A1E1A] hover:underline"
                >
                  <span>View Tradition Dossier</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href={spec.relatedHref}
                  className="text-xs font-medium text-[#4A433B] hover:text-[#1F1D1A] underline underline-offset-4"
                >
                  {spec.relatedLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. INTERACTIVE QUICK MATCHER + LIVE MANTRA PREVIEW */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Quick Matcher */}
        <div className="lg:col-span-6 rounded-3xl border border-[#DFD2BC] bg-[#FAF6EE] p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Compass size={16} className="text-[#7A1E1A]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#7A1E1A]">
                Custom Acharya Matcher
              </span>
            </div>
            <h2 className="font-heading font-normal text-2xl sm:text-3xl text-[#1F1D1A]">
              Match Your Tradition, Ritual &amp; Language
            </h2>
            <p className="text-sm text-[#4A433B] leading-relaxed">
              Select your family&apos;s preferences below to start a pre-filled WhatsApp consultation with the right Vedic Acharya.
            </p>

            <div className="space-y-4 pt-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1F1D1A] mb-2">
                  1. Family Tradition
                </p>
                <div className="flex flex-wrap gap-2">
                  {MATCHER_TRADITIONS.map((trad) => (
                    <button
                      key={trad}
                      type="button"
                      onClick={() => setMatcherTradition(trad)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        matcherTradition === trad
                          ? "bg-[#7A1E1A] text-white border-[#7A1E1A]"
                          : "bg-white text-[#1F1D1A] border-[#DFD2BC] hover:border-[#7A1E1A]/50"
                      }`}
                    >
                      {trad}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1F1D1A] mb-2">
                  2. Primary Ceremony
                </p>
                <div className="flex flex-wrap gap-2">
                  {MATCHER_CEREMONIES.map((cer) => (
                    <button
                      key={cer.label}
                      type="button"
                      onClick={() => setMatcherCeremony(cer)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        matcherCeremony.label === cer.label
                          ? "bg-[#7A1E1A] text-white border-[#7A1E1A]"
                          : "bg-white text-[#1F1D1A] border-[#DFD2BC] hover:border-[#7A1E1A]/50"
                      }`}
                    >
                      {cer.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1F1D1A] mb-2">
                  3. Preferred Narration Language
                </p>
                <div className="flex flex-wrap gap-2">
                  {MATCHER_LANGUAGES.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setMatcherLanguage(lang)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        matcherLanguage === lang
                          ? "bg-[#7A1E1A] text-white border-[#7A1E1A]"
                          : "bg-white text-[#1F1D1A] border-[#DFD2BC] hover:border-[#7A1E1A]/50"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#DFD2BC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <a
              href={matcherWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1F1D1A] hover:bg-[#7A1E1A] text-white text-sm font-semibold transition-colors"
            >
              <WhatsAppIcon size={16} className="text-[#4ADE80]" />
              <span>Request {matcherTradition} Acharya</span>
            </a>
            <Link
              href={matcherCeremony.href}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#7A1E1A] hover:underline"
            >
              <span>Explore {matcherCeremony.label} Guide</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Live Mantra & Meaning Preview */}
        <div className="lg:col-span-6 rounded-3xl border border-[#DFD2BC] bg-white p-6 sm:p-8 flex flex-col justify-between space-y-5 shadow-xs">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <ScrollText size={16} className="text-[#7A1E1A]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#7A1E1A]">
                  What You Hear on the Mandap
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {MANTRA_PREVIEWS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMantra(m.id)}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                      selectedMantra === m.id
                        ? "bg-[#7A1E1A] text-white border-[#7A1E1A]"
                        : "bg-[#FAF6EE] text-[#1F1D1A] border-[#DFD2BC]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#DFD2BC] space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A1E1A]">
                {activeMantra.ritual}
              </p>
              <p className="font-devanagari text-lg sm:text-xl text-[#1F1D1A] whitespace-pre-line leading-relaxed">
                {activeMantra.sanskrit}
              </p>
              <p className="text-xs text-[#4A433B] italic whitespace-pre-line">
                {activeMantra.transliteration}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1F1D1A]">
                Meaning Shared With Your Family
              </p>
              <p className="text-sm text-[#2B2723] leading-relaxed">
                &ldquo;{activeMantra.englishMeaning}&rdquo;
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF6EE]/80 border border-[#DFD2BC] text-xs text-[#4A433B] leading-relaxed">
            <strong className="text-[#1F1D1A]">Mandap Experience:</strong>{" "}
            {activeMantra.familyNarration}
          </div>
        </div>
      </section>

      {/* 3. FAMILY REFLECTIONS ON ACHARYA GUIDANCE */}
      <PaginatedReviewGrid
        reviews={ACHARYA_REVIEWS.map((r) => ({
          id: r.id,
          name: r.name,
          location: r.location,
          subtitle: r.ceremony,
          title: r.title,
          quote: r.quote,
          date: r.date,
          rating: r.rating,
          language: r.language,
        }))}
        headingPrefix="How Families Experience"
        headingHighlight="Our Acharyas"
      />
    </div>
  );
}
