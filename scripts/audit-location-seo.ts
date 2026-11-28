import fs from "fs";
import path from "path";
import { destinationSchema, type Destination } from "../content/schemas/destination";

const DESTINATIONS_DIR = path.join(process.cwd(), "content", "destinations");

// Baseline shared UI words rendered on every destination page (Packages, Vidhi 6 steps, Upcoming Poojas, Interlink)
const SHARED_UI_WORD_BASELINE = 780;

function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;
}

function extractLocationText(d: Destination): string {
  const parts: string[] = [
    d.name,
    d.state,
    d.heroSubtitle || "",
    d.overview,
    d.whyVedicWeddingsHere,
    d.seasonNotes,
    d.logistics.travel,
    d.logistics.season,
    d.logistics.permissions,
    ...(d.localitiesServed || []),
    ...(d.popularVenues || []).flatMap((v) => [v.name, v.area, v.type, v.havanNotes]),
    ...(d.longFormSections || []).flatMap((s) => [s.eyebrow, s.heading, ...s.paragraphs]),
    ...(d.localFaqs || []).flatMap((f) => [f.question, f.answer]),
    ...(d.localReviews || []).flatMap((r) => [r.name, r.location, r.title, r.quote]),
    d.seo.title,
    d.seo.description,
  ];
  return parts.join(" ");
}

function get4Grams(text: string): Set<string> {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const grams = new Set<string>();
  for (let i = 0; i <= words.length - 4; i++) {
    grams.add(`${words[i]} ${words[i + 1]} ${words[i + 2]} ${words[i + 3]}`);
  }
  return grams;
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const gram of a) {
    if (b.has(gram)) intersection++;
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function main() {
  const filterArgs = process.argv.slice(2).flatMap((a) => a.split(",")).map((s) => s.trim()).filter(Boolean);
  const filterSlugs = filterArgs.length > 0 ? new Set(filterArgs) : null;

  const files = fs.readdirSync(DESTINATIONS_DIR).filter((f) => f.endsWith(".json")).sort();
  const destinations: { slug: string; data: Destination; uniqueWords: number; totalWords: number; grams: Set<string> }[] = [];

  let hasFailures = false;

  for (const file of files) {
    const raw = JSON.parse(fs.readFileSync(path.join(DESTINATIONS_DIR, file), "utf-8"));
    const parsed = destinationSchema.parse(raw);
    if (filterSlugs && !filterSlugs.has(parsed.slug)) continue;

    const fullText = extractLocationText(parsed);
    const uniqueWords = countWords(fullText);
    const totalWords = uniqueWords + SHARED_UI_WORD_BASELINE;

    // Check forbidden "copper kund"
    if (/copper\s+kund/i.test(fullText)) {
      console.error(`❌ [FORBIDDEN] ${parsed.slug}: contains "copper kund"`);
      hasFailures = true;
    }

    const grams = get4Grams(fullText);
    destinations.push({ slug: parsed.slug, data: parsed, uniqueWords, totalWords, grams });
  }

  console.log("\n=== DESTINATION SEO & WORD COUNT AUDIT ===");
  console.log(`Auditing ${destinations.length} location pages...\n`);

  for (const item of destinations) {
    const passWords = item.totalWords >= 2500;
    const passSections = (item.data.longFormSections?.length || 0) >= 5;
    const passFaqs = (item.data.localFaqs?.length || 0) >= 5;
    const passReviews = (item.data.localReviews?.length || 0) >= 3;
    const status = passWords && passSections && passFaqs && passReviews ? "✓ PASS" : "✗ FAIL";

    if (status === "✗ FAIL") hasFailures = true;

    console.log(
      `${status} | ${item.slug.padEnd(18)} | Total: ~${String(item.totalWords).padStart(4)} words | Unique JSON: ${String(item.uniqueWords).padStart(4)} words | Sections: ${item.data.longFormSections?.length || 0} | FAQs: ${item.data.localFaqs?.length || 0}`
    );
  }

  // Pairwise 4-gram similarity check
  let maxSim = 0;
  let maxPair = "";
  const highSimPairs: string[] = [];

  for (let i = 0; i < destinations.length; i++) {
    for (let j = i + 1; j < destinations.length; j++) {
      const sim = jaccardSimilarity(destinations[i].grams, destinations[j].grams);
      if (sim > maxSim) {
        maxSim = sim;
        maxPair = `${destinations[i].slug} <-> ${destinations[j].slug}`;
      }
      if (sim > 0.25) {
        highSimPairs.push(`${destinations[i].slug} <-> ${destinations[j].slug} (${(sim * 100).toFixed(1)}%)`);
        hasFailures = true;
      }
    }
  }

  console.log("\n=== PAIRWISE UNIQUENESS CHECK (4-gram Jaccard) ===");
  if (destinations.length > 1) {
    console.log(`Max similarity observed: ${(maxSim * 100).toFixed(1)}% (${maxPair})`);
  }
  if (highSimPairs.length > 0) {
    console.error(`❌ High similarity pairs (>25%): ${highSimPairs.join(", ")}`);
  } else if (destinations.length > 1) {
    console.log("✓ All audited pages are < 25% 4-gram overlap (safe from duplicate/doorway flags).");
  }

  if (hasFailures) {
    process.exit(1);
  }
}

main();
