import { z } from "zod";
import { seoSchema, imageSchema } from "./shared";

export const acharyaSchema = z.object({
  slug: z.string(),
  name: z.string(),
  photo: imageSchema,
  title: z.string(),
  yearsOfExperience: z.number(),
  traditions: z.array(z.string()),
  languages: z.array(z.string()),
  ceremoniesPerformed: z.number(),
  regionsServed: z.array(z.string()),
  credentials: z.array(z.string()),
  bio: z.string(),
  seo: seoSchema,
  indexable: z.boolean(),
  placeholder: z.boolean().default(false),
  statsVerified: z.boolean().default(false).optional(),
});

export type Acharya = z.infer<typeof acharyaSchema>;
