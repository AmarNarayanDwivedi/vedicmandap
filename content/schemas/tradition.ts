import { z } from "zod";
import { seoSchema, imageSchema } from "./shared";

export const ritualDetailSchema = z.object({
  name: z.string(),
  sanskritName: z.string().optional(),
  phase: z.enum(["Pre-Wedding", "Wedding Day", "Post-Wedding"]),
  whoParticipates: z.string(),
  description: z.string(),
  materials: z.array(z.string()).optional(),
  significance: z.string(),
  regionalVariation: z.string().optional(),
});

export const traditionFaqSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

export const traditionAttireSchema = z.object({
  bride: z.object({
    garment: z.string(),
    fabrics: z.string(),
    jewellery: z.string(),
    significance: z.string(),
  }),
  groom: z.object({
    garment: z.string(),
    fabrics: z.string(),
    accessories: z.string(),
    significance: z.string(),
  }),
});

export const traditionPlanningGuideSchema = z.object({
  muhuratConsiderations: z.string(),
  durationEstimate: z.string(),
  samagriChecklist: z.array(z.string()),
  acharyaRequirements: z.string(),
  nriDestinationNotes: z.string().optional(),
});

export const traditionSchema = z.object({
  slug: z.string(),
  name: z.string(),
  devanagari: z.string().optional(),
  region: z.string(),
  shastricRoot: z.string().optional(),
  quickAnswer: z.string().optional(),
  overview: z.string(),
  historicalBackground: z.string().optional(),
  keyRituals: z.array(z.string()),
  ritualDetails: z.array(ritualDetailSchema).optional(),
  attireDetails: traditionAttireSchema.optional(),
  planningGuide: traditionPlanningGuideSchema.optional(),
  faqs: z.array(traditionFaqSchema).optional(),
  relatedServices: z.array(z.string()).optional(),
  languages: z.array(z.string()),
  acharyaSlugs: z.array(z.string()),
  notes: z.string().optional(),
  image: imageSchema,
  seo: seoSchema,
  indexable: z.boolean(),
  placeholder: z.boolean().default(false),
});

export type RitualDetail = z.infer<typeof ritualDetailSchema>;
export type TraditionFaq = z.infer<typeof traditionFaqSchema>;
export type TraditionAttire = z.infer<typeof traditionAttireSchema>;
export type TraditionPlanningGuide = z.infer<typeof traditionPlanningGuideSchema>;
export type Tradition = z.infer<typeof traditionSchema>;
