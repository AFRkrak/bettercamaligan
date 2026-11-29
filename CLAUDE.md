# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start development server (localhost:5173)
npm run build        # TypeScript check + Vite production build
npm run lint         # Run ESLint
npm run lint:fix     # Auto-fix ESLint issues
npm run format       # Format with Prettier
npm run dev:yaml     # Convert YAML to JSON, then start dev server
npm run setup        # Interactive setup script for new installations
```

Pre-commit hook runs `lint-staged` automatically (ESLint + Prettier on staged files).

## Architecture

This is a React 19 + TypeScript + Vite app for Philippine Local Government Units (LGUs). It uses React Router, Tailwind CSS, i18next for multilingual support, and a YAML-based content system.

### Routing

`src/App.tsx` defines six routes:

- `/` — Home page
- `/services` / `/services/:category` — Services listing
- `/government` / `/government/:category` — Government section listing
- `/:documentSlug` / `/:lang/:documentSlug` — Document viewer (markdown content, used by both services and government)

### Content System

Content is stored as YAML and Markdown files under `content/`. Two parallel content trees exist:

#### Services (`content/services/`)

1. **`src/data/services.yaml`** — Top-level service categories (name, slug, icon, description). The `icon` field must be a valid Lucide React icon name.
2. **`content/services/{category-slug}/index.yaml`** — Lists pages under each category (`pages:` array with `name`, `slug`, `description`).
3. **`content/services/{category-slug}/{page-slug}.md`** — Actual markdown content for each service page.

When adding a new service category, you must:

- Add an entry to `src/data/services.yaml`
- Create `content/services/{slug}/index.yaml`
- Add the static import and mapping entry to `src/data/yamlLoader.ts` (`categoryIndexMap`)

#### Government (`content/government/`)

1. **`src/data/government.yaml`** — Top-level government categories (name, slug, icon, description).
2. **`content/government/{category-slug}/index.yaml`** — Lists pages under each category.
3. **`content/government/{category-slug}/{page-slug}.md`** — Markdown content for each department/office page.

When adding a new government category, you must:

- Add an entry to `src/data/government.yaml`
- Create `content/government/{slug}/index.yaml`
- Add the static import and mapping entry to `src/data/yamlLoader.ts` (`govCategoryIndexMap`)

Markdown files are loaded dynamically via `import()` in `src/lib/markdownLoader.ts`. The title is extracted from the first `# Heading` and the description from the first paragraph.

#### Companion JSON files

A markdown page can have an optional companion JSON file with the same slug (e.g. `executive.md` + `executive.json`). The loader attempts to import the JSON and passes it to `interpolate()`, which replaces `{PLACEHOLDER}` tokens in the markdown. Resolution order: JSON value → `VITE_<KEY>` env var → unchanged token.

Example: `{MAYOR}` in the markdown is replaced with the `MAYOR` value from `executive.json`, or `VITE_MAYOR` if no JSON file exists.

### Internationalization

- i18next with `HttpBackend` loads translation files from `public/locales/{lang}/common.json`
- Language detection order: `localStorage` → `navigator` → `htmlTag`
- Fallback language: `en`
- Supported languages are defined in `src/types/index.ts` (`LanguageType`)
- Currently only `public/locales/en/common.json` exists

### Environment Variables

Site identity comes from `src/lib/site.ts` (`SITE_NAME` = BetterCamaligan, `GOVERNMENT_NAME` = Camaligan). `VITE_SITE_NAME` and `VITE_GOVERNMENT_NAME` override them; the Vercel project currently sets no env vars. See `env.example`.

### UI Components

Reusable primitives live in `src/components/ui/`: `Section`, `Heading`, `Text`, `Card`, `ListItem`, `Breadcrumbs`, `ScrollToTop`. Use these instead of raw HTML elements for consistency.

### Code Style

- Single quotes, 2-space indentation, trailing commas (ES5), semicolons, 80-char line width (enforced by Prettier)
- Arrow functions omit parens for single arguments

## Project status (BetterCamaligan)

Community-run portal for the **Municipality of Camaligan, Camarines Sur** (Bicol Region), part of the BetterGov.ph / BetterLGU effort. It is **not** the official LGU site; never describe it as official.

- **Live:** https://bettercamaligan.vercel.app (Vercel Hobby, auto-deploys `main`). Owner: `@AFRkrak`.
- **Workflow:** one branch per change, then a pull request that the owner reviews and merges. Don't push to `main` directly.
- **Credit:** the owner wants to do the work themselves, with Claude coaching (research, drafts, explanations). If Claude commits, the author is the owner (`AFRkrak`), branch names have no `claude/` prefix, and commits and PRs carry no Claude mention (no `Assisted-by`, "Generated with Claude Code" or `Co-Authored-By` lines), as the owner asked on 2026-11-29.
- **BetterLGU Directory:** registration is pending at jmacj/better-lgu-directory#521 (🟡 Work in Progress). Change the row to 🟢 Active once the content is complete.

### Content rules

- Publish only facts confirmed by an official source, and cite the source on the page. Leave out anything unconfirmed, especially phone numbers, fees and names.
- AI-drafted research (Gemini, ChatGPT, Claude) is a lead, not a source. Gemini's research got 3 of the 8 councilor names wrong, so check every name against the DILG list.
- Avoid "City" wording (Camaligan is a municipality; its council is the Sangguniang Bayan) and gendered pronouns for officials.

### Verified sources

