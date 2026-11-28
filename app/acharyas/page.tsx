import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  MapPin,
  XCircle,
} from "lucide-react";
import {
  constructMetadata,
  buildBreadcrumbListJsonLd,
  buildFaqPageJsonLd,
} from "@/lib/seo";
import { getAllAcharyas } from "@/lib/content";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { SingleAcharyaSection } from "@/components/content/SingleAcharyaSection";
import { AnimatedStatsCounter } from "@/components/content/AnimatedStatsCounter";
import { FaqList } from "@/components/content/FaqList";
import CtaBlock from "@/components/whatsapp/CtaBlock";
import {
  AcharyaInteractiveHub,
  type AcharyaSpecializationItem,
} from "@/components/acharyas/AcharyaInteractiveHub";
import type { Faq } from "@/content/schemas";

export const metadata = constructMetadata({
  title: "Our Revered Vedic Acharya — Lineage, Specializations & Sacred Rites",
  description:
    "Meet Head Acharya Aditya Narayan Dwivedi and our Gurukul-trained Vedic Acharyas fluent in Sanskrit, Marathi, Hindi, and English across Pune, Mumbai, Delhi, Bengaluru, and destination venues.",
  pathname: "/acharyas",
});

const GURUKUL_PILLARS = [
  {
    num: "01",
    title: "Authentic Pathshala Lineage",
    description:
      "Initiated in Rigveda, Shukla Yajurveda, and Smarta Parampara so every Sankalpa, Homa, and Saptapadi follows classical Vedic sequence.",
  },
  {
    num: "02",
    title: "Live Bilingual Narration",
    description:
      "Every Sanskrit mantra is translated warmly into English, Marathi, Hindi, or Kannada so elders and younger guests stay connected.",
  },
  {
    num: "03",
    title: "Zero-Rush Muhurat Discipline",
    description:
      "Acharyas arrive 30–45 minutes before Shubh Lagna, coordinate with photographers and planners, and respect strict venue windows.",
  },
  {
    num: "04",
    title: "Transparent Dakshina & Pure Samagri",
    description:
      "Fixed upfront pricing with zero mid-ceremony demands, paired with A2 Gir cow ghee and low-smoke samagri safe for modern halls.",
  },
];

const PROTOCOL_STANDARDS = [
  "Fixed dakshina confirmed upfront in writing—zero surprise demands on the mandap",
  "Arrival 30–45 minutes before Muhurat to verify samagri, chowki, and direction",
  "Low-smoke dry samidha & pure A2 cow ghee safe for hotel and high-rise smoke sensors",
  "Pre-ceremony WhatsApp call to align regional bride & groom family customs",
  "Clear cues for photographers, musicians, and venue banquet managers",
];

const HASSLES_ELIMINATED = [
  "Rushed 20-minute shortcuts that skip core Saptapadi or Homa vows",
  "Unexplained Sanskrit chanting that leaves younger relatives disconnected",
  "Last-minute market runs for missing kalash, supari, or Navagraha woods",
  "Conflicting family expectations on mixed-tradition or inter-state weddings",
  "Awkward mid-ritual dakshina negotiations in front of wedding guests",
];

const BOOKING_STEPS = [
  {
    step: "01",
    title: "Share Date & Tradition",
    desc: "Message us on WhatsApp with your wedding or pooja date, city, and preferred language.",
  },
  {
    step: "02",
    title: "Muhurat Alignment",
    desc: "We match your family with the right Veda/regional track and verify Shubh Lagna timing.",
  },
  {
    step: "03",
    title: "Checklist & Pre-Event Call",
    desc: "Receive your exact samagri checklist and align custom family rituals 5–7 days prior.",
  },
  {
    step: "04",
    title: "Unhurried Execution",
    desc: "Your Acharya arrives early, sets up cleanly, and guides every generation with warmth.",
  },
];

const SERVED_CITIES = [
  { label: "Pune", href: "/destinations/pune" },
  { label: "PCMC", href: "/destinations/pcmc" },
  { label: "Mumbai", href: "/destinations/mumbai" },
  { label: "Delhi NCR", href: "/destinations/delhi" },
  { label: "Bengaluru", href: "/destinations/bengaluru" },
  { label: "Nashik", href: "/destinations/nashik" },
  { label: "Jaipur", href: "/destinations/jaipur" },
  { label: "Udaipur", href: "/destinations/udaipur" },
  { label: "Goa", href: "/destinations/goa" },
  { label: "Lonavala", href: "/destinations/lonavala" },
];

