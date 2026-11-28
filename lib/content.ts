import fs from "fs";
import path from "path";
import { z } from "zod";
import * as schemas from "../content/schemas";

const contentDir = path.join(process.cwd(), "content");

function readJsonFile<T>(filePath: string, schema: z.ZodType<T>): T {
  try {
    const fileContent = fs.readFileSync(filePath, "utf8");
    const jsonData = JSON.parse(fileContent);
    const result = schema.safeParse(jsonData);
    
    if (!result.success) {
      console.error(`Validation error in ${filePath}:`);
      result.error.issues.forEach(err => {
        console.error(`  - Field: ${err.path.join('.')}: ${err.message}`);
      });
      throw new Error(`Content validation failed for ${filePath}`);
    }
    
    return result.data;
  } catch (error) {
    console.error(`Error reading or parsing ${filePath}:`, error);
    throw error;
  }
}

function readAllJsonFiles<T>(dirPath: string, schema: z.ZodType<T>): T[] {
  if (!fs.existsSync(dirPath)) return [];
  
  const files = fs.readdirSync(dirPath).filter(file => file.endsWith(".json"));
  return files.map(file => readJsonFile(path.join(dirPath, file), schema));
}

// Loaders
export function getSiteConfig(): schemas.SiteConfig {
  return readJsonFile(path.join(contentDir, "site.json"), schemas.siteConfigSchema);
}

export function getAllServices(): schemas.Service[] {
  return readAllJsonFiles(path.join(contentDir, "services"), schemas.serviceSchema);
}

export function getAllTraditions(): schemas.Tradition[] {
  return readAllJsonFiles(path.join(contentDir, "traditions"), schemas.traditionSchema);
}

export function getAllRituals(): schemas.Ritual[] {
  return readAllJsonFiles(path.join(contentDir, "rituals"), schemas.ritualSchema);
}

export function getAllAcharyas(): schemas.Acharya[] {
  return readAllJsonFiles(path.join(contentDir, "acharyas"), schemas.acharyaSchema);
}

export function getAllCeremonies(): schemas.Ceremony[] {
  return readAllJsonFiles(path.join(contentDir, "ceremonies"), schemas.ceremonySchema);
}

export function getAllDestinations(): schemas.Destination[] {
  return readAllJsonFiles(path.join(contentDir, "destinations"), schemas.destinationSchema);
}

export function getAllVenues(): schemas.Venue[] {
  const venuesDir = path.join(contentDir, "venues");
  if (!fs.existsSync(venuesDir)) return [];
  
  const cities = fs.readdirSync(venuesDir).filter(f => fs.statSync(path.join(venuesDir, f)).isDirectory());
  const allVenues: schemas.Venue[] = [];
  
  for (const city of cities) {
    const cityDir = path.join(venuesDir, city);
    const files = fs.readdirSync(cityDir).filter(file => file.endsWith(".json"));
    
    for (const file of files) {
      allVenues.push(readJsonFile(path.join(cityDir, file), schemas.venueSchema));
    }
  }
  
  return allVenues;
}

export function getPackages(): schemas.PackagesFile {
  return readJsonFile(path.join(contentDir, "packages.json"), schemas.packagesFileSchema);
}

export function getFaqs(): schemas.FaqsFile {
  return readJsonFile(path.join(contentDir, "faqs.json"), schemas.faqsFileSchema);
}

// Single getters
export function getServiceBySlug(slug: string): schemas.Service | undefined {
  return getAllServices().find(s => s.slug === slug);
}

export function getTraditionBySlug(slug: string): schemas.Tradition | undefined {
  return getAllTraditions().find(t => t.slug === slug);
}

export function getRitualBySlug(slug: string): schemas.Ritual | undefined {
  return getAllRituals().find(r => r.slug === slug);
}

export function getAcharyaBySlug(slug: string): schemas.Acharya | undefined {
  return getAllAcharyas().find(a => a.slug === slug);
}

export function getCeremonyBySlug(slug: string): schemas.Ceremony | undefined {
  return getAllCeremonies().find(c => c.slug === slug);
}

export function getDestinationBySlug(slug: string): schemas.Destination | undefined {
  return getAllDestinations().find(d => d.slug === slug);
}

