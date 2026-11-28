import fs from "fs";
import path from "path";

const contentDir = path.join(process.cwd(), "content");

const service = {
  slug: "wedding-ceremony",
  title: "Vedic Wedding Ceremony",
  shortTitle: "Wedding",
  directAnswer: "A traditional Vedic wedding is a beautiful, spiritually significant union...",
  summary: "Comprehensive wedding ceremony performed by our experienced Acharyas.",
  whoItIsFor: "Couples looking for an authentic and meaningful ceremony.",
  whenPerformed: "On the wedding day, typically during the auspicious muhurat.",
  whyPerformed: "To seek blessings from the divine and unite two souls.",
  ritualSequence: [
    { step: 1, name: "Ganesh Pujan", description: "Invoking Lord Ganesha" }
  ],
  duration: "3-4 hours",
  acharyaCount: "2 Acharyas",
  samagriIncluded: ["Havan Samagri", "Ghee"],
  whatsIncluded: ["All puja items except fresh flowers"],
  startingPrice: { amount: 35000, currency: "INR", note: "Starting price" },
  priceFactors: ["Location", "Number of Acharyas"],
  faqIds: ["what-is-a-vedic-wedding"],
  relatedServiceSlugs: [],
  relatedRitualSlugs: ["saptapadi"],
  relatedTraditionSlugs: ["maharashtrian"],
  acharyaSlugs: ["placeholder-acharya-1"],
  ceremonySlugs: ["placeholder-ceremony-1"],
  heroImage: { src: "/images/placeholder-hero.webp", alt: "Wedding Ceremony" },
  seo: { title: "Vedic Wedding Ceremony", description: "Authentic Vedic wedding ceremony." },
  indexable: true,
  placeholder: true
};

const tradition = {
  slug: "maharashtrian",
  name: "Maharashtrian Tradition",
  region: "Maharashtra",
  overview: "A beautiful and vibrant tradition...",
  keyRituals: ["Antarpat", "Saptapadi"],
  languages: ["Marathi", "Sanskrit"],
  acharyaSlugs: ["placeholder-acharya-1"],
  image: { src: "/images/placeholder-tradition.webp", alt: "Maharashtrian Wedding" },
  seo: { title: "Maharashtrian Wedding Traditions", description: "Learn about the Maharashtrian wedding traditions." },
  indexable: true,
  placeholder: true
};

const ritual = {
  slug: "saptapadi",
  name: "Saptapadi",
  directAnswer: "The seven steps taken around the sacred fire.",
  meaning: "It symbolizes the journey of life together.",
  whenPerformed: "During the main wedding ceremony.",
  procedure: ["Step 1...", "Step 2..."],
  preparation: ["Fire pit ready"],
  samagri: ["Ghee"],
  regionalVariations: [],
  relatedServiceSlugs: ["wedding-ceremony"],
  seo: { title: "Saptapadi Ritual", description: "The meaning of Saptapadi." },
  indexable: true,
  placeholder: true
};

const acharya = {
  slug: "placeholder-acharya-1",
  name: "Acharya Placeholder",
  photo: { src: "/images/placeholder-acharya.webp", alt: "Acharya" },
  title: "Head Priest",
  yearsOfExperience: 15,
  traditions: ["Maharashtrian"],
  languages: ["Marathi", "Hindi", "Sanskrit"],
  ceremoniesPerformed: 500,
  regionsServed: ["Pune", "Mumbai"],
  credentials: ["Vedic Scholar"],
  bio: "Experienced Acharya...",
  seo: { title: "Acharya Placeholder", description: "Profile of Acharya Placeholder." },
  indexable: true,
  placeholder: true
};

const ceremony = {
  slug: "placeholder-ceremony-1",
  title: "A Beautiful Destination Wedding in Pune",
  ceremonyType: "Wedding",
  tradition: "Maharashtrian",
  city: "Pune",
  guestProfile: "200 guests",
  requirements: "Traditional setup",
  challenge: "Outdoor setup with rain threat",
  solution: "Moved mandap to covered area smoothly",
  acharyaSlugs: ["placeholder-acharya-1"],
  gallery: [{ src: "/images/placeholder-ceremony.webp", alt: "Ceremony" }],
  outcome: "A beautiful ceremony completed on time.",
  date: "2023-12-15",
  indexable: true,
  placeholder: true
};

