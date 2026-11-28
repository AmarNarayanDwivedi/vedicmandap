import fs from "fs";
import path from "path";

const BANNED_AI_PHRASES = [
  /utmost purity/i,
  /deep reverence/i,
  /pristine vedic chanting/i,
  /completely seamless/i,
  /zero rush/i,
  /soul-stirring/i,
  /copper kund/i,
];

interface Review {
  initials: string;
  name: string;
  location: string;
  title: string;
  quote: string;
  date: string;
  rating?: number;
  serviceType?: string;
  language?: string;
  verified?: boolean;
}

function main() {
  const poojaFolder = process.argv[2];
  if (!poojaFolder) {
    console.error("Usage: tsx scripts/audit-pooja-reviews.ts <pooja-folder> [slugs...]");
    process.exit(1);
  }

  const DIR = path.join(process.cwd(), "content", "location-poojas", poojaFolder);
  const filterArgs = process.argv
    .slice(3)
    .flatMap((a) => a.split(","))
    .map((s) => s.trim())
    .filter(Boolean);
  const filterSlugs = filterArgs.length > 0 ? new Set(filterArgs) : null;

  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".json")).sort();
  const seenQuotes = new Map<string, string>();
  let hasFailures = false;
  let auditedCount = 0;

  console.log(`\n=== ${poojaFolder.toUpperCase()} REVIEWS QUALITY & NATURALNESS AUDIT ===`);

  for (const file of files) {
    const slug = file.replace(/\.json$/, "");
    if (filterSlugs && !filterSlugs.has(slug)) continue;

    const raw = JSON.parse(fs.readFileSync(path.join(DIR, file), "utf-8"));
    const reviews: Review[] = raw.localReviews || [];
    auditedCount++;

    const issues: string[] = [];
    if (reviews.length < 8 || reviews.length > 12) {
      issues.push(`count=${reviews.length} (expected 8-12)`);
    }

    const serviceTypes = new Set<string>();
    const languages = new Set<string>();

    for (const r of reviews) {
      if (r.serviceType) serviceTypes.add(r.serviceType);
      if (r.language) languages.add(r.language);

      const normQuote = (r.quote || "").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, "").trim();
      if (seenQuotes.has(normQuote)) {
        issues.push(`duplicate quote with ${seenQuotes.get(normQuote)}`);
      } else {
        seenQuotes.set(normQuote, slug);
      }

      const fullText = `${r.title} ${r.quote}`;
      for (const rx of BANNED_AI_PHRASES) {
        if (rx.test(fullText)) {
          issues.push(`banned phrase "${rx.source}"`);
        }
      }

      if (/december 2026|2027/i.test(r.date || "")) {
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
      console.error(`✗ FAIL | ${slug.padEnd(18)} | ${reviews.length} reviews | Issues: ${issues.join("; ")}`);
    } else {
      console.log(
        `✓ PASS | ${slug.padEnd(18)} | ${String(reviews.length).padStart(2)} reviews | Services: ${serviceTypes.size} | Languages: ${languages.size}`
      );
    }
  }

  console.log(`\nAudited ${auditedCount} ${poojaFolder} files.`);
  if (hasFailures) {
    process.exit(1);
  }
}

main();
