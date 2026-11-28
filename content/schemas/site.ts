import { z } from "zod";
import { seoSchema } from "./shared";

export const siteConfigSchema = z.object({
  brandName: z.string().min(1, "brandName is required"),
  domain: z.string().min(1, "domain is required"),
  whatsappNumber: z.string().min(1, "whatsappNumber is required"),
  phone: z.string().optional(),
  email: z.string().optional(),
  baseCity: z.string().min(1, "baseCity is required"),
  analyticsId: z.string().optional(),
  nav: z.array(z.object({
    label: z.string(),
    href: z.string(),
  })),
  footer: z.object({
    columns: z.array(z.object({
      heading: z.string(),
      links: z.array(z.object({
        label: z.string(),
        href: z.string(),
      }))
    }))
  }),
  social: z.array(z.object({
    platform: z.string(),
    url: z.string(),
  })),
  defaultSeo: seoSchema,
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;
