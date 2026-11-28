import type { Metadata } from "next";
import siteConfig from "@/content/site.json";
import type { Service, Acharya, Venue, Faq } from "@/content/schemas";

export function buildCanonicalUrl(pathname: string): string {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${siteConfig.domain}${cleanPath}`;
}

export function constructMetadata({
  title,
  description,
  pathname,
  image = "/images/og-default.jpg",
  noindex = false,
}: {
  title: string;
  description: string;
  pathname: string;
  image?: string;
  noindex?: boolean;
}): Metadata {
  const canonical = buildCanonicalUrl(pathname);
  const imageUrl = image.startsWith("http") ? image : `${siteConfig.domain}${image.startsWith("/") ? image : `/${image}`}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.brandName,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: noindex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
        },
  };
}

// JSON-LD Generators
export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    url: siteConfig.domain,
    description: siteConfig.defaultSeo.description,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phone || `+${siteConfig.whatsappNumber}`,
      contactType: "customer service",
      availableLanguage: ["English", "Hindi", "Marathi"],
    },
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.brandName,
    url: siteConfig.domain,
  };
}

export function buildBreadcrumbListJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${siteConfig.domain}${item.url}`,
    })),
  };
}

export function buildServiceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.domain,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    offers: service.startingPrice
      ? {
          "@type": "Offer",
          price: service.startingPrice.amount,
          priceCurrency: service.startingPrice.currency,
          description: service.startingPrice.note,
        }
      : undefined,
  };
}

export function buildPersonJsonLd(acharya: Acharya) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: acharya.name,
    jobTitle: acharya.title,
    description: acharya.bio,
    worksFor: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.domain,
    },
    knowsLanguage: acharya.languages,
  };
}

export function buildVenueJsonLd(venue: Venue) {
  return {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: venue.name,
    description: venue.overview,
    address: {
      "@type": "PostalAddress",
      addressLocality: venue.area,
      addressRegion: venue.citySlug,
      addressCountry: "IN",
    },
    maximumAttendeeCapacity: venue.capacity.max,
  };
}

export function buildFaqPageJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
