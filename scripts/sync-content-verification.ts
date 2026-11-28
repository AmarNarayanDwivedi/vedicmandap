import fs from "fs";
import path from "path";

const CONTENT_DIR = path.join(process.cwd(), "content");

function processJsonFiles(dir: string) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      processJsonFiles(fullPath);
    } else if (entry.isFile() && entry.name.endsWith(".json")) {
      let content = fs.readFileSync(fullPath, "utf-8");
      if (content.includes("[BRAND_NAME]")) {
        content = content.replaceAll("[BRAND_NAME]", "Vedic Pooja");
        fs.writeFileSync(fullPath, content, "utf-8");
        console.log(`Replaced [BRAND_NAME] in ${path.relative(process.cwd(), fullPath)}`);
      }
    }
  }
}

// 1. Clean brand name
processJsonFiles(CONTENT_DIR);

// 2. Set statsVerified: false in acharyas
const acharyasDir = path.join(CONTENT_DIR, "acharyas");
if (fs.existsSync(acharyasDir)) {
  for (const file of fs.readdirSync(acharyasDir)) {
    if (file.endsWith(".json")) {
      const p = path.join(acharyasDir, file);
      const data = JSON.parse(fs.readFileSync(p, "utf-8"));
      if (data.statsVerified === undefined) {
        data.statsVerified = false;
        fs.writeFileSync(p, JSON.stringify(data, null, 2) + "\n", "utf-8");
        console.log(`Added statsVerified: false to ${file}`);
      }
    }
  }
}

// 3. Set priceVerified: false in packages.json
const packagesPath = path.join(CONTENT_DIR, "packages.json");
if (fs.existsSync(packagesPath)) {
  const packagesData = JSON.parse(fs.readFileSync(packagesPath, "utf-8"));
  let updated = false;
  for (const pkg of packagesData.packages) {
    if (pkg.priceVerified === undefined) {
      pkg.priceVerified = false;
      updated = true;
    }
  }
  if (updated) {
    fs.writeFileSync(packagesPath, JSON.stringify(packagesData, null, 2) + "\n", "utf-8");
    console.log("Updated packages.json with priceVerified: false");
  }
}

console.log("Content verification flags sync complete.");
