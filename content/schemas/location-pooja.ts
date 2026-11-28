import { z } from "zod";
import { seoSchema } from "./shared";
import {
  popularVenueSchema,
  longFormSectionSchema,
  localFaqSchema,
  localReviewSchema,
} from "./destination";

export const samagriComparisonSchema = z.object({
  panditBrings: z.array(z.string()).min(3),
  familyArranges: z.array(z.string()).min(3),
});

export const locationPoojaContentSchema = z.object({
  citySlug: z.string(),
  poojaSlug: z.string(),
  heroSubtitle: z.string(),
  directAnswer: z.string(),
  overview: z.string(),
  localContext: z.string(),
  alsoKnownAs: z.string(),
  popularZones: z.array(popularVenueSchema).min(2),
  samagriComparison: samagriComparisonSchema,
  longFormSections: z.array(longFormSectionSchema).min(5),
  localReviews: z.array(localReviewSchema).min(3),
  localFaqs: z.array(localFaqSchema).min(5),
  logistics: z.object({
    travel: z.string(),
    season: z.string(),
    permissions: z.string(),
  }),
  seasonNotes: z.string(),
  languagesAvailable: z.array(z.string()).min(2),
  seo: seoSchema,
  reviewedAt: z.string(),
});

export type LocationPoojaContent = z.infer<typeof locationPoojaContentSchema>;