const ACHARYA_FAQS: Faq[] = [
  {
    id: "acharya-advance-booking",
    category: "Booking",
    question: "How far in advance should we book an Acharya for our wedding or pooja?",
    answer:
      "For peak wedding Muhurat dates (November–February and April–May), we recommend booking 4 to 8 weeks ahead. For Griha Pravesh, Vastu Shanti, or Engagement ceremonies, 7 to 14 days' notice is usually sufficient, and urgent weekday slots can often be arranged within 48 hours.",
  },
  {
    id: "acharya-mixed-tradition",
    category: "Traditions",
    question: "Can your Acharyas officiate inter-tradition or bilingual weddings?",
    answer:
      "Yes. Many of our families blend two regional backgrounds—such as Maharashtrian + North Indian, South Indian + Gujarati, or Indian + NRI guests. Before the ceremony, our Acharya conducts a brief alignment call with both parents so key customs from both sides are respected cleanly.",
  },
  {
    id: "acharya-dakshina-clarity",
    category: "Pricing",
    question: "Is dakshina fixed upfront, or are there extra charges on the mandap?",
    answer:
      "All package dakshina and included samagri are confirmed upfront before you book. Our Acharyas follow a strict no-upsell, no-surprise-demand policy on the mandap.",
  },
  {
    id: "acharya-samagri-included",
    category: "Samagri",
    question: "Does the Acharya bring the havan samagri, or does the family arrange it?",
    answer:
      "Depending on the package you choose, our team either brings a turnkey pure samagri kit (brass havan kund, A2 cow ghee, dry samidha, navadhanya, yantras) or shares a clear city-friendly checklist for fresh flowers, fruits, and mango leaves.",
  },
  {
    id: "acharya-smoke-detectors",
    category: "Venues",
    question: "Will the Vivah Homa or Vastu Shanti trigger smoke alarms in hotels or apartments?",
    answer:
      "Our Acharyas use seasoned low-smoke dry samidha, pure A2 Gir cow ghee, and Bhimseni camphor without synthetic dhoop fillers. Placing the havan kund near a ventilated balcony or ballroom exhaust keeps smoke minimal.",
  },
  {
    id: "acharya-outstation",
    category: "Travel",
    question: "Do your Acharyas travel to destination resorts and outstation wedding venues?",
    answer:
      "Yes. Our Acharyas regularly travel from Pune, Mumbai, and Varanasi to Udaipur, Jaipur, Goa, Lonavala, Mulshi, Alibaug, Rishikesh, and international venues, with travel logistics clarified transparently at booking.",
  },
  {
    id: "acharya-language-options",
    category: "Languages",
    question: "Which languages are available for mantra explanations during the ceremony?",
    answer:
      "All Sanskrit mantras are chanted in traditional Vedic meter, paired with live explanations in English, Marathi, Hindi, and Kannada (depending on the selected track).",
  },
  {
    id: "acharya-muhurat-check",
    category: "Muhurat",
    question: "Can we verify our wedding Muhurat and Kundali before confirming the Acharya?",
    answer:
      "Yes. You can start with a Vivah Muhurat & Kundali Matching consultation to lock 3–5 Panchang-verified dates and Lagna windows before finalizing your venue and Acharya.",
  },
];

const TRACK_DETAILS: Record<
  string,
  {
    trackTitle: string;
    idealFor: string;
    relatedHref: string;
    relatedLabel: string;
    imageSrc: string;
    imageAlt: string;
  }
