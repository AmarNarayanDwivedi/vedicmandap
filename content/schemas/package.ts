import { z } from "zod";
import { priceSchema } from "./shared";

export const packageSchema = z.object({
  id: z.string(),
  name: z.string(),
  bestFor: z.string(),
  startingPrice: priceSchema,
  priceVerified: z.boolean().default(false).optional(),
  included: z.array(z.string()),
  optionalAddOns: z.array(z.string()),
  notes: z.string(),
  numberOfAcharyas: z.string().optional(),
  samagriScope: z.string().optional(),
  muhuratScope: z.string().optional(),
  duration: z.string().optional(),
  ritualHighlights: z.array(z.string()).optional(),
  languages: z.array(z.string()).optional(),
  dossierIncluded: z.boolean().optional(),
});

export const packagesFileSchema = z.object({
  disclaimer: z.string(),
  packages: z.array(packageSchema),
});

export type Package = z.infer<typeof packageSchema>;
export type PackagesFile = z.infer<typeof packagesFileSchema>;
