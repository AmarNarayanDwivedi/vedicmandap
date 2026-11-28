import fs from "fs";
import path from "path";
import { z } from "zod";

const locationSchema = z.object({
  content_version: z.string(),
  content_type: z.literal("city_location_page"),
  status: z.enum(["draft", "in_review", "approved", "published"]),
  location: z.object({
    city: z.string().min(1),
    state: z.string().min(1),
    country: z.string().min(1),
    region: z.string().min(1),
    slug: z.string().min(1),
    url: z.string().min(1),
    page_language: z.string().min(1),
  }),
  seo: z.object({
    primary_keyword: z.string().min(1),
    secondary_keywords: z.array(z.string()).min(2),
    long_tail_keywords: z.array(z.string()).min(2),
    semantic_entities: z.array(z.string()).min(3),
    search_intents: z.array(z.string()).min(1),
    seo_title: z.string().min(10),
    meta_description: z.string().min(20),
    h1: z.string().min(5),
    canonical_url: z.string().min(5),
    og_title: z.string().min(5),
    og_description: z.string().min(10),
    keyword_mapping: z.array(z.any()),
    search_competitor_insights: z.array(z.any()),
    content_differentiation: z.string().min(10),
  }),
  editorial: z.object({
    page_summary: z.string().min(20),
    unique_city_angle: z.string().min(10),
    target_audience: z.array(z.string()),
    content_word_count: z.number().positive(),
    editorial_notes: z.array(z.string()),
    human_review_required: z.boolean(),
  }),
  hero: z.object({
    eyebrow: z.string(),
    heading: z.string(),
    subheading: z.string(),
    description: z.string(),
    primary_cta: z.object({
      label: z.string(),
      url: z.string(),
    }),
    secondary_cta: z.object({
      label: z.string(),
      url: z.string(),
    }),
  }),
  sections: z.array(
    z.object({
      id: z.string(),
      type: z.string(),
      heading: z.string(),
      subheading: z.string().optional(),
      content: z.array(z.string()),
      items: z.array(z.any()).optional(),
      source_references: z.array(z.any()).optional(),
    })
  ).min(5),
  regional_traditions: z.array(
    z.object({
      name: z.string(),
      description: z.string(),
      cultural_significance: z.string(),
      when_performed: z.string(),
      regional_variations: z.array(z.string()),
      family_variations_note: z.string(),
      verification_status: z.string(),
      source_references: z.array(z.any()).optional(),
    })
  ).min(2),
  services: z.array(
    z.object({
      service_name: z.string(),
      slug: z.string(),
      availability: z.enum(["available", "enquire_to_confirm", "unavailable", "not_verified"]),
      description: z.string(),
      ceremony_significance: z.string(),
      what_is_included: z.array(z.string()),
      planning_considerations: z.array(z.string()),
      cta_label: z.string(),
      cta_url: z.string(),
    })
  ).min(3),
  rituals: z.array(
    z.object({
      name: z.string(),
      meaning: z.string(),
      significance: z.string(),
      typical_sequence: z.string(),
      regional_variations: z.array(z.string()),
      important_note: z.string(),
    })
  ).min(4),
  destination_guidance: z.object({
    venue_categories: z.array(z.any()),
    venue_planning_considerations: z.array(z.string()),
    seasonal_guidance: z.array(z.any()),
    travel_guidance: z.array(z.any()),
    guest_logistics: z.array(z.string()),
  }),
  planning_checklist: z.array(
    z.object({
      stage: z.string(),
      tasks: z.array(z.string()),
    })
  ).min(3),
  faqs: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
      intent: z.string(),
      related_keywords: z.array(z.string()),
      source_references: z.array(z.any()).optional(),
    })
  ).min(10),
  internal_links: z.array(
    z.object({
      anchor_text: z.string(),
      url: z.string(),
      relationship: z.string(),
      placement_section: z.string(),
    })
  ).min(4),
  structured_data: z.object({
    recommended_schema_types: z.array(z.string()),
    json_ld: z.array(z.any()),
    validation_notes: z.array(z.string()),
  }),
  media_recommendations: z.array(
    z.object({
      section: z.string(),
      image_subject: z.string(),
      alt_text: z.string(),
      image_filename: z.string(),
      caption: z.string(),
      city_specific_visual_direction: z.string(),
    })
  ),
  research: z.object({
    sources: z.array(
      z.object({
        source_name: z.string(),
        source_url: z.string(),
        source_type: z.string(),
        claims_supported: z.array(z.string()),
        access_date: z.string(),
      })
    ).min(2),
    unverified_claims: z.array(z.string()),
    research_gaps: z.array(z.string()),
  }),
  quality_control: z.object({
    unique_content_review: z.string(),
    duplicate_content_risk: z.string(),
    search_intent_coverage: z.string(),
    factual_accuracy_review: z.string(),
    keyword_stuffing_review: z.string(),
    internal_link_review: z.string(),
    json_validation: z.string(),
    human_review_required: z.boolean(),
  }),
});

function countWords(obj: any): number {
  let count = 0;
  if (typeof obj === "string") {
    count += obj.trim().split(/\s+/).filter(Boolean).length;
  } else if (Array.isArray(obj)) {
    for (const item of obj) {
      count += countWords(item);
    }
  } else if (typeof obj === "object" && obj !== null) {
    for (const key of Object.keys(obj)) {
      if (key !== "json_ld" && key !== "source_url" && key !== "url" && key !== "image_filename") {
        count += countWords(obj[key]);
      }
    }
  }
  return count;
}

export function validateLocationFiles() {
  const dir = path.join(process.cwd(), "content", "locations");
  if (!fs.existsSync(dir)) {
    console.log("No content/locations directory found.");
    return;
  }

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "inventory.json");
  console.log(`Found ${files.length} location files in content/locations.`);

  let errorCount = 0;
  const reports = [];

  for (const file of files) {
    const filePath = path.join(dir, file);
    try {
      const raw = fs.readFileSync(filePath, "utf-8");
      const json = JSON.parse(raw);
      const parsed = locationSchema.safeParse(json);

      if (!parsed.success) {
        console.error(`❌ Validation failed for ${file}:`);
        for (const issue of parsed.error.issues) {
          console.error(`   - [${issue.path.join(".")}] ${issue.message}`);
        }
        errorCount++;
      } else {
        const actualWords = countWords(json);
        reports.push({
          city: json.location.city,
          file,
          status: json.status,
          primary_keyword: json.seo.primary_keyword,
          faqs_count: json.faqs.length,
          word_count: actualWords,
          sources_count: json.research.sources.length,
        });
      }
    } catch (e: any) {
      console.error(`❌ Parse error in ${file}:`, e.message);
      errorCount++;
    }
  }

  console.table(reports);

  if (errorCount > 0) {
    console.error(`Validation failed with ${errorCount} errors.`);
    process.exit(1);
  } else {
    console.log(`✓ All ${files.length} location files are formally valid and schema compliant!`);
  }
}

if (require.main === module) {
  validateLocationFiles();
}
