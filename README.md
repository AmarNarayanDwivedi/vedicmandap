# Premium Vedic Wedding Website

A luxury, lightweight, fully static website for Vedic wedding ceremonies, built with Next.js (App Router), TypeScript, and Tailwind CSS.

---

## How to Edit Content

This website uses a static JSON-based content management system. You do not need to touch any application code to change text, add venues, update Acharya profiles, or modify pricing.

All content lives in the `content/` folder and is validated at build time with Zod.

### Content Structure

* `content/site.json` — Brand name, domain, WhatsApp phone number, navigation, and global SEO.
* `content/packages.json` — Ceremony packages, included items, and pricing disclaimers.
* `content/faqs.json` — Global FAQs categorized by topic.
* `content/services/*.json` — Service pages (e.g., Wedding Ceremony, Engagement, Pre-Wedding, Muhurat, Post-Wedding).
* `content/traditions/*.json` — Regional tradition guides (Maharashtrian, North Indian, Marwari, Gujarati, South Indian).
* `content/rituals/*.json` — Specific sacred rituals (Saptapadi, Vivah Homa, Kanyadaan, Antarpat, etc.).
* `content/acharyas/*.json` — Acharya profiles with Gurukul credentials and languages.
* `content/ceremonies/*.json` — Real wedding case studies and photography.
* `content/destinations/*.json` — City hubs (Pune, Goa, Mumbai, Nashik).
* `content/venues/<city>/*.json` — Individual verified venue factsheets.
* `content/guides/*.mdx` — Long-form editorial guides with frontmatter.

---

### Important Flags & Content Semantics

Every content file contains two important flags:

1. `"placeholder": true | false`
   - Set to `true` whenever an item contains draft, sample, or incomplete data.
   - The build process automatically flags placeholders, adds `<meta name="robots" content="noindex">`, and excludes them from search engine sitemaps.
   - Set to `false` when verified, authentic data has been provided.

2. `"indexable": true | false`
   - Governs whether search engines should index the page once placeholders are replaced.
   - **Critical Rule for Venues**: Venue JSON files **must not** contain an `indexable`, `qualityScore`, or `tier` field. Indexability for venues is computed deterministically by `scripts/score-venues.ts` based on verification depth. Manually attempting to set `indexable: true` will deliberately fail the build.

---

### Adding New Content

To add a new Acharya, ceremony, or city destination:
1. Copy an existing JSON file in the respective folder.
2. Update the `"slug"` field (this determines the route URL, e.g. `"slug": "goa"` becomes `/destinations/goa`).
3. Fill in the fields adhering to the Zod schema in `content/schemas/`.
4. Run `npm run prebuild` to validate all references.

---

### Venue Quality Scoring & Indexability Gate

Every build deterministically scores wedding venues using `scripts/score-venues.ts`:

* **Tier A (Score ≥ 70 + Hard Requirements)**: Generates a dedicated standalone venue page, included in sitemaps, linked from city hub.
  - *Hard requirements*: At least 1 ceremony performed OR verified rules within the last 12 months, PLUS at least 3 original verified photos.
* **Tier B (Score 40–69)**: Listed on the city hub venue comparison table. No standalone page generated.
* **Tier C (Score < 40)**: Low-data draft. Not published on public pages.

Reports are automatically generated on every build:
- `reports/venue-quality.md`: Human-readable markdown audit table.
- `reports/venue-scores.json`: Build-time machine-readable scoring database.

---

### Weekly Growth Workflow

1. **Review Search Console**:
   - Check search queries and impressions for venues and cities (e.g., *"pandit for wedding at [Venue Name]"*).
2. **Graduate Tier B to Tier A**:
   - For Tier B venues showing search impressions, reach out to the venue management or perform an on-site inspection.
   - Add verified havan fire rules, sound cut-off times, 3 original photos, and at least 2 verified FAQs.
   - Run `npm run build` — the venue will automatically graduate to Tier A and receive its own standalone indexed page.
3. **Prune Underperforming Content**:
   - If a venue ceases to allow havan or changes policies, update its factsheet or set `placeholder: true`.

---

