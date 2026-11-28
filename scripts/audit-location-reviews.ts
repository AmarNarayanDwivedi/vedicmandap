import fs from "fs";
import path from "path";
import { destinationSchema } from "../content/schemas/destination";

const DESTINATIONS_DIR = path.join(process.cwd(), "content", "destinations");

const BANNED_AI_PHRASES = [
  /utmost purity/i,
  /deep reverence/i,
  /pristine vedic chanting/i,
  /completely seamless/i,
  /zero rush/i,
  /soul-stirring/i,
  /copper kund/i,
];

function main() {
  const filterArgs = process.argv
    .slice(2)
    .flatMap((a) => a.split(","))
    .map((s) => s.trim())
    .filter(Boolean);
  const filterSlugs = filterArgs.length > 0 ? new Set(filterArgs) : null;

  const files = fs.readdirSync(DESTINATIONS_DIR).filter((f) => f.endsWith(".json")).sort();
  const seenQuotes = new Map<string, string>();
  let hasFailures = false;
  let auditedCount = 0;

  console.log("\n=== DESTINATION REVIEWS QUALITY & NATURALNESS AUDIT ===");

  for (const file of files) {
    const raw = JSON.parse(fs.readFileSync(path.join(DESTINATIONS_DIR, file), "utf-8"));
    const parsed = destinationSchema.parse(raw);
    if (filterSlugs && !filterSlugs.has(parsed.slug)) continue;

    auditedCount++;
    const reviews = parsed.localReviews || [];
    const countOk = reviews.length >= 8 && reviews.length <= 12;

    const issues: string[] = [];
    if (!countOk) {
      issues.push(`count=${reviews.length} (expected 8-12)`);
    }

    const serviceTypes = new Set<string>();
    const languages = new Set<string>();

    for (const r of reviews) {
      if (r.serviceType) serviceTypes.add(r.serviceType);
      if (r.language) languages.add(r.language);

      const normQuote = r.quote.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, "").trim();
      if (seenQuotes.has(normQuote)) {
        issues.push(`duplicate quote with ${seenQuotes.get(normQuote)}`);
      } else {
        seenQuotes.set(normQuote, parsed.slug);
      }

      const fullText = `${r.title} ${r.quote}`;
      for (const rx of BANNED_AI_PHRASES) {
        if (rx.test(fullText)) {
          issues.push(`banned AI/forbidden phrase "${rx.source}"`);
        }
      }

      if (/december 2026|2027/i.test(r.date)) {
        issues.push(`future date "${r.date}"`);
      }
    }

    if (serviceTypes.size < 2) {
      issues.push(`only ${serviceTypes.size} serviceType(s)`);
    }
    if (languages.size < 2) {
      issues.push(`only ${languages.size} language(s)`);
    }

    if (issues.length > 0) {
      hasFailures = true;
      console.error(`✗ FAIL | ${parsed.slug.padEnd(18)} | ${reviews.length} reviews | Issues: ${issues.join("; ")}`);
    } else {
      console.log(
        `✓ PASS | ${parsed.slug.padEnd(18)} | ${String(reviews.length).padStart(2)} reviews | Services: ${serviceTypes.size} | Languages: ${languages.size}`
      );
    }
  }

  console.log(`\nAudited ${auditedCount} location files.`);
  if (hasFailures) {
    process.exit(1);
  }
}

main();
