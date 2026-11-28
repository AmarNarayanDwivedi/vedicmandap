import fs from "fs";
import path from "path";
import { getAllServices, getAllTraditions, getAllRituals, getAllAcharyas, getAllCeremonies, getAllDestinations, getAllVenues, getSiteConfig, getPackages, getFaqs, getLocationPoojaContent } from "../lib/content";

function validateAllContent() {
  console.log("Validating all content...");
  try {
    getSiteConfig();
    getPackages();
    getFaqs();
    getAllServices();
    getAllTraditions();
    getAllRituals();
    getAllAcharyas();
    getAllCeremonies();
    getAllDestinations();
    
    // Check that no venue has hand-set indexable or qualityScore
    const venues = getAllVenues();
    for (const venue of venues) {
      if (venue.indexable !== undefined || venue.qualityScore !== undefined || venue.tier !== undefined) {
        throw new Error(`Venue ${venue.slug} has hand-set computed fields (indexable, qualityScore, or tier). These are set by the scoring script.`);
      }
    }
    
    // Validate all location-pooja overrides (content/location-poojas/<pooja>/<city>.json)
    const locPoojasRoot = path.join(process.cwd(), "content", "location-poojas");
    if (fs.existsSync(locPoojasRoot)) {
      const poojaFolders = fs.readdirSync(locPoojasRoot, { withFileTypes: true }).filter((d) => d.isDirectory());
      let validatedPoojaFiles = 0;
      for (const folder of poojaFolders) {
        const folderPath = path.join(locPoojasRoot, folder.name);
        const jsonFiles = fs.readdirSync(folderPath).filter((f) => f.endsWith(".json"));
        for (const file of jsonFiles) {
          const citySlug = file.replace(/\.json$/, "");
          const parsed = getLocationPoojaContent(folder.name, citySlug);
          if (!parsed) {
            throw new Error(`Failed to load location-pooja content: ${folder.name}/${file}`);
          }
          validatedPoojaFiles++;
        }
      }
      console.log(`✓ Validated ${validatedPoojaFiles} location-pooja override files.`);
    }

    console.log("✓ All content validated successfully.");
  } catch (error) {
    console.error("Content validation failed!");
    if (error instanceof Error) {
      console.error(error.message);
    }
    process.exit(1);
  }
}

validateAllContent();
