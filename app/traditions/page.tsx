import { getAllTraditions } from "@/lib/content";
import {
  constructMetadata,
  buildBreadcrumbListJsonLd,
  buildFaqPageJsonLd,
} from "@/lib/seo";
import type { Faq } from "@/content/schemas/faq";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import {
  TraditionsInteractiveExperience,
  type TraditionRichItem,
} from "@/components/traditions/TraditionsInteractiveExperience";
import { CeremonyReviewsSection } from "@/components/ceremonies/CeremonyReviewsSection";
import { OrnamentDivider } from "@/components/ornaments/OrnamentDivider";
import { Accordion } from "@/components/ui/Accordion";
import CtaBlock from "@/components/whatsapp/CtaBlock";
import siteConfig from "@/content/site.json";

export const metadata = constructMetadata({
  title: "Vedic Wedding Traditions Across India — Maharashtrian, North, Gujarati, Marwari & South Indian",
  description:
    "Compare and explore regional Vedic wedding traditions: Maharashtrian, North Indian, Marwari, Gujarati, and South Indian vivah ceremonies, fusion weddings & Acharyas.",
  pathname: "/traditions",
  image: "/images/traditions/tradition-maharashtrian.avif",
});

const TRADITION_META: Record<
  string,
  Omit<TraditionRichItem, "slug" | "name" | "region" | "languages" | "overview">
