import { MetadataRoute } from "next";
import siteConfig from "@/content/site.json";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/styleguide", "/styleguide/"],
    },
    sitemap: `${siteConfig.domain}/sitemap.xml`,
  };
}