> = {
  "acharya-deshpande": {
    trackTitle: "Smarta & Maharashtrian Vivah Track",
    idealFor: "Puneri & Konkani Lagna, Sakharpuda, Antarpat, Vastu Shanti",
    relatedHref: "/weddings/wedding-ceremony",
    relatedLabel: "Shubh Vivah Guide →",
    imageSrc: "/images/traditions/tradition-maharashtrian.avif",
    imageAlt: "Maharashtrian Vedic wedding ceremony with Antarpat and Mangalashtaka",
  },
  "acharya-joshi": {
    trackTitle: "Shukla Yajurveda & North Indian Track",
    idealFor: "7 Pheras, Kanyadaan, Destination Palace & Marwari Weddings",
    relatedHref: "/weddings/pre-wedding-poojas",
    relatedLabel: "Pre-Wedding Poojas →",
    imageSrc: "/images/traditions/north-indian.avif",
    imageAlt: "North Indian Vedic mandap ceremony around sacred havan fire",
  },
  "acharya-kulkarni": {
    trackTitle: "Madhva & Bilingual South-West Track",
    idealFor: "Inter-tradition weddings, Kannada/Marathi/English ceremonies",
    relatedHref: "/weddings/post-wedding-ceremonies",
    relatedLabel: "Griha Pravesh & Katha →",
    imageSrc: "/images/traditions/tradition-south-indian.avif",
    imageAlt: "South Indian and bilingual traditional wedding rituals",
  },
  "acharya-sharma": {
    trackTitle: "Vedic Jyotish, Muhurat & Maha-Vivah Track",
    idealFor: "Kundali Milan, Lagna Patrika, multi-day destination weddings",
    relatedHref: "/weddings/muhurat-and-kundali-matching",
    relatedLabel: "Muhurat & Kundali →",
    imageSrc: "/images/services/service-muhurat.avif",
    imageAlt: "Vedic Panchang and Kundali consultation with brass diya",
  },
};

