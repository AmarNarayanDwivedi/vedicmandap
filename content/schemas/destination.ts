import { z } from "zod";
import { seoSchema, imageSchema } from "./shared";

export const popularVenueSchema = z.object({
  name: z.string(),
  area: z.string(),
  type: z.string(),
  havanNotes: z.string(),
});

export const longFormSectionSchema = z.object({
  eyebrow: z.string(),
  heading: z.string(),
  paragraphs: z.array(z.string()).min(1),
});

export const localFaqSchema = z.object({
  id: z.string(),
  question: z.string(),
  answer: z.string(),
});

export const localReviewSchema = z.object({
  initials: z.string(),
  name: z.string(),
  location: z.string(),
  title: z.string(),
  quote: z.string(),
  date: z.string(),
  rating: z.number().min(1).max(5).optional(),
  serviceType: z.string().optional(),
  language: z.string().optional(),
  verified: z.boolean().optional(),
});

export const destinationSchema = z.object({
  slug: z.string(),
  name: z.string(),
  state: z.string(),
  heroSubtitle: z.string().optional(),
  overview: z.string(),
  whyVedicWeddingsHere: z.string(),
  localitiesServed: z.array(z.string()).optional(),
  popularVenues: z.array(popularVenueSchema).optional(),
  longFormSections: z.array(longFormSectionSchema).optional(),
  localFaqs: z.array(localFaqSchema).optional(),
  localReviews: z.array(localReviewSchema).optional(),
  logistics: z.object({
    travel: z.string(),
    season: z.string(),
    permissions: z.string(),
  }),
  seasonNotes: z.string(),
  traditionsCommonHere: z.array(z.string()),
  languagesAvailable: z.array(z.string()),
  acharyaSlugs: z.array(z.string()),
  ceremonySlugs: z.array(z.string()),
  faqIds: z.array(z.string()),
  nearbyCitySlugs: z.array(z.string()).max(4),
  heroImage: imageSchema,
  seo: seoSchema,
  indexable: z.boolean(),
  placeholder: z.boolean().default(false),
  reviewedAt: z.string().optional(),
});

export type Destination = z.infer<typeof destinationSchema>;