> = {
  maharashtrian: {
    shortName: "Maharashtrian",
    devanagari: "महाराष्ट्रीय विवाह संस्कार",
    tagline: "Sacred Simplicity & Shastric Antarpat",
    shastricRoot: "Rigvedic & Smarta Tradition",
    pheraCount: "7 Saptapadi Steps",
    signatureMoment: "Antarpat & Mangalashtaka",
    duration: "2.5 – 3.5 Hours",
    attire: "Nauvari silk Paithani saree, Mundavalya pearls & dhoti-kurta",
    image: "/images/traditions/tradition-maharashtrian.avif",
    shloka: {
      script: "तदेव लग्नं सुदिनं तदेव, ताराबलं चन्द्रबलं तदेव । शुभमंगल सावधान ॥",
      transliteration: "Tadeva Lagnam Sudinam Tadeva... Shubha Mangala Savadhan",
      meaning:
        "This very moment is the most auspicious lagna, blessed by stars and elders — let the sacred union begin.",
    },
    preWeddingCustoms: ["Kelvan", "Seemant Pujan", "Halad Chadavane", "Devak Pratishtha"],
    rituals: [
      {
        name: "Seemant Pujan",
        meaning: "Welcoming the groom with holy water and blessings at the wedding threshold.",
        participants: "Bride's Parents & Groom",
      },
      {
        name: "Antarpat & Mangalashtaka",
        meaning: "Sacred silk barrier lowered at the exact auspicious Lagna second.",
        participants: "Maternal Uncles (Mama) & Guests",
      },
      {
        name: "Kanyadaan & Sutraveshtan",
        meaning: "Entrusting the bride with sacred cotton yarn uniting both hearts.",
        participants: "Bride's Parents & Couple",
      },
      {
        name: "Saptapadi & Karma Samapti",
        meaning: "Seven sacred vows around Agni followed by elders' Ashirvad.",
        participants: "Couple & Elders",
      },
    ],
    accentGradient: "from-vermilion via-amber-500 to-gold",
  },
  "north-indian": {
    shortName: "North Indian",
    devanagari: "उत्तर भारतीय वैदिक विवाह",
    tagline: "Regal Elegance & Shukla Yajur Veda Rites",
    shastricRoot: "Shukla Yajurveda / Sanatan",
    pheraCount: "7 Saat Pheras",
    signatureMoment: "Jaimala, Gathbandhan & Saat Phera",
    duration: "3 – 4 Hours",
    attire: "Banarasi silk lehenga, royal sherwani with safa and kalgi",
    image: "/images/traditions/north-indian.avif",
    shloka: {
      script: "ॐ सखा सप्तपदा भव । सखायौ सप्तपदा बभूव ॥",
      transliteration: "Om Sakha Saptapada Bhava | Sakhayau Saptapada Babhuva",
      meaning:
        "With these seven steps around the sacred fire, we become eternal companions in life and dharma.",
    },
    preWeddingCustoms: ["Roka & Sagai", "Milni", "Haldi & Chooda", "Mata Ki Chowki"],
    rituals: [
      {
        name: "Milni & Jaimala",
        meaning: "Ceremonial embrace between families and exchange of floral garlands.",
        participants: "Both Families & Couple",
      },
      {
        name: "Gathbandhan & Kanyadaan",
        meaning: "Sacred knotting of the couple's scarves symbolizing lifelong bond.",
        participants: "Groom's Sister & Bride's Parents",
      },
      {
        name: "Saat Phera around Agni",
        meaning: "Seven circumambulations affirming Dharma, Artha, Kama, and Moksha.",
        participants: "Couple",
      },
      {
        name: "Sindoor Daan & Aashirwad",
        meaning: "Sacred vermilion blessing followed by elders' benedictions.",
        participants: "Couple & Elders",
      },
    ],
    accentGradient: "from-amber-500 via-vermilion to-gold",
  },
  marwari: {
    shortName: "Marwari",
    devanagari: "मारवाड़ी विवाह परंपरा",
    tagline: "Timeless Royal Rituals & Toran Bandhan",
    shastricRoot: "Sanatan & Rajasthani Custom",
    pheraCount: "4 / 7 Royal Pheras",
    signatureMoment: "Toran Marna & Chunari Phera",
    duration: "3 – 4.5 Hours",
    attire: "Gota patti poshak, traditional bandhani & achkan with turban",
    image: "/images/traditions/marwari.avif",
    shloka: {
      script: "गणानां त्वा गणपतिं हवामहे कविं कवीनामुपमश्रवस्तमम् ॥",
      transliteration: "Gananam Tva Ganapatim Havamahe Kavim Kavinam",
      meaning:
        "We invoke Lord Ganesha, supreme source of wisdom, to bless this royal union with abundance.",
    },
    preWeddingCustoms: ["Bhaat / Mayra", "Tel Baan", "Nikasi", "Toran Bandhan"],
    rituals: [
      {
        name: "Toran Marna",
        meaning: "Groom touches the ceremonial toran before entering the mandap.",
        participants: "Groom & Bride's Mother",
      },
      {
        name: "Kanyadaan with Chandi Sikka",
        meaning: "Sacred entrustment accompanied by a sanctified silver coin.",
        participants: "Bride's Parents",
      },
      {
        name: "Chunari & Phera",
        meaning: "Sacred pheras where the bride transitions from right side to left.",
        participants: "Couple & Maternal Family",
      },
      {
        name: "Sirguthi & Griha Pravesh",
        meaning: "Intimate braiding blessing before the homecoming threshold rite.",
        participants: "Groom's Sisters & Couple",
      },
    ],
    accentGradient: "from-rose-600 via-vermilion to-gold",
  },
  gujarati: {
    shortName: "Gujarati",
    devanagari: "ગુજરાતી વૈદિક લગ્ન",
    tagline: "Joyful Devotion & Sacred Hastamelap",
    shastricRoot: "Vedic Sanatan & Vallabh Custom",
    pheraCount: "4 Mangal Pheras",
    signatureMoment: "Ponkvu & Hasta Melap",
    duration: "2.5 – 3.5 Hours",
    attire: "Panetar saree with red gharchola & silk kurta-bandhgala",
    image: "/images/traditions/tradition-gujarati.avif",
    shloka: {
      script: "मंगलम् भगवान विष्णुः मंगलम् गरुड़ध्वजः । मंगलम् पुण्डरीकाक्षः मंगलाय तनो हरिः ॥",
      transliteration: "Mangalam Bhagavan Vishnuh Mangalam Garudadhvajah",
      meaning:
        "May Lord Vishnu bestow auspiciousness, harmony, and sacred grace upon this Hastamelap.",
    },
    preWeddingCustoms: ["Gol-Dhana", "Mandap Mahurat", "Pithi", "Jaan Welcome"],
    rituals: [
      {
        name: "Ponkvu Welcoming",
        meaning: "Bride's mother welcomes the groom warmly at the mandap entrance.",
        participants: "Bride's Mother & Groom",
      },
      {
        name: "Madhuparka Offering",
        meaning: "Offering of honey, yogurt, and ghee honoring the groom as guest.",
        participants: "Bride's Father & Groom",
      },
      {
        name: "Hasta Melap",
        meaning: "Joining of hands bound with sanctified white cord over Agni.",
        participants: "Couple & Parents",
      },
      {
        name: "Char Mangal Pheras",
        meaning: "Four rounds symbolizing Dharma, Artha, Kama, and Moksha.",
        participants: "Couple",
      },
    ],
    accentGradient: "from-amber-500 via-gold to-vermilion",
  },
  "south-indian": {
    shortName: "South Indian",
    devanagari: "ದಕ್ಷಿಣ ಭಾರತೀಯ ವೈದಿಕ ವಿವಾಹ",
    tagline: "Vedic Chanting & Mangalya Dharanam",
    shastricRoot: "Apastamba & Bodhayana Sutras",
    pheraCount: "7 Saptapadi Steps",
    signatureMoment: "Kasi Yatra, Oonjal & Taali",
    duration: "3 – 4 Hours",
    attire: "Pure Kanjeevaram silk saree with temple gold & Veshti-Angavastram",
    image: "/images/traditions/tradition-south-indian.avif",
    shloka: {
      script: "मांगल्यं तन्तुनानेन मम जीवनहेतुना । कण्ठे बध्नामि सुभगे त्वं जीव शरदः शतम् ॥",
      transliteration: "Mangalyam Tantunanena Mama Jivana Hetuna",
      meaning:
        "This sacred thread is the foundation of my life; I tie it with devotion so we may live a hundred joyful autumns.",
    },
    preWeddingCustoms: ["Vratham", "Kasi Yatra", "Oonjal (Swing)", "Pada Puja"],
    rituals: [
      {
        name: "Kasi Yatra",
        meaning: "Playful mock pilgrimage before the bride's father persuades the groom.",
        participants: "Groom & Bride's Father",
      },
      {
        name: "Oonjal (Swing Ritual)",
        meaning: "Couple seated on a decorated swing amidst joyous blessings.",
        participants: "Couple & Married Women",
      },
      {
        name: "Mangalya Dharanam",
        meaning: "Sacred tying of the Thirumangalyam with three knots.",
        participants: "Groom, Bride & Groom's Sister",
      },
      {
        name: "Saptapadi & Arundhati",
        meaning: "Seven steps followed by gazing at the Arundhati-Vasishta stars.",
        participants: "Couple",
      },
    ],
    accentGradient: "from-emerald-600 via-gold to-vermilion",
  },
};

