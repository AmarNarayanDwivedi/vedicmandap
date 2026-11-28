import fs from "fs";
import path from "path";

interface VenueData {
  slug: string;
  name: string;
  citySlug: string;
  overview?: string;
  capacity?: { min?: number; max?: number };
  ceremonyRules?: {
    havanAllowed?: boolean | "unknown";
    fireRestrictions?: string;
    soundCutoffTime?: string;
    timingRestrictions?: string;
    mandapOptions?: string[];
    indoorOutdoor?: string;
  };
  logistics?: {
    access?: string;
    parking?: string;
    nearestStationOrAirport?: string;
    notes?: string;
  };
  ourExperience?: {
    ceremoniesPerformed?: number;
    caseStudySlugs?: string[];
    acharyaSlugs?: string[];
  };
  photos?: Array<{
    src: string;
    alt: string;
    original?: boolean;
    rightsConfirmed?: boolean;
  }>;
  faqs?: Array<{
    question: string;
    answer: string;
    source?: "our-experience" | "venue-confirmed";
  }>;
  verifiedAt?: string;
  verifiedBy?: string;
  verificationSource?: string;
  placeholder?: boolean;
  qualityScore?: number;
  tier?: "A" | "B" | "C";
  indexable?: boolean;
}

export interface VenueScoreResult {
  slug: string;
  name: string;
  citySlug: string;
  score: number;
  tier: "A" | "B" | "C";
  indexable: boolean;
  breakdown: Record<string, number>;
  missingForTierA: string[];
}

function wordCount(str: string = ""): number {
  return str.trim().split(/\s+/).filter(Boolean).length;
}

function get3Shingles(text: string): Set<string> {
  const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, "").split(/\s+/).filter(Boolean);
  const shingles = new Set<string>();
  for (let i = 0; i <= words.length - 3; i++) {
    shingles.add(`${words[i]} ${words[i + 1]} ${words[i + 2]}`);
  }
  return shingles;
}

