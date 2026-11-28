import { z } from "zod";

export const faqSchema = z.object({
  id: z.string(),
  question: z.string(),
  answer: z.string(),
  category: z.string(),
});

export const faqsFileSchema = z.object({
  categories: z.array(z.string()),
  faqs: z.array(faqSchema),
});

export type Faq = z.infer<typeof faqSchema>;
export type FaqsFile = z.infer<typeof faqsFileSchema>;