const TRADITIONS_FAQS: Faq[] = [
  {
    id: "trad-bilingual",
    question: "Can our Acharya conduct a ceremony in English and our mother tongue?",
    answer:
      "Yes. All mantras are chanted in authentic Sanskrit, with warm live explanations in English alongside Marathi, Hindi, Gujarati, Marwari, Tamil, Telugu, or Kannada as needed.",
    category: "Traditions",
  },
  {
    id: "trad-fusion",
    question: "How do you handle inter-tradition or fusion weddings?",
    answer:
      "We prepare a custom unified blueprint before the wedding — combining each family's cherished rituals (such as Maharashtrian Antarpat with North Indian Saat Phera, or South Indian Oonjal with Gujarati Hastamelap) smoothly within one Shubh Muhurat.",
    category: "Traditions",
  },
  {
    id: "trad-samagri",
    question: "Do regional rituals require different samagri items?",
    answer:
      "Yes. For example, Maharashtrian weddings require Antarpat silk and Mundavalya, while South Indian ceremonies use specific Koorai/Mangalyam items. Our Acharya team provides a tailored regional checklist and brings all core havan samagri.",
    category: "Traditions",
  },
];

export default function TraditionsListingPage() {
  const rawTraditions = getAllTraditions();
  const orderedSlugs = [
    "maharashtrian",
    "north-indian",
    "marwari",
    "gujarati",
    "south-indian",
  ];

  const enrichedTraditions: TraditionRichItem[] = orderedSlugs.map((slug) => {
    const raw = rawTraditions.find((t) => t.slug === slug);
    const meta = TRADITION_META[slug];
    return {
      slug,
      name: raw?.name || `${meta.shortName} Wedding Traditions`,
      region: raw?.region || meta.shastricRoot,
      languages: raw?.languages || ["Sanskrit", "Hindi", "English"],
      overview: raw?.overview || meta.tagline,
      ...meta,
    };
  });

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Traditions" },
  ];

  const breadcrumbsJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Traditions", url: "/traditions" },
  ]);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Regional Vedic Wedding Traditions in India",
    numberOfItems: enrichedTraditions.length,
    itemListElement: enrichedTraditions.map((t, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: t.name,
      url: `${siteConfig.domain}/traditions/${t.slug}`,
    })),
  };

  const faqJsonLd = buildFaqPageJsonLd(TRADITIONS_FAQS);

  const faqAccordion = TRADITIONS_FAQS.map((f) => ({
    id: f.id,
    title: f.question,
    content: f.answer,
  }));

  return (
    <>
      <JsonLd data={[breadcrumbsJsonLd, itemListJsonLd, faqJsonLd]} />

      {/* Breadcrumb Bar */}
      <div className="bg-[#FAF6EE]/80 backdrop-blur-xs py-3.5 border-b border-[#E2D5BE]/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      {/* Outer bg-transparent so SiteBackdrop Sacred Image Shines Through */}
      <div className="bg-transparent relative">
        <TraditionsInteractiveExperience traditions={enrichedTraditions} />

        {/* Regional & Fusion Family Reviews */}
        <section className="py-10">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <CeremonyReviewsSection
              slug="wedding-ceremony"
              ceremonyTitle="Regional & Fusion Traditions"
            />
          </div>
        </section>

        {/* Traditions FAQs */}
        <section className="py-12">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 rounded-3xl bg-[#FFFDF8]/92 backdrop-blur-sm border border-[#DFD2BC] p-6 sm:p-10 shadow-sm">
            <div className="text-center mb-8">
              <OrnamentDivider variant="lotus-diya" className="mb-3" />
              <h2 className="font-heading font-normal text-3xl text-charcoal mt-2 mb-2">
                Tradition &amp; Fusion Questions
              </h2>
              <p className="text-ink-muted text-sm font-body">
                Answers on bilingual commentary, regional samagri, and blending two lineages.
              </p>
            </div>
            <Accordion
              items={faqAccordion}
              defaultOpenId={faqAccordion[0]?.id}
            />
          </div>
        </section>

        <CtaBlock
          eyebrow="REGIONAL CEREMONY CONCIERGE"
          heading="Curate Your Ancestral"
          headingAccent="Vivah Sanskar"
          subheading="Share your family's regional traditions, wedding date, and destination city to receive an authentic shastric plan and Acharya reservation."
          context="Traditions Hub"
        />
      </div>
    </>
  );
}
