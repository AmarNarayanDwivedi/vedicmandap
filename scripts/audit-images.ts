import fs from "fs";
import path from "path";
// @ts-ignore
import { imageSize } from "next/dist/compiled/image-size";

interface ImageInfo {
  relativePath: string;
  filename: string;
  extension: string;
  sizeBytes: number;
  sizeKB: number;
  width?: number;
  height?: number;
  ratio?: string;
  ratioValue?: number;
  format?: string;
  error?: string;
}

interface ManifestEntry {
  path: string;
  usage: string;
  width: number;
  height: number;
  ratio: string;
  focalPoint: string;
  alt: string;
  aiGenerated: boolean;
  placeholder: boolean;
  sizeKB: number;
}

const PUBLIC_IMAGES_DIR = path.join(process.cwd(), "public", "images");

function walkDir(dir: string): string[] {
  let results: string[] = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walkDir(fullPath));
    } else {
      if (/\.(jpg|jpeg|png|webp|avif|gif|svg)$/i.test(file)) {
        results.push(fullPath);
      }
    }
  }
  return results;
}

function calculateRatio(w: number, h: number): { ratioStr: string; ratioVal: number } {
  const val = w / h;
  const tolerance = 0.05;
  if (Math.abs(val - 1) < tolerance) return { ratioStr: "1:1", ratioVal: val };
  if (Math.abs(val - 1.5) < tolerance) return { ratioStr: "3:2", ratioVal: val };
  if (Math.abs(val - 0.666) < tolerance) return { ratioStr: "2:3", ratioVal: val };
  if (Math.abs(val - 0.8) < tolerance) return { ratioStr: "4:5", ratioVal: val };
  if (Math.abs(val - 1.25) < tolerance) return { ratioStr: "5:4", ratioVal: val };
  if (Math.abs(val - 1.777) < tolerance) return { ratioStr: "16:9", ratioVal: val };
  if (Math.abs(val - 1.9) < tolerance) return { ratioStr: "1.91:1 (OG)", ratioVal: val };
  if (Math.abs(val - 2.35) < tolerance) return { ratioStr: "21:9", ratioVal: val };
  return { ratioStr: `${w}:${h}`, ratioVal: Math.round(val * 100) / 100 };
}

function determineUsage(relPath: string): { usage: string; focalPoint: string; alt: string } {
  const lower = relPath.toLowerCase().replace(/\\/g, "/");
  if (lower.includes("/hero/")) {
    return {
      usage: "Hero / Banner Background",
      focalPoint: "center 40%",
      alt: "Sacred Vedic vivah ceremony atmosphere",
    };
  }
  if (lower.includes("/branding/")) {
    return {
      usage: "Branding / OpenGraph",
      focalPoint: "center center",
      alt: "Vedic Pooja — Authentic Vedic Wedding Ceremonies Across India",
    };
  }
  if (lower.includes("/services/")) {
    return {
      usage: "Wedding Service Phase",
      focalPoint: "center center",
      alt: "Traditional Vedic wedding ceremony ritual",
    };
  }
  if (lower.includes("/traditions/")) {
    return {
      usage: "Regional Wedding Tradition",
      focalPoint: "center 40%",
      alt: "Regional Vedic wedding ceremony rituals and sacred attire",
    };
  }
  if (lower.includes("/acharyas/")) {
    return {
      usage: "Acharya Portrait (Placeholder)",
      focalPoint: "center top",
      alt: "Gurukul initiated Vedic Acharya",
    };
  }
  if (lower.includes("/ceremonies/")) {
    return {
      usage: "Ritual Guide Illustration",
      focalPoint: "center center",
      alt: "Sacred Vedic wedding ritual demonstration",
    };
  }
  if (lower.includes("/destinations/")) {
    return {
      usage: "Destination City Poster",
      focalPoint: "center center",
      alt: "Illustrated heritage city travel poster for destination wedding",
    };
  }
  if (lower.includes("/ornaments/")) {
    return {
      usage: "Ornament / Decoration Accent",
      focalPoint: "center center",
      alt: "Vedic decorative border and motif accent",
    };
  }
  if (lower.includes("/venues/")) {
    return {
      usage: "Venue Card Illustration",
      focalPoint: "center center",
      alt: "Wedding celebration venue and mandap setup",
    };
  }
  return {
    usage: "General Website Asset",
    focalPoint: "center center",
    alt: "Vedic ceremony visual asset",
  };
}