const destination = {
  slug: "pune",
  name: "Pune",
  state: "Maharashtra",
  overview: "Pune is a cultural hub perfect for traditional weddings.",
  whyVedicWeddingsHere: "Rich cultural heritage and great venues.",
  logistics: {
    travel: "Well connected by air and road.",
    season: "Winter is the best time.",
    permissions: "Usually handled by venues."
  },
  seasonNotes: "November to February is peak season.",
  traditionsCommonHere: ["maharashtrian"],
  languagesAvailable: ["Marathi", "Hindi"],
  acharyaSlugs: ["placeholder-acharya-1"],
  ceremonySlugs: ["placeholder-ceremony-1"],
  faqIds: [],
  nearbyCitySlugs: [],
  heroImage: { src: "/images/placeholder-destination.webp", alt: "Pune" },
  seo: { title: "Vedic Weddings in Pune", description: "Plan your Vedic wedding in Pune." },
  indexable: true,
  placeholder: true
};

const venue1 = {
  slug: "placeholder-venue-1",
  name: "Placeholder Venue 1",
  citySlug: "pune",
  area: "Baner",
  venueType: "resort",
  overview: "A beautiful resort in Baner.",
  capacity: { min: 100, max: 500 },
  ceremonyRules: {
    havanAllowed: true,
    fireRestrictions: "Small fire only",
    soundCutoffTime: "10 PM",
    timingRestrictions: "unknown",
    mandapOptions: ["Lawn", "Banquet"],
    indoorOutdoor: "both"
  },
  logistics: {
    access: "Easy access from highway",
    parking: "Valet available",
    nearestStationOrAirport: "Pune Airport",
    notes: "unknown"
  },
  ourExperience: {
    ceremoniesPerformed: 3,
    caseStudySlugs: ["placeholder-ceremony-1"],
    acharyaSlugs: ["placeholder-acharya-1"]
  },
  photos: [{ src: "/images/placeholder-venue.webp", alt: "Venue", original: true, rightsConfirmed: true }, { src: "/images/placeholder-venue2.webp", alt: "Venue2", original: true, rightsConfirmed: true }, { src: "/images/placeholder-venue3.webp", alt: "Venue3", original: true, rightsConfirmed: true }],
  faqs: [],
  tags: ["Baner", "Resort"],
  placeholder: true
};

const venue2 = {
  ...venue1,
  slug: "placeholder-venue-2",
  name: "Placeholder Venue 2",
  ourExperience: {
    ceremoniesPerformed: 0,
    caseStudySlugs: [],
    acharyaSlugs: []
  },
  ceremonyRules: {
    havanAllowed: "unknown",
    fireRestrictions: "unknown",
    soundCutoffTime: "unknown",
    timingRestrictions: "unknown",
    mandapOptions: [],
    indoorOutdoor: "unknown"
  }
};

const venue3 = {
  ...venue2,
  slug: "placeholder-venue-3",
  name: "Placeholder Venue 3",
  photos: []
};

fs.writeFileSync(path.join(contentDir, "services", "wedding-ceremony.json"), JSON.stringify(service, null, 2));
fs.writeFileSync(path.join(contentDir, "traditions", "maharashtrian.json"), JSON.stringify(tradition, null, 2));
fs.writeFileSync(path.join(contentDir, "rituals", "saptapadi.json"), JSON.stringify(ritual, null, 2));
fs.writeFileSync(path.join(contentDir, "acharyas", "placeholder-acharya-1.json"), JSON.stringify(acharya, null, 2));
fs.writeFileSync(path.join(contentDir, "ceremonies", "placeholder-ceremony-1.json"), JSON.stringify(ceremony, null, 2));
fs.writeFileSync(path.join(contentDir, "destinations", "pune.json"), JSON.stringify(destination, null, 2));
fs.writeFileSync(path.join(contentDir, "venues", "pune", "placeholder-venue-1.json"), JSON.stringify(venue1, null, 2));
fs.writeFileSync(path.join(contentDir, "venues", "pune", "placeholder-venue-2.json"), JSON.stringify(venue2, null, 2));
fs.writeFileSync(path.join(contentDir, "venues", "pune", "placeholder-venue-3.json"), JSON.stringify(venue3, null, 2));

console.log("Placeholders generated!");