### Client Supply Checklist (Required Before Public Launch)

Per the project specification, all template layouts and placeholders are safely quarantined with `noindex`. Before removing the placeholder flags, the client must supply:

1. **Brand Identity & Contact** (`content/site.json`):
   - Replace `[BRAND_NAME]` with your official registered brand name.
   - Replace `"whatsappNumber": "919000000000"` with your official business WhatsApp phone number.
   - Update `domain` with your production URL (e.g., `https://yourdomain.com`).
2. **Real Acharya Credentials & Photographs** (`content/acharyas/` & `public/images/acharyas/`):
   - Replace placeholder profiles (`placeholder-acharya-1.json`, etc.) with real Acharya bios.
   - Supply verified Gurukul initiation credentials, years of experience, and languages spoken.
   - Replace placeholder portrait photos with authentic high-resolution images in AVIF/WebP format.
3. **Real Ceremony Case Studies & Photography** (`content/ceremonies/` & `public/images/ceremonies/`):
   - Supply authentic Vedic wedding ceremony photos (Mandap, Saptapadi, Vivah Homa, Kanyadaan).
4. **Authentic Package Pricing & Quotes** (`content/packages.json`):
   - Replace sample package dakshina / pricing tiers with actual ceremony estimates and inclusions.
5. **Transparent Marigold Torana Asset** (Optional):
   - Transparent high-resolution `.avif` / `.png` of a fresh marigold-jasmine floral garland for hero headers (placed at `public/images/ornaments/borders/Marigold Jasmine Floral Toran.avif`).

---

### Living Design System & Styleguide

View the complete interactive visual reference at:
- **URL**: `/styleguide` (or `http://localhost:3000/styleguide` in development)
- **Showcases**:
  - All 12 color tokens (Sindoor Vermilion, Sacred Marigold, Haldi Amber, Royal Emerald, Peepal Forest, Rich Gold, Sand Gold, Warm Ivory, Deep Charcoal, etc.).
  - Classical serif and modern sans-serif typography hierarchy.
  - All 9 Vedic ornament groups from the visual reference styleboard.
  - Complete 15-piece sacred icon library (Diya, Havan, Kalash, Mandap, Lotus, Shield, etc.).
  - Verification badges, traditional chips, and interactive WhatsApp concierge triggers.

---

### Build & Verification Commands

```bash
npm run prebuild     # Runs content validation, placeholder report, venue scoring, and link checks
npm run lint         # Runs Next.js Core Web Vitals ESLint rules
npm run build        # Executes full Next.js production build and SSG export
npx tsc --noEmit     # Validates full TypeScript type soundness
npm run score-venues # Generates venue quality report in reports/venue-quality.md
npm run check-links  # Validates 100% of internal links, relationships, and orphans
```

---

### Deployment

Deployable to **Vercel**, **Netlify**, **Cloudflare Pages**, or any Node.js / static hosting provider:

1. Push code to your Git repository (GitHub / GitLab).
2. Connect the repository in Vercel or your hosting dashboard.
3. Build command: `npm run build`
4. Output directory: `.next` (or standard Next.js presets).
5. No database, server environment variables, or background worker setup required!

---

## Appendix A: Words of Devotion (Client Reviews & Authenticity)

The website features a dedicated **Words of Devotion** client reflection system designed to celebrate real families while adhering strictly to search engine review guidelines and truth-in-advertising principles.

### Authenticity & Honesty Guardrails
- **Zero Fabricated Reviews**: Never publish fictional, paid, or scraped reviews. Every review must correspond to a real family served.
- **Real Names & Geographic Transparency**: Reviews must feature authentic names (displayable in both native script and Latin transliteration) and real location (city/state).
- **Documented Written Consent**: Explicit consent for public website publication must be recorded (`consentMethod`: `"whatsapp"` | `"email"` | `"written"`, `consentRecordedAt`: ISO timestamp).
- **Auditing CLI**: Run `npx tsx scripts/check-reviews.ts` to audit all reviews, verify cross-references (services, acharyas, venues), and confirm consent integrity.

