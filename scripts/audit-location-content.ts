import fs from "fs";
import path from "path";

export function countWords(str: string): number {
  if (!str) return 0;
  return str.trim().split(/\s+/).filter(Boolean).length;
}

export function extractVisibleEditorialText(data: any): { totalWords: number; sectionBreakdown: Record<string, number>; fullText: string } {
  let fullText = "";
  const sectionBreakdown: Record<string, number> = {};

  function addText(sectionName: string, text: string) {
    if (!text) return;
    const clean = text.replace(/<[^>]*>?/gm, " ").trim();
    const w = countWords(clean);
    if (w === 0) return;
    sectionBreakdown[sectionName] = (sectionBreakdown[sectionName] || 0) + w;
    fullText += clean + " ";
  }

  // 1. Hero
  if (data.hero) {
    addText("Hero", `${data.hero.heading || ""} ${data.hero.subheading || ""} ${data.hero.description || ""}`);
  }

  // 2. Quick Answer
  if (data.quick_answer) {
    addText("Quick Answer", `${data.quick_answer.title || ""} ${data.quick_answer.content || ""}`);
  }

  // 3. Understanding Vedic Wedding
  if (data.understanding_vedic_wedding) {
    const sec = data.understanding_vedic_wedding;
    const body = Array.isArray(sec.paragraphs) ? sec.paragraphs.join(" ") : (sec.content || "");
    addText("Understanding Vedic Wedding", `${sec.heading || ""} ${sec.subheading || ""} ${body}`);
  }

  // 4. Rituals Short
  if (data.rituals_explained_short) {
    const sec = data.rituals_explained_short;
    let itemsText = `${sec.heading || ""} ${sec.subheading || ""} `;
    if (Array.isArray(sec.items)) {
      sec.items.forEach((it: any) => {
        itemsText += `${it.name || ""} ${it.timing || ""} ${it.meaning || ""} ${it.package_status || ""} `;
      });
    }
    addText("Rituals Short", itemsText);
  }

  // 5. Rituals Detailed
  if (data.rituals_explained_detailed) {
    const sec = data.rituals_explained_detailed;
    let detailText = `${sec.heading || ""} ${sec.subheading || ""} `;
    if (Array.isArray(sec.rituals)) {
      sec.rituals.forEach((r: any) => {
        detailText += `${r.name || ""} ${r.alt_names || ""} ${r.what || ""} ${r.why || ""} ${r.when || ""} ${r.how || ""} ${r.preparation || ""} ${r.acharya_role || ""} ${r.variations || ""} ${r.booking_relevance || ""} `;
        if (Array.isArray(r.faqs)) {
          r.faqs.forEach((f: any) => {
            detailText += `${f.q || ""} ${f.a || ""} `;
          });
        }
      });
    }
    addText("Rituals Detailed", detailText);
  }

  // 6. Ceremony Journey
  if (data.ceremony_journey) {
    const sec = data.ceremony_journey;
    let journeyText = `${sec.heading || ""} ${sec.subheading || ""} `;
    if (Array.isArray(sec.phases)) {
      sec.phases.forEach((p: any) => {
        journeyText += `${p.phase || ""} ${p.timing || ""} ${p.description || ""} `;
      });
    }
    addText("Ceremony Journey", journeyText);
  }

  // 7. Regional Customs
  if (data.regional_customs) {
    const sec = data.regional_customs;
    let customText = `${sec.heading || ""} ${sec.subheading || ""} ${sec.intro || ""} `;
    if (Array.isArray(sec.traditions)) {
      sec.traditions.forEach((t: any) => {
        customText += `${t.name || ""} ${t.details || ""} `;
      });
    }
    addText("Regional Customs", customText);
  }

  // 8. Booking Guidance
  if (data.booking_guidance) {
    const sec = data.booking_guidance;
    let bookText = `${sec.heading || ""} ${sec.subheading || ""} `;
    if (Array.isArray(sec.steps)) {
      sec.steps.forEach((s: any) => {
        bookText += `${s.title || ""} ${s.description || ""} `;
      });
    }
    addText("Booking Guidance", bookText);
  }

  // 9. Packages and Pricing Guidance
  if (data.packages_and_pricing) {
    const sec = data.packages_and_pricing;
    let pkgText = `${sec.heading || ""} ${sec.subheading || ""} ${sec.disclaimer || ""} `;
    if (Array.isArray(sec.packages)) {
      sec.packages.forEach((p: any) => {
        pkgText += `${p.name || ""} ${p.starting_price || ""} ${p.best_for || ""} ${p.acharyas || ""} ${p.muhurat_scope || ""} ${p.duration || ""} ${p.samagri_scope || ""} ${p.travel_note || ""} `;
        if (Array.isArray(p.inclusions)) {
          pkgText += p.inclusions.join(" ") + " ";
        }
      });
    }
    addText("Packages Guidance", pkgText);
  }

  // 10. Pooja Samagri Guide
  if (data.pooja_samagri_guide) {
    const sec = data.pooja_samagri_guide;
    let samText = `${sec.heading || ""} ${sec.subheading || ""} ${sec.intro || ""} `;
    if (Array.isArray(sec.items_breakdown)) {
      sec.items_breakdown.forEach((ib: any) => {
        samText += `${ib.category || ""} ${ib.details || ""} `;
      });
    }
    addText("Samagri Guide", samText);
  }

  // 11. Local Wedding Planning Guide
  if (data.local_wedding_planning_guide) {
    const sec = data.local_wedding_planning_guide;
    let planText = `${sec.heading || ""} ${sec.subheading || ""} ${sec.venues_overview || ""} ${sec.technical_mandap_guidance || ""} ${sec.local_regulations || ""} `;
    if (sec.seasonal_guidance) {
      planText += `${sec.seasonal_guidance.winter || ""} ${sec.seasonal_guidance.summer || ""} ${sec.seasonal_guidance.monsoon || ""} `;
    }
    if (Array.isArray(sec.venue_categories)) {
      sec.venue_categories.forEach((vc: any) => {
        planText += `${vc.type || ""} ${vc.locations || ""} ${vc.characteristics || ""} `;
      });
    }
    addText("Local Planning Guide", planText);
  }

  // 12. Acharya Guidance
  if (data.acharya_guidance) {
    const sec = data.acharya_guidance;
    let achText = `${sec.heading || ""} ${sec.subheading || ""} `;
    if (Array.isArray(sec.points)) {
      achText += sec.points.join(" ") + " ";
    }
    addText("Acharya Guidance", achText);
  }

  // 13. Common Mistakes
  if (data.common_mistakes_to_avoid) {
    const sec = data.common_mistakes_to_avoid;
    let misText = `${sec.heading || ""} ${sec.subheading || ""} `;
    if (Array.isArray(sec.mistakes)) {
      sec.mistakes.forEach((m: any) => {
        misText += `${m.mistake || ""} ${m.advice || ""} `;
      });
    }
    addText("Common Mistakes", misText);
  }

  // 14. FAQs
  if (data.faqs && Array.isArray(data.faqs)) {
    let faqText = "";
    data.faqs.forEach((f: any) => {
      faqText += `${f.question || ""} ${f.answer || ""} `;
    });
    addText("FAQs (25+ Questions)", faqText);
  }

  // Generic sections array support
  if (data.sections && Array.isArray(data.sections)) {
    data.sections.forEach((sec: any) => {
      const heading = `${sec.heading || ""} ${sec.subheading || ""}`;
      const content = Array.isArray(sec.content) ? sec.content.join(" ") : (sec.content || "");
      addText(`Section: ${sec.id || sec.heading}`, `${heading} ${content}`);
    });
  }

  const totalWords = countWords(fullText);
  return { totalWords, sectionBreakdown, fullText };
}

function analyzeLocationFile(filePath: string) {
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return;
  }

  const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  const { totalWords, sectionBreakdown } = extractVisibleEditorialText(data);

  console.log(`\n=== Word Count Analysis for: ${path.basename(filePath)} ===`);
  console.log(`Total Visible Editorial Word Count: ${totalWords}`);
  console.log("\nBreakdown by section:");
  for (const [k, v] of Object.entries(sectionBreakdown)) {
    console.log(`- ${k}: ${v} words`);
  }
}

if (process.argv[1] && process.argv[1].endsWith("audit-location-content.ts")) {
  const targetFile = process.argv[2] || "content/locations/pune.json";
  analyzeLocationFile(targetFile);
}
