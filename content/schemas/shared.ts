import { z } from "zod";

export const seoSchema = z.object({
  title: z.string().min(1, "SEO title is required"),
  description: z.string().min(1, "SEO description is required"),
  ogImage: z.string().optional(),
});

export const imageSchema = z.object({
  src: z.string().min(1, "Image src is required"),
  alt: z.string().min(1, "Image alt is required"),
  aiGenerated: z.boolean().optional(),
  placeholder: z.boolean().optional(),
  focalPoint: z.string().optional(),
});

export const priceSchema = z.object({
  amount: z.number(),
  currency: z.literal("INR").default("INR"),
  note: z.string(),
});
