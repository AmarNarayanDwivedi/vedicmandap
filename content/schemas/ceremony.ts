import { z } from "zod";
import { imageSchema } from "./shared";

export const ceremonySchema = z.object({
  slug: z.string(),
  title: z.string(),
  ceremonyType: z.string(),
  tradition: z.string(),
  city: z.string(),
  venue: z.string().optional(),
  guestProfile: z.string(),
  requirements: z.string(),
  challenge: z.string(),
  solution: z.string(),
  acharyaSlugs: z.array(z.string()),
  gallery: z.array(imageSchema),
  outcome: z.string(),
  clientFeedback: z.string().optional(),
  date: z.string(),
  indexable: z.boolean(),
  placeholder: z.boolean().default(false),
});

export type Ceremony = z.infer<typeof ceremonySchema>;