export function getLocationEditorialContent(slug: string): any | undefined {
  const locPath = path.join(contentDir, "locations", `${slug}.json`);
  if (fs.existsSync(locPath)) {
    try {
      return JSON.parse(fs.readFileSync(locPath, "utf-8"));
    } catch {
      return undefined;
    }
  }
  return undefined;
}

export function getLocationPoojaContent(
  poojaSlug: string,
  citySlug: string
): schemas.LocationPoojaContent | undefined {
  const filePath = path.join(contentDir, "location-poojas", poojaSlug, `${citySlug}.json`);
  if (fs.existsSync(filePath)) {
    return readJsonFile(filePath, schemas.locationPoojaContentSchema);
  }
  return undefined;
}

export function getVenueBySlug(slug: string): schemas.Venue | undefined {
  return getAllVenues().find(v => v.slug === slug);
}

export function getFaqsByIds(ids: string[]): schemas.Faq[] {
  const allFaqs = getFaqs().faqs;
  return ids.map(id => allFaqs.find(f => f.id === id)).filter((f): f is schemas.Faq => f !== undefined);
}

export function getVenuesByCity(citySlug: string): schemas.Venue[] {
  return getAllVenues().filter((v) => v.citySlug === citySlug);
}

export interface VenueScoreData {
  score: number;
  tier: "A" | "B" | "C";
  indexable: boolean;
  missingForTierA: string[];
}

export function getVenueScoresMap(): Record<string, VenueScoreData> {
  const scoresPath = path.join(process.cwd(), "reports", "venue-scores.json");
  if (fs.existsSync(scoresPath)) {
    try {
      return JSON.parse(fs.readFileSync(scoresPath, "utf-8"));
    } catch {
      return {};
    }
  }
  return {};
}

export function getVenueScore(slug: string): VenueScoreData | undefined {
  const map = getVenueScoresMap();
  return map[slug];
}

export function getTierAVenues(): schemas.Venue[] {
  const map = getVenueScoresMap();
  return getAllVenues().filter((v) => {
    const scoreData = map[v.slug];
    return scoreData?.tier === "A";
  });
}

export function getRelatedVenues(currentVenue: schemas.Venue, limit: number = 4): schemas.Venue[] {
  const allCityVenues = getVenuesByCity(currentVenue.citySlug).filter(
    (v) => v.slug !== currentVenue.slug
  );
  const currentTags = new Set(currentVenue.tags || []);

  const scored = allCityVenues.map((v) => {
    let matchCount = 0;
    for (const tag of v.tags || []) {
      if (currentTags.has(tag)) matchCount++;
    }
    return { venue: v, matchCount };
  });

  scored.sort((a, b) => b.matchCount - a.matchCount);
  return scored.slice(0, limit).map((s) => s.venue);
}

export interface GuideItem {
  metadata: schemas.Guide;
  content: string;
}

export function getAllGuides(): GuideItem[] {
  const guidesDir = path.join(contentDir, "guides");
  if (!fs.existsSync(guidesDir)) return [];

  const files = fs.readdirSync(guidesDir).filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
  const guides: GuideItem[] = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(guidesDir, file), "utf-8");
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!match) continue;

    const frontmatterText = match[1];
    const content = match[2];

    const metaObj: Record<string, unknown> = {};
    for (const line of frontmatterText.split("\n")) {
      const idx = line.indexOf(":");
      if (idx !== -1) {
        const key = line.slice(0, idx).trim();
        let val = line.slice(idx + 1).trim();
        if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
        if (val === "true") metaObj[key] = true;
        else if (val === "false") metaObj[key] = false;
        else if (val.startsWith("[") && val.endsWith("]")) {
          metaObj[key] = val.slice(1, -1).split(",").map(s => s.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
        } else {
          metaObj[key] = val;
        }
      }
    }

    const parsed = schemas.guideSchema.safeParse(metaObj);
    if (parsed.success) {
      guides.push({ metadata: parsed.data, content });
    }
  }

  return guides;
}

export function getGuideBySlug(slug: string): GuideItem | undefined {
  return getAllGuides().find((g) => g.metadata.slug === slug);
}
