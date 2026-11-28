import { z } from "zod";
import { seoSchema, imageSchema, priceSchema } from "./shared";

export const serviceSchema = z.object({
  slug: z.string(),
  title: z.string(),
  shortTitle: z.string(),
  directAnswer: z.string().min(1, "Direct answer is required"),
  summary: z.string(),
  whoItIsFor: z.string(),
  whenPerformed: z.string(),
  whyPerformed: z.string(),
  ritualSequence: z.array(z.object({
    step: z.number(),
    name: z.string(),
    description: z.string(),
    duration: z.string().optional(),
  })),
  duration: z.string(),
  acharyaCount: z.string(),
  samagriIncluded: z.array(z.string()),
  whatsIncluded: z.array(z.string()),
  startingPrice: priceSchema,
  priceFactors: z.array(z.string()),
  faqIds: z.array(z.string()),
  relatedServiceSlugs: z.array(z.string()),
  relatedRitualSlugs: z.array(z.string()),
  relatedTraditionSlugs: z.array(z.string()),
  acharyaSlugs: z.array(z.string()),
  ceremonySlugs: z.array(z.string()),
  heroImage: imageSchema,
  seo: seoSchema,
  alsoKnownAs: z.string().optional(),
  longFormSections: z.array(z.object({
    eyebrow: z.string(),
    heading: z.string(),
    paragraphs: z.array(z.string()).min(1),
  })).optional(),
  extendedFaqs: z.array(z.object({
    id: z.string(),
    question: z.string(),
    answer: z.string(),
  })).optional(),
  indexable: z.boolean(),
  placeholder: z.boolean().default(false),
  reviewedAt: z.string().optional(),
});

export type Service = z.infer<typeof serviceSchema>;