export default function AcharyasListingPage() {
  const acharyas = getAllAcharyas().filter((a) => !a.placeholder);

  const specializations: AcharyaSpecializationItem[] = acharyas.map((a) => {
    const meta = TRACK_DETAILS[a.slug] || {
      trackTitle: a.title,
      idealFor: a.credentials.slice(0, 2).join(" · "),
      relatedHref: "/weddings",
      relatedLabel: "Explore Ceremonies →",
      imageSrc: "/images/services/service-vivah.avif",
      imageAlt: a.title,
    };
    return {
      slug: a.slug,
      trackTitle: meta.trackTitle,
      lineage: a.title,
      traditions: a.traditions,
      languages: a.languages,
      regionsServed: a.regionsServed,
      summary: a.bio,
      idealFor: meta.idealFor,
      relatedHref: meta.relatedHref,
      relatedLabel: meta.relatedLabel,
      imageSrc: meta.imageSrc,
      imageAlt: meta.imageAlt,
    };
  });

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Acharyas" },
  ];

  const breadcrumbsJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Acharyas", url: "/acharyas" },
  ]);
  const faqJsonLd = buildFaqPageJsonLd(ACHARYA_FAQS);

  return (
    <>
      <JsonLd data={[breadcrumbsJsonLd, faqJsonLd]} />

      <div className="bg-[#FAF6EE]/80 backdrop-blur-xs py-5 border-b border-[#DFD2BC]">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      <div className="py-12 md:py-20 bg-transparent relative overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 relative z-10 space-y-16 sm:space-y-24">
          {/* 1. HEAD ACHARYA SPOTLIGHT */}
          <SingleAcharyaSection showTitle={true} headingAs="h1" />

          {/* 2. REDESIGNED NUMERIC PROOF — HERITAGE LEDGER + PHOTO */}
          <AnimatedStatsCounter variant="editorial" />

          {/* 3. GURUKUL STANDARDS — EDITORIAL PHOTO SPLIT + PROTOCOL TABLE */}
          <section className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Ceremony Photograph */}
              <div className="lg:col-span-5 relative aspect-[4/5] rounded-3xl overflow-hidden border border-[#DFD2BC] shadow-md bg-[#1F1D1A]">
                <Image
                  src="/images/ceremonies/ceremony-mandap-lawn.avif"
                  alt="Sacred wedding mandap setup prepared by our Gurukul Acharyas"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F1D1A]/85 via-[#1F1D1A]/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E5C27A] block mb-1">
                    Shastric Vetting &amp; Conduct
                  </span>
                  <p className="font-heading text-xl sm:text-2xl text-white leading-snug">
                    Disciplined Gurukul Protocol on Every Mandap
                  </p>
                </div>
              </div>

              {/* Right Architectural 4-Pillar List */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#7A1E1A] block mb-2">
                    Why Families Trust Our Panel
                  </span>
                  <h2 className="font-heading font-normal text-3xl sm:text-4xl text-[#1F1D1A]">
                    What Sets Our{" "}
                    <span className="italic text-[#7A1E1A] font-normal">
                      Vedic Acharyas Apart
                    </span>
                  </h2>
                </div>

                <div className="divide-y divide-[#DFD2BC] border-y border-[#DFD2BC]">
                  {GURUKUL_PILLARS.map((pillar) => (
                    <div
                      key={pillar.num}
                      className="py-5 flex items-start gap-4 sm:gap-5"
                    >
                      <span className="font-heading text-2xl text-[#7A1E1A] leading-none pt-0.5 shrink-0">
                        {pillar.num}
                      </span>
                      <div>
                        <h3 className="font-heading font-medium text-lg text-[#1F1D1A]">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-[#4A433B] mt-1 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Unified Protocol vs Hassles Comparison Band */}
            <div className="rounded-3xl border border-[#DFD2BC] overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#DFD2BC]">
              <div className="bg-white p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-[#15803D]" />
                  <h3 className="font-heading font-medium text-xl text-[#1F1D1A]">
                    Our Mandap Protocol
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {PROTOCOL_STANDARDS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#2B2723]"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-[#15803D] shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FAF6EE] p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2">
                  <XCircle size={18} className="text-[#7A1E1A]" />
                  <h3 className="font-heading font-medium text-xl text-[#1F1D1A]">
                    Common Hassles We Eliminate
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {HASSLES_ELIMINATED.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#4A433B]"
                    >
                      <XCircle
                        size={16}
                        className="text-[#7A1E1A] shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 4. INTERACTIVE SPECIALIZATIONS (WITH PHOTOS), MATCHER, MANTRA PREVIEW & REVIEWS */}
          <AcharyaInteractiveHub specializations={specializations} />

          {/* 5. CONNECTED BOOKING TIMELINE + PAN-INDIA COVERAGE */}
          <section className="rounded-3xl border border-[#DFD2BC] bg-[#FAF6EE] p-6 sm:p-8 lg:p-10 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#7A1E1A] block mb-2">
                  Simple 4-Step Coordination
                </span>
                <h2 className="font-heading font-normal text-3xl sm:text-4xl text-[#1F1D1A]">
                  How Booking an Acharya Works
                </h2>
              </div>
              <p className="text-sm text-[#4A433B] max-w-md">
                From your first WhatsApp enquiry to the final Purnahuti, our coordination desk keeps every detail clear.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
              {BOOKING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative pt-4 border-t-2 border-[#C29B59] space-y-2"
                >
                  <span className="text-xs font-bold tracking-widest text-[#7A1E1A]">
                    STEP {item.step}
                  </span>
                  <h3 className="font-heading font-medium text-lg text-[#1F1D1A]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4A433B] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-[#DFD2BC] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-xl">
                <div className="flex items-center gap-2 text-[#7A1E1A]">
                  <MapPin size={16} />
                  <span className="text-[11px] font-bold uppercase tracking-widest">
                    Pan-India &amp; Destination Coverage
                  </span>
                </div>
                <h3 className="font-heading font-normal text-2xl text-[#1F1D1A]">
                  Book Verified Acharyas in Your City
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {SERVED_CITIES.map((city) => (
                  <Link
                    key={city.href}
                    href={city.href}
                    className="px-3.5 py-2 rounded-full bg-white border border-[#DFD2BC] hover:border-[#7A1E1A] text-xs font-semibold text-[#1F1D1A] transition-colors"
                  >
                    {city.label}
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* 6. ACHARYA BOOKING FAQS */}
          <section className="rounded-3xl border border-[#DFD2BC] bg-white p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#7A1E1A] block mb-2">
                Common Questions
              </span>
              <h2 className="font-heading font-normal text-2xl sm:text-3xl text-[#1F1D1A]">
                Acharya Booking &amp; Ceremony{" "}
                <span className="italic text-[#7A1E1A] font-normal">FAQs</span>
              </h2>
            </div>
            <FaqList faqs={ACHARYA_FAQS} />
          </section>

          {/* 7. WHATSAPP CTA */}
          <CtaBlock
            heading="Request Acharya Ji for Your Auspicious Dates"
            subheading="Consult with our team on WhatsApp to confirm Acharya Ji's availability for your wedding muhurat in Pune, Mumbai, Goa, or your chosen destination."
            context="Acharyas Page"
          />
        </div>
      </div>
    </>
  );
}
