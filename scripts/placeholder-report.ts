import { getPlaceholderReport } from "../lib/placeholders";

function runReport() {
  const placeholders = getPlaceholderReport();
  
  if (placeholders.length === 0) {
    console.log("No placeholder content found. Ready for production!");
    return;
  }
  
  console.warn(`\n⚠️ WARNING: Found ${placeholders.length} placeholder entries.\nThese will be set to noindex and excluded from sitemaps.\n`);
  
  const grouped = placeholders.reduce((acc, curr) => {
    if (!acc[curr.type]) acc[curr.type] = [];
    acc[curr.type].push(curr.slug);
    return acc;
  }, {} as Record<string, string[]>);
  
  for (const [type, slugs] of Object.entries(grouped)) {
    console.log(`${type}s:`);
    slugs.forEach(slug => console.log(`  - ${slug}`));
  }
  console.log("\n");
}

runReport();