| Topic                       | Source                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Officials 2025–2028         | DILG Region V Masterlist of Local Officials 2025–2028 (region5.dilg.gov.ph)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Officials 2022–2025         | DILG Region V List of Local Officials 2022–2025                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Hotlines, email, Facebook   | camaligan.gov.ph/contact-us (blocks automated fetching; the owner supplied a screenshot on 2026-11-29)                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Services, fees and steps    | LGU Camaligan Citizen's Charter **2019** (1st edition), camaligan.gov.ph/citizen-charter. PDF page = charter page + 1. Pages must say fees may have changed since 2019.                                                                                                                                                                                                                                                                                                                                                                                               |
| Population 2024 census      | PSA, 2024 Census of Population, Region V Statistical Table (psa.gov.ph/statistics/population-and-housing/stat-tables), Tables 1–2 Camarines Sur: 25,218 people, 5,895 households, as of July 1, 2024.                                                                                                                                                                                                                                                                                                                                                                 |
| Barangay boundaries (map)   | NAMRIA and PSA via OCHA COD-AB (CC BY-IGO, credit required), from faeldon/philippines-json-maps (MIT), PSGC 2026-3Q, hires. In `src/data/camaligan-barangays.json`; the town outline (red border, outside dimmed) is `src/data/camaligan-outline.json` from the same source. It matches the owner's Google Earth check on 2026-11-29: Sua and Dugcal end at the Bicol River; Tarosanan and San Francisco are south of it. Never trace from Google Maps or Google Earth (copyrighted). Approximate, not a survey; shapes total about 6 km², not the official 4.68 km². |
| Founding year (1795, 1902)  | Dominador Marcaida Jr., "Camaligan Town and Municipality History" (Academia, 2016), as cited by Wikipedia. Founded June 5, 1795 (petition for a resident curate); municipality in 1902. Still wanted: an LGU source (photo of the "Dagos po Camaligan 1795" welcome arch, or the LGU site or Facebook page).                                                                                                                                                                                                                                                          |
| Barangays, area, population | PhilAtlas (philatlas.com/luzon/r05/camarines-sur/camaligan.html): 13 barangays, 4.68 km², 25,036 people (2020 census), ZIP 4401.                                                                                                                                                                                                                                                                                                                                                                                                                                      |

### History to know

- The starter template's service pages described **Lapu-Lapu City, Cebu** (old Mayor names, barangays, colleges, AI citation markers). They were deleted in PR #4. `STARTER-KIT-SUMMARY.md` and `scripts/setup-starter-kit.js` still mention Lapu-Lapu or Cebu on purpose, as history and as a generic example.
- Unverified service links are **commented out** in each `content/services/*/index.yaml`. Uncomment one only after writing its `.md` page from an official source. Sections with no pages show a "being prepared" notice (`CategoryPage.tsx`).
- `Document.tsx` allows `tel:` links on top of react-markdown's default URL filter.
- "Dagos po!" (Bikol for "Welcome!") greets visitors on the home page, with a "Since 1795" badge. Say "founded 1795", never "municipality since 1795".
- Look: navy masthead with gold accents and a Kaushan Script tagline font (Google Fonts, taglines only).
- The home page is the "Dagos po!" greeting, then the map (`ExploreSection`, shared with `/explore`), then Services and Government.
- `/explore` is an interactive Leaflet map (satellite by default, Esri road and place labels on top, floating details card, search) (lazy-loaded, so Leaflet stays out of the main bundle). Census numbers for it and the home page facts bar live in `src/data/barangays.ts`; keep them in sync with `barangays.md`. Base maps: OpenStreetMap tiles and Esri World Imagery with Esri road names, credited on the map. Esri's place-name layer is left out on purpose: it puts barangay names in the wrong places.
- Speed: pages other than Home are lazy-loaded; the map shows `MapPlaceholder` while Leaflet loads, and starts on the street map when the visitor has data saver on or a slow connection.
- Motion: `Reveal` (fade in on scroll), `CountUp`, `.press` (tap feedback) and page fade-ins. All of it turns off when the visitor's device asks for reduced motion.
- Don't use the official municipal seal or photos from camaligan.gov.ph without written permission from the LGU: the site is community-run, and the photos may belong to others.

### Done

- PR #1: branding defaults, community-run wording, Sangguniang Bayan naming
- PR #2: officials from DILG 2025–2028 (Executive and Legislative pages)
- PR #3: emergency hotlines page (`/services/disaster-preparedness/emergency-hotlines`)
- PR #4: 11 service pages from the Citizen's Charter; new "Certificates, Clearances and Taxes" section
- PR #5: Lapu-Lapu examples removed from the developer docs
- PR #6: these project status notes
- PR #7: closed; the owner redid it as PR #8
- PR #8: new Government section "About Camaligan" (`content/government/about-camaligan/`) with a Municipal profile page and a Barangays page (13 barangays, 2020 and 2015 populations)
- PR #9: 2024 census figures (PSA Region V Statistical Table) on the Municipal profile and Barangays pages

### To do

1. More Citizen's Charter services: agriculture (seeds and fertilizer, veterinary, fingerlings), building and occupancy permits, zoning clearances, marriage application, senior/PWD/solo parent IDs.
2. Barangay officials (Punong Barangay, kagawad, SK chair) for the Barangays page, from an official source such as a DILG list.
3. Ex officio Sangguniang Bayan members (Liga ng mga Barangay and SK Federation presidents), not yet published anywhere checked.
4. Performance: done on the redesign branch (main bundle 1.27 MB to 278 KB, 88 KB gzip). Keep `src/lib/categoryIcons.ts` in use: never `import * as` from lucide-react.
5. Map: add verified places (municipal hall, health centers, schools) as pins, each from an official source. Photos: use the owner's own photos, or LGU photos only with written permission.
6. Template leftovers to review: the News, Guides, Reports, Public Consultations and Transparency government categories, and the Department of Education/Health/Transportation entries in `src/data/government.yaml`.