function jaccardSimilarity(setA: Set<string>, setB: Set<string>): number {
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  for (const item of setA) {
    if (setB.has(item)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

export function scoreAllVenues(): VenueScoreResult[] {
  const contentDir = path.join(process.cwd(), "content");
  const venuesDir = path.join(contentDir, "venues");
  const reportsDir = path.join(process.cwd(), "reports");

  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
  }

  if (!fs.existsSync(venuesDir)) {
    console.log("No venues directory found.");
    return [];
  }

  const cities = fs.readdirSync(venuesDir).filter((f) =>
    fs.statSync(path.join(venuesDir, f)).isDirectory()
  );

  const rawVenues: VenueData[] = [];

  for (const city of cities) {
    const cityDir = path.join(venuesDir, city);
    const files = fs.readdirSync(cityDir).filter((file) => file.endsWith(".json"));

    for (const file of files) {
      const filePath = path.join(cityDir, file);
      const raw = JSON.parse(fs.readFileSync(filePath, "utf-8"));

      // Check anti-tamper rule: cannot manually specify indexable: true, qualityScore or tier in JSON file
      if (raw.indexable === true) {
        throw new Error(
          `Security Gate Violation: Venue "${raw.slug}" in ${filePath} manually has "indexable: true". Indexability is strictly computed by the scoring script.`
        );
      }
      if (raw.qualityScore !== undefined || raw.tier !== undefined) {
        throw new Error(
          `Security Gate Violation: Venue "${raw.slug}" in ${filePath} has manually specified qualityScore or tier.`
        );
      }

      rawVenues.push(raw);
    }
  }

  // Pre-calculate shingles for duplicate-content check by city
  const cityVenuesMap: Record<string, VenueData[]> = {};
  for (const v of rawVenues) {
    cityVenuesMap[v.citySlug] = cityVenuesMap[v.citySlug] || [];
    cityVenuesMap[v.citySlug].push(v);
  }

  const results: VenueScoreResult[] = [];
  const now = new Date().getTime();
  const twelveMonthsMs = 365 * 24 * 60 * 60 * 1000;

  for (const venue of rawVenues) {
    let score = 0;
    const breakdown: Record<string, number> = {};
    const missingForTierA: string[] = [];

    // 1. Ceremonies performed (+30 if >= 3; +25 if 1-2; 0 if none)
    const ceremoniesCount = venue.ourExperience?.ceremoniesPerformed ?? 0;
    if (ceremoniesCount >= 3) {
      score += 30;
      breakdown["ceremoniesPerformed"] = 30;
    } else if (ceremoniesCount >= 1) {
      score += 25;
      breakdown["ceremoniesPerformed"] = 25;
    } else {
      breakdown["ceremoniesPerformed"] = 0;
      missingForTierA.push("No ceremonies performed at venue (+25 to +30)");
    }

    // 2. Verified ceremonyRules (+20)
    // havanAllowed is not "unknown" AND at least 2 other rules verified AND verifiedAt within last 12 months
    const rules = venue.ceremonyRules;
    const havanVerified = rules && rules.havanAllowed !== undefined && rules.havanAllowed !== "unknown";
    let otherRulesVerifiedCount = 0;
    if (rules) {
      if (rules.fireRestrictions && rules.fireRestrictions !== "unknown") otherRulesVerifiedCount++;
      if (rules.soundCutoffTime && rules.soundCutoffTime !== "unknown") otherRulesVerifiedCount++;
      if (rules.timingRestrictions && rules.timingRestrictions !== "unknown") otherRulesVerifiedCount++;
      if (rules.indoorOutdoor && rules.indoorOutdoor !== "unknown") otherRulesVerifiedCount++;
      if (rules.mandapOptions && rules.mandapOptions.length > 0) otherRulesVerifiedCount++;
    }

    const verifiedDate = venue.verifiedAt ? new Date(venue.verifiedAt).getTime() : 0;
    const isRecentlyVerified = verifiedDate > 0 && now - verifiedDate <= twelveMonthsMs;

    if (havanVerified && otherRulesVerifiedCount >= 2 && isRecentlyVerified) {
      score += 20;
      breakdown["ceremonyRules"] = 20;
    } else {
      breakdown["ceremonyRules"] = 0;
      if (!isRecentlyVerified) missingForTierA.push("Rules not verified within last 12 months");
      if (!havanVerified) missingForTierA.push("Havan fire rule unknown");
      if (otherRulesVerifiedCount < 2) missingForTierA.push("Less than 2 additional ceremony rules verified");
    }

    // 3. At least 3 original photos with rightsConfirmed = true (+15)
    const validPhotos = (venue.photos ?? []).filter((p) => p.original && p.rightsConfirmed);
    if (validPhotos.length >= 3) {
      score += 15;
      breakdown["photos"] = 15;
    } else {
      breakdown["photos"] = 0;
      missingForTierA.push(`Needs at least 3 original verified photos (currently ${validPhotos.length})`);
    }

    // 4. Verified logistics (+10)
    const log = venue.logistics;
    let logVerifiedCount = 0;
    if (log) {
      if (log.access && log.access !== "unknown") logVerifiedCount++;
      if (log.parking && log.parking !== "unknown") logVerifiedCount++;
      if (log.nearestStationOrAirport && log.nearestStationOrAirport !== "unknown") logVerifiedCount++;
    }
    if (logVerifiedCount >= 2) {
      score += 10;
      breakdown["logistics"] = 10;
    } else {
      breakdown["logistics"] = 0;
      missingForTierA.push("Logistics not verified (needs at least 2 confirmed facts)");
    }

    // 5. At least 2 real FAQs (+10)
    const realFaqs = (venue.faqs ?? []).filter(
      (f) => f.source === "our-experience" || f.source === "venue-confirmed"
    );
    if (realFaqs.length >= 2) {
      score += 10;
      breakdown["faqs"] = 10;
    } else {
      breakdown["faqs"] = 0;
      missingForTierA.push(`Needs at least 2 verified FAQs (currently ${realFaqs.length})`);
    }

    // 6. At least 1 Acharya linked (+10)
    const acharyasLinked = venue.ourExperience?.acharyaSlugs?.length ?? 0;
    if (acharyasLinked >= 1) {
      score += 10;
      breakdown["acharyas"] = 10;
    } else {
      breakdown["acharyas"] = 0;
      missingForTierA.push("No Acharya linked as having served at venue");
    }

    // 7. Unique editorial text of 250+ words (+10)
    const words = wordCount(venue.overview);
    const textShingles = get3Shingles(venue.overview || "");
    let isDuplicate = false;

    const cityPeers = cityVenuesMap[venue.citySlug] || [];
    for (const peer of cityPeers) {
      if (peer.slug === venue.slug) continue;
      const peerShingles = get3Shingles(peer.overview || "");
      const sim = jaccardSimilarity(textShingles, peerShingles);
      if (sim > 0.6) {
        isDuplicate = true;
        break;
      }
    }

    if (words >= 250 && !isDuplicate) {
      score += 10;
      breakdown["editorialText"] = 10;
    } else {
      breakdown["editorialText"] = 0;
      if (words < 250) missingForTierA.push(`Overview has ${words} words (needs 250+)`);
      if (isDuplicate) missingForTierA.push("Overview has >60% similarity to another venue in the city");
    }

    // Cap score at 100
    score = Math.min(score, 100);

    // Hard requirements for Tier A:
    // (ceremoniesPerformed >= 1 OR rules verified within 12 months) AND at least 3 original photos with rightsConfirmed = true
    const hasExpOrRules = ceremoniesCount >= 1 || (havanVerified && otherRulesVerifiedCount >= 2 && isRecentlyVerified);
    const hasPhotos = validPhotos.length >= 3;
    const satisfiesHardRequirements = hasExpOrRules && hasPhotos && !isDuplicate;

    let tier: "A" | "B" | "C" = "C";
    if (score >= 70 && satisfiesHardRequirements) {
      tier = "A";
    } else if (score >= 40) {
      tier = "B";
    } else {
      tier = "C";
    }

    // If venue is a placeholder, it can score as Tier A/B/C for testing, but indexable is false if placeholder is true
    const indexable = tier === "A" && !venue.placeholder;

    results.push({
      slug: venue.slug,
      name: venue.name,
      citySlug: venue.citySlug,
      score,
      tier,
      indexable,
      breakdown,
      missingForTierA,
    });
  }

  // Save reports/venue-scores.json
  const scoresDict: Record<string, VenueScoreResult> = {};
  for (const r of results) {
    scoresDict[r.slug] = r;
  }
  fs.writeFileSync(
    path.join(reportsDir, "venue-scores.json"),
    JSON.stringify(scoresDict, null, 2),
    "utf-8"
  );

  // Generate reports/venue-quality.md
  let md = "# Venue Quality & Tiering Report\n\n";
  md += `*Generated automatically on ${new Date().toISOString()}*\n\n`;
  md += "| City | Venue | Score | Tier | Indexable | Missing for Tier A |\n";
  md += "|------|-------|-------|------|-----------|--------------------|\n";

  for (const r of results) {
    const missing = r.missingForTierA.length > 0 ? r.missingForTierA.join("; ") : "None (Meets all Tier A criteria)";
    md += `| ${r.citySlug} | **${r.name}** (\`${r.slug}\`) | ${r.score}/100 | **Tier ${r.tier}** | ${r.indexable ? "✅ Yes" : "❌ No"} | ${missing} |\n`;
  }

  md += "\n## Tier Definitions\n";
  md += "- **Tier A (Score ≥ 70 + Hard Requirements)**: Generates a dedicated standalone venue page, included in sitemaps, linked from city hub.\n";
  md += "- **Tier B (Score 40–69)**: Listed on the city hub venue comparison table / cards. No standalone page generated.\n";
  md += "- **Tier C (Score < 40)**: Draft / low-data fixture. Not published on public pages.\n";

  fs.writeFileSync(path.join(reportsDir, "venue-quality.md"), md, "utf-8");

  console.log("\n=================== VENUE QUALITY GATE REPORT ===================");
  console.table(
    results.map((r) => ({
      Venue: r.name,
      City: r.citySlug,
      Score: r.score,
      Tier: r.tier,
      Indexable: r.indexable,
      "Missing Requirements": r.missingForTierA.slice(0, 2).join("; ") || "None",
    }))
  );
  console.log(`Report saved to reports/venue-quality.md and reports/venue-scores.json`);
  console.log("=================================================================\n");

  return results;
}

if (require.main === module) {
  scoreAllVenues();
}