### How to Add a New Client Review
1. Create a JSON file in `content/reviews/<review-slug>.json`.
2. Populate the required schema fields:
   ```json
   {
     "id": "rev-YYYY-001",
     "slug": "priya-rohit-pune",
     "displayName": {
       "latin": "Priya & Rohit Kulkarni",
       "native": "प्रिया आणि रोहित कुलकर्णी"
     },
     "place": {
       "city": "Pune",
       "state": "Maharashtra",
       "country": "India"
     },
     "ceremonyDate": "2024-12-14",
     "serviceSlug": "wedding-ceremony",
     "traditionSlug": "maharashtrian",
     "acharyaSlug": "acharya-sharma",
     "languageCode": "mr",
     "originalText": "...",
     "englishTranslation": "...",
     "headline": {
       "original": "...",
       "english": "..."
     },
     "relationshipVerified": true,
     "consentRecordedAt": "2025-01-10T12:00:00Z",
     "consentMethod": "whatsapp",
     "featured": true,
     "placeholder": false
   }
   ```
3. Set `"placeholder": false` only when written family consent is documented.
4. The system automatically includes verified reviews in the homepage carousel, city hubs, service pages, `/reviews` hub, and individual `/reviews/[slug]` story pages with rich `Review` Schema.org JSON-LD.

---

## Appendix B: Motion & Backdrop Architecture

The website features a fixed, celebratory festive backdrop with layered floating ivory sheets.

### Backdrop Layers
1. **CSS `@property` Festive Color Wash**: Multi-stop gradient transitioning smoothly between 10 section moods across 1.2s.
2. **Gold Line Mandalas**: Dual concentric Sacred Mandalas rotating continuously (160s and 220s) with scroll-linked parallax (0.18x and 0.12x).
3. **Diya Glow Pools**: Subtle ambient radial glows floating in non-linear sine paths.
4. **Drifting Marigold Petals**: Delicate SVG floral particles on desktop viewports.
5. **Silk/Paper Grain**: Inline SVG noise overlay ensuring subtle texture.

### Section Mood Palette Mapping
| Mood ID | Section | Dominant Festive Tones | Glow |
| :--- | :--- | :--- | :--- |
| `dawn` | Hero | Marigold & Saffron (`#F9D58A` → `#D9604C`) | `#FFE2A8` |
| `rose` | Wedding Journey | Rani Rose & Lotus Pink (`#F6C9C0` → `#B9506B`) | `#FFD9D2` |
| `sandalwood`| Acharyas | Vedic Chandan Gold (`#F0DDB8` → `#A97B3A`) | `#FFEFC9` |
| `peacock` | Traditions | Peacock Emerald Teal (`#BFE0D6` → `#1F6F78`) | `#D9F2EA` |
| `mehendi` | How We Plan | Mehendi Olive Leaf (`#E3E6BE` → `#6E7F3B`) | `#F2F5D2` |
| `dusk` | Pan-India Map | Twilight Purple & Amber (`#F9D3A5` → `#6D4E86`)| `#FFE3C2` |
| `gold` | Curated Packages | Temple Brass & Gold (`#F7E7C4` → `#B58A3C`) | `#FFF1CF` |
| `terracotta`| Trust Pillars | Terracotta & Sindoor (`#F4D2C3` → `#9E5648`)| `#FFE1D4` |
| `wine` | Words of Devotion| Royal Deep Wine Velvet (`#7A2F45` → `#241226`)| `#C9A468` |
| `sand` | FAQ | Sacred Ivory Sand (`#F3EBDD` → `#CDB88A`) | `#FFF6E6` |

### Performance & Accessibility Controls
- **`prefers-reduced-motion: reduce`**: Disables all rotational, parallax, and particle animations; renders static theme gradients with instant transitions.
- **Low-Power Device Guard**: Automatically detects `navigator.deviceMemory <= 4` or `hardwareConcurrency <= 4` and disables particle loops.
- **Visibility Pause**: Automatically suspends all background CSS and RAF animations when the browser tab is hidden.
- **Interactive Dev Testbed**: Preview and stress-test all 10 moods and typography contrast at `/styleguide/backdrop`.
