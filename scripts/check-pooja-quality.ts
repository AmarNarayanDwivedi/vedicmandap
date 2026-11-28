import fs from "fs";
import path from "path";
import { locationPoojaContentSchema } from "../content/schemas/location-pooja";

const poojaSlug = process.argv[2] || "griha-pravesh-pooja";
const dir = path.join(process.cwd(), "content", "location-poojas", poojaSlug);

if (!fs.existsSync(dir)) {
  console.log(`Directory not found: ${dir}`);
  process.exit(0);
}

const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
console.log(`\n=== QUALITY CHECK: ${poojaSlug} (${files.length} locations) ===`);

function extractAllText(data: Record<string, unknown>): string {
  const parts: string[] = [];
  const walk = (v: unknown) => {
    if (typeof v === "string") parts.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(data);
  return parts.join(" ");
}

function getShingles(text: string, k = 6): Set<string> {
  const words = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
  const shingles = new Set<string>();
  for (let i = 0; i <= words.length - k; i++) {
    shingles.add(words.slice(i, i + k).join(" "));
  }
  return shingles;
}

const parsedFiles: { file: string; wordCount: number; shingles: Set<string>; hasDevanagari: boolean }[] = [];
let hasError = false;

for (const file of files) {
  const raw = JSON.parse(fs.readFileSync(path.join(dir, file), "utf-8"));
  const res = locationPoojaContentSchema.safeParse(raw);
  if (!res.success) {
    console.error(`❌ Schema error in ${file}:`, res.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
    hasError = true;
    continue;
  }
  const text = extractAllText(raw);
  const words = text.trim().split(/\s+/).length;
  const hasDevanagari = /[\u0900-\u097F]/.test(text);
  const shingles = getShingles(text, 6);
  parsedFiles.push({ file, wordCount: words, shingles, hasDevanagari });

  const status = words >= 2500 && hasDevanagari ? "✓" : "⚠️";
  if (words < 2500 || !hasDevanagari) hasError = true;
  console.log(`${status} ${file.padEnd(26)} | Words: ${String(words).padStart(4)} | Devanagari: ${hasDevanagari ? "Yes" : "No"}`);
}

// Check pairwise 6-gram similarity
let maxOverlap = 0;
let maxPair = "";
for (let i = 0; i < parsedFiles.length; i++) {
  for (let j = i + 1; j < parsedFiles.length; j++) {
    const a = parsedFiles[i];
    const b = parsedFiles[j];
    let intersection = 0;
    for (const s of a.shingles) {
      if (b.shingles.has(s)) intersection++;
    }
    const union = a.shingles.size + b.shingles.size - intersection;
    const jaccard = union > 0 ? (intersection / union) * 100 : 0;
    if (jaccard > maxOverlap) {
      maxOverlap = jaccard;
      maxPair = `${a.file} <-> ${b.file}`;
    }
    if (jaccard > 25) {
      console.warn(`⚠️ High similarity (${jaccard.toFixed(1)}%): ${a.file} <-> ${b.file}`);
    }
  }
}

console.log(`Max pairwise 6-gram similarity: ${maxOverlap.toFixed(1)}% (${maxPair || "N/A"})`);
if (hasError) process.exit(1);
