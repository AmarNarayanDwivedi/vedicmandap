import { z } from "zod";

export const venueSchema = z.object({
  slug: z.string(),
  name: z.string(),
  citySlug: z.string(),
  area: z.string(),
  venueType: z.enum(["resort", "lawn", "banquet", "heritage", "temple", "beach", "farmhouse", "other"]),
  overview: z.string(),
  capacity: z.object({
    min: z.union([z.number(), z.literal("unknown")]),
    max: z.union([z.number(), z.literal("unknown")]),
  }),
  ceremonyRules: z.object({
    havanAllowed: z.union([z.boolean(), z.literal("unknown")]),
    fireRestrictions: z.union([z.string(), z.literal("unknown")]),
    soundCutoffTime: z.union([z.string(), z.literal("unknown")]),
    timingRestrictions: z.union([z.string(), z.literal("unknown")]),
    mandapOptions: z.array(z.string()),
    indoorOutdoor: z.enum(["indoor", "outdoor", "both", "unknown"]),
  }),
  logistics: z.object({
    access: z.union([z.string(), z.literal("unknown")]),
    parking: z.union([z.string(), z.literal("unknown")]),
    nearestStationOrAirport: z.union([z.string(), z.literal("unknown")]),
    notes: z.union([z.string(), z.literal("unknown")]),
  }),
  ourExperience: z.object({
    ceremoniesPerformed: z.number(),
    caseStudySlugs: z.array(z.string()),
    acharyaSlugs: z.array(z.string()),
  }),
  photos: z.array(z.object({
    src: z.string(),
    alt: z.string(),
    original: z.boolean(),
    rightsConfirmed: z.boolean(),
  })),
  faqs: z.array(z.object({
    question: z.string(),
    answer: z.string(),
    source: z.enum(["our-experience", "venue-confirmed"]),
  })),
  tags: z.array(z.string()),
  verifiedAt: z.string().optional(),
  verifiedBy: z.string().optional(),
  verificationSource: z.string().optional(),
  // Computed fields: never set manually in JSON files
  qualityScore: z.number().optional(),
  tier: z.enum(["A", "B", "C"]).optional(),
  indexable: z.boolean().optional(),
  
  placeholder: z.boolean().default(false),
  seo: z.object({
    title: z.string(),
    description: z.string(),
  }).optional(),
});

export type Venue = z.infer<typeof venueSchema>;
