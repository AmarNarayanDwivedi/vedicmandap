import { z } from "zod";

export const guideSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  directAnswer: z.string(),
  category: z.string(),
  publishedAt: z.string(),
  updatedAt: z.string().optional(),
  reviewedAt: z.string().optional(),
  relatedSlugs: z.array(z.string()),
  indexable: z.boolean(),
  placeholder: z.boolean().default(false),
});

export type Guide = z.infer<typeof guideSchema>;
