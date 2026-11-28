import { z } from "zod";
import { seoSchema } from "./shared";

export const ritualSchema = z.object({
  slug: z.string(),
  name: z.string(),
  directAnswer: z.string(),
  meaning: z.string(),
  whenPerformed: z.string(),
  procedure: z.array(z.string()),
  preparation: z.array(z.string()),
  samagri: z.array(z.string()),
  source: z.object({
    type: z.string(),
    reference: z.string(),
    note: z.string(),
  }).optional(),
  regionalVariations: z.array(z.object({
    region: z.string(),
    description: z.string(),
  })),
  relatedServiceSlugs: z.array(z.string()),
  seo: seoSchema,
  indexable: z.boolean(),
  placeholder: z.boolean().default(false),
});

export type Ritual = z.infer<typeof ritualSchema>;