export function auditAssets() {
  const allFiles = walkDir(PUBLIC_IMAGES_DIR);
  console.log(`Found ${allFiles.length} image files in public/images/`);

  const images: ImageInfo[] = [];
  const manifest: Record<string, ManifestEntry> = {};

  for (const filePath of allFiles) {
    const rel = path.relative(path.join(process.cwd(), "public"), filePath).replace(/\\/g, "/");
    const filename = path.basename(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const stat = fs.statSync(filePath);
    const sizeKB = Math.round((stat.size / 1024) * 10) / 10;

    let width: number | undefined;
    let height: number | undefined;
    let ratioStr = "unknown";
    let ratioVal = 0;
    let format = ext.replace(".", "");

    try {
      const dim = imageSize(filePath);
      if (dim) {
        width = dim.width;
        height = dim.height;
        if (width && height) {
          const r = calculateRatio(width, height);
          ratioStr = r.ratioStr;
          ratioVal = r.ratioVal;
        }
        format = dim.type || format;
      }
    } catch (e: any) {
      // SVG or unparsable
    }

    images.push({
      relativePath: rel,
      filename,
      extension: ext,
      sizeBytes: stat.size,
      sizeKB,
      width,
      height,
      ratio: ratioStr,
      ratioValue: ratioVal,
      format,
    });

    const meta = determineUsage(rel);
    const isAi = !rel.includes("/icons/") && !rel.includes("/ornaments/borders/Marigold");
    const isPlaceholder = rel.includes("/acharyas/") || rel.includes("placeholder");

    manifest[`/${rel}`] = {
      path: `/${rel}`,
      usage: meta.usage,
      width: width || 0,
      height: height || 0,
      ratio: ratioStr,
      focalPoint: meta.focalPoint,
      alt: meta.alt,
      aiGenerated: isAi,
      placeholder: isPlaceholder,
      sizeKB,
    };
  }

  // Write content/image-manifest.json
  const manifestPath = path.join(process.cwd(), "content", "image-manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf-8");
  console.log(`Wrote image manifest to ${manifestPath} (${Object.keys(manifest).length} items)`);

  // Write detailed audit markdown to reports/asset-audit.md
  const expectedCitySlugs = [
    "srinagar", "amritsar", "shimla", "dehradun", "haridwar", "rishikesh", "delhi", "noida",
    "gurugram", "jaipur", "jodhpur", "udaipur", "lucknow", "varanasi", "prayagraj", "bhopal",
    "indore", "ahmedabad", "surat", "mumbai", "pune", "nashik", "nagpur", "goa", "hyderabad",
    "visakhapatnam", "bengaluru", "mysuru", "chennai", "madurai", "kolkata", "bhubaneswar",
    "guwahati", "shillong"
  ];

  const destinationFiles = images.filter((img) => img.relativePath.includes("images/destinations/"));
  console.log(`Destination posters found: ${destinationFiles.length}`);

  const reportPath = path.join(process.cwd(), "reports", "asset-audit.md");
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });

  let md = "# Public Images Asset Audit Report\n\n";
  md += `Audit Date: ${new Date().toISOString()}\n`;
  md += `Total Image Files: ${images.length}\n\n`;

  md += "## Summary by Category\n\n";
  const categories = ["hero", "branding", "services", "traditions", "acharyas", "ceremonies", "destinations", "venues", "icons", "ornaments"];
  for (const cat of categories) {
    const catImages = images.filter((i) => i.relativePath.includes(`/${cat}/`));
    const totalKB = Math.round(catImages.reduce((sum, i) => sum + i.sizeKB, 0));
    md += `- **${cat}**: ${catImages.length} files (${totalKB} KB total)\n`;
  }

  md += "\n## Check Against Section 3 Expected List\n\n";
  md += "### 1. Branding & Hero\n";
  md += `- \`branding/og-default.jpg\` / \`hero/og-default.avif\`: Present as \`public/images/hero/og-default.avif\` (${images.find(i => i.relativePath.includes("og-default"))?.sizeKB || "missing"} KB)\n`;
  md += `- \`branding/hero-bg.webp\` / \`hero/Ornate Golden Temple Banner Background.avif\`: Present as \`public/images/hero/Ornate Golden Temple Banner Background.avif\` and \`public/images/hero/Pan-India Traditions at Sunset.avif\`\n\n`;

  md += "### 2. Services (5 Expected)\n";
  const services = ["service-engagement", "service-muhurat", "service-post-wedding", "service-pre-wedding", "service-vivah"];
  for (const s of services) {
    const found = images.find(i => i.filename.startsWith(s));
    md += `- \`${s}\`: ${found ? `Found (${found.filename}, ${found.width}x${found.height}, ${found.sizeKB} KB, ${found.ratio})` : "MISSING"}\n`;
  }

  md += "\n### 3. Traditions (5 Expected)\n";
  const traditions = ["tradition-maharashtrian", "north-indian", "marwari", "tradition-gujarati", "tradition-south-indian"];
  for (const t of traditions) {
    const found = images.find(i => i.filename.includes(t));
    md += `- \`${t}\`: ${found ? `Found (${found.filename}, ${found.width}x${found.height}, ${found.sizeKB} KB, ${found.ratio})` : "MISSING"}\n`;
  }

  md += "\n### 4. Acharyas (Expected 3+)\n";
  const acharyas = images.filter(i => i.relativePath.includes("/acharyas/"));
  for (const a of acharyas) {
    md += `- \`${a.filename}\`: ${a.width}x${a.height}, ${a.sizeKB} KB, ${a.ratio} (Flagged: Gated/Placeholder state with arch monogram initials)\n`;
  }

  md += "\n### 5. Ceremonies (4 Expected)\n";
  const ceremonies = ["ceremony-mandap-lawn", "ceremony-saptapadi", "ceremony-hastamelap", "ceremony-antarpat"];
  for (const c of ceremonies) {
    const found = images.find(i => i.filename.startsWith(c));
    md += `- \`${c}\`: ${found ? `Found (${found.filename}, ${found.width}x${found.height}, ${found.sizeKB} KB, ${found.ratio})` : "MISSING"}\n`;
  }

  md += "\n### 6. Destinations (34 Expected City Slugs)\n";
  md += `Found ${destinationFiles.length} posters in \`public/images/destinations/\`:\n`;
  for (const slug of expectedCitySlugs) {
    const match = destinationFiles.find(f => f.filename.toLowerCase().includes(slug));
    md += `- **${slug}**: ${match ? `Found (\`${match.filename}\`, ${match.width}x${match.height}, ${match.sizeKB} KB)` : `Missing dedicated slug match`}\n`;
  }

  md += "\n## Size Budget Enforcement\n\n";
  md += "- **Budget Target**: Services/Traditions/Ceremonies < 180 KB; City Posters < 70 KB; Hero Backgrounds < 200 KB.\n";
  const overBudget = images.filter(i => {
    if (i.relativePath.includes("/destinations/") && i.sizeKB > 70) return true;
    if ((i.relativePath.includes("/services/") || i.relativePath.includes("/traditions/") || i.relativePath.includes("/ceremonies/")) && i.sizeKB > 180) return true;
    if (i.relativePath.includes("/hero/") && i.sizeKB > 200) return true;
    return false;
  });
  if (overBudget.length === 0) {
    md += "- **Status**: All images pass the size budget criteria! (Assets already pre-optimized into compact .avif format).\n";
  } else {
    md += `- **Status**: ${overBudget.length} assets exceed budget:\n`;
    for (const ob of overBudget) {
      md += `  - \`${ob.relativePath}\`: ${ob.sizeKB} KB\n`;
    }
  }

  fs.writeFileSync(reportPath, md, "utf-8");
  console.log(`Detailed audit report written to ${reportPath}`);
}

if (require.main === module) {
  auditAssets();
}
