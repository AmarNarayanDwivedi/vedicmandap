import { MetadataRoute } from "next";
import siteConfig from "@/content/site.json";
import {
  getAllServices,
  getAllTraditions,
  getAllAcharyas,
  getAllCeremonies,
  getAllDestinations,
  getVenuesByCity,
  getVenueScoresMap,
} from "@/lib/content";
import { getAllLocationPoojas } from "@/lib/location-poojas";

export const dynamic = "force-static";

// Define segment generation for sitemap index
export async function generateSitemaps() {
  const destinations = getAllDestinations();
  return [
    { id: 0 }, // Core pages
    ...destinations.map((_, idx) => ({ id: idx + 1 })), // 1 per city
  ];
}

export default async function sitemap({
  id,
}: {
  id?: Promise<string | number> | string | number;
} = {}): Promise<MetadataRoute.Sitemap> {
  const rawId = id && typeof id === "object" && "then" in id ? await id : id;
  const resolvedId = rawId !== undefined ? Number(rawId) : 0;
  const baseUrl = siteConfig.domain;
  const destinations = getAllDestinations();
  const scoresMap = getVenueScoresMap();

  // Segment 0: Core pages
  if (resolvedId === 0) {
    const coreRoutes: MetadataRoute.Sitemap = [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 1.0,
      },
      {
        url: `${baseUrl}/weddings`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.9,
      },
      {
        url: `${baseUrl}/traditions`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
      },
      {
        url: `${baseUrl}/location`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: `${baseUrl}/packages`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
      },
      {
        url: `${baseUrl}/acharyas`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      },
      {
        url: `${baseUrl}/ceremonies`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      },
      {
        url: `${baseUrl}/nri`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      },
      {
        url: `${baseUrl}/guides`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
      },
      {
        url: `${baseUrl}/about`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.5,
      },
      {
        url: `${baseUrl}/faq`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.5,
      },
      {
        url: `${baseUrl}/contact`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      },
    ];

    // Only non-placeholder and indexable services, traditions, rituals, acharyas, ceremonies
    getAllServices()
      .filter((s) => s.indexable && !s.placeholder)
      .forEach((s) => {
        coreRoutes.push({
          url: `${baseUrl}/weddings/${s.slug}`,
          lastModified: s.reviewedAt ? new Date(s.reviewedAt) : new Date(),
          changeFrequency: "weekly",
          priority: 0.9,
        });
      });

    getAllTraditions()
      .filter((t) => t.indexable && !t.placeholder)
      .forEach((t) => {
        coreRoutes.push({
          url: `${baseUrl}/traditions/${t.slug}`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.8,
        });
      });

    getAllAcharyas()
      .filter((a) => a.indexable && !a.placeholder)
      .forEach((a) => {
        coreRoutes.push({
          url: `${baseUrl}/acharyas/${a.slug}`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.7,
        });
      });

    getAllCeremonies()
      .filter((c) => c.indexable && !c.placeholder)
      .forEach((c) => {
        coreRoutes.push({
          url: `${baseUrl}/ceremonies/${c.slug}`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.7,
        });
      });

    return coreRoutes;
  }

  // Segment 1..n: Specific City Hub + Tier A venues
  const cityIndex = resolvedId - 1;
  const destination = destinations[cityIndex];
  if (!destination) return [];

  const cityRoutes: MetadataRoute.Sitemap = [];

  // City hub page + city pooja pages (only if indexable and not placeholder)
  if (destination.indexable && !destination.placeholder) {
    cityRoutes.push({
      url: `${baseUrl}/destinations/${destination.slug}`,
      lastModified: destination.reviewedAt ? new Date(destination.reviewedAt) : new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    });

    for (const pooja of getAllLocationPoojas()) {
      cityRoutes.push({
        url: `${baseUrl}/destinations/${destination.slug}/poojas/${pooja.slug}`,
        lastModified: destination.reviewedAt ? new Date(destination.reviewedAt) : new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  // Tier A venues in this city
  const cityVenues = getVenuesByCity(destination.slug);
  for (const venue of cityVenues) {
    const score = scoresMap[venue.slug];
    // Venue gate: ONLY Tier A and NOT placeholder and indexable
    if (score?.tier === "A" && !venue.placeholder && score.indexable) {
      cityRoutes.push({
        url: `${baseUrl}/destinations/${destination.slug}/${venue.slug}`,
        lastModified: venue.verifiedAt ? new Date(venue.verifiedAt) : new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  return cityRoutes;
}
