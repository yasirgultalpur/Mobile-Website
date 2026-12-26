# DialSpecs Upcoming Smartphones — Research & Publishing Workflow

This document defines the repeatable editorial process for discovering, verifying, auditing, and publishing upcoming and newly internationally launched smartphones on DialSpecs.com across all supported brands.

## 1. Supported Brand Scope
Monitor all 22 DialSpecs brand slugs plus sub-brands:
- Global flagships & mid-range: `samsung`, `apple`, `xiaomi`, `redmi`, `poco`, `vivo` (including `iQOO` under `vivo-iqoo-*`), `oppo`, `realme`, `oneplus`, `motorola`, `honor`, `google-pixel`, `nothing`, `huawei`, `zte-nubia`, `nokia-hmd`
- Regional & budget: `infinix`, `tecno`, `itel`, `sparx`, `vgotel`, `dcode`

Always cover base, Pro, Pro+, Ultra, Max, Lite/FE/e, Fold, and Flip variants when credibly reported or officially announced.

## 2. Source Hierarchy & Verification Policy
Never treat social media graphics or single competitor listings as confirmed facts.

| Tier | Source Type | Allowed Usage |
| --- | --- | --- |
| Tier 1 (`official`) | Manufacturer newsrooms, official spec pages, launch keynotes | Confirms `Officially Announced`, `Launched Internationally`, specs, launch country, launch date, and international price |
| Tier 2 (`certification`) | TENAA, FCC, BIS, Geekbench, 3C, Bluetooth SIG, PTA DIRBS | Confirms model existence and partial certified specs; does **not** confirm retail price |
| Tier 3 (`publication`) | Established tech publications (GSMArena, Notebookcheck, PhoneArena, FoneArena, Gizmochina, 91mobiles, etc.) | Cross-checks leaked or announced specs, variant pricing, and global release timing |

Record source provenance strictly inside `internalResearch.sources` (`label`, `url`, `type`) and set `internalResearch.lastVerifiedAt` (ISO date `YYYY-MM-DD`).

## 3. Status Lifecycle
Each entry moves cleanly through DialSpecs' status states:
1. `Rumoured` (legacy `'Rumored'` still supported) — unconfirmed leaks, supply-chain reports, or certification sightings.
2. `Expected` — recurring annual lineups with anticipated timing but unannounced hardware.
3. `Officially Announced` — confirmed by manufacturer with official specifications.
4. `Launched Internationally` — on sale in China, India, US, EU, or global markets while `pakistanLaunchStatus: 'Awaited'` and `pakistanPriceStatus: 'Not Announced'` (unless officially announced locally).
5. `Available in Pakistan` — ready to migrate into the Current Market (`Smartphone[]`) catalog once verified Pakistani retail pricing and PTA status are live.

## 4. Pre-Addition Duplicate Check (Mandatory)
Before creating any new record in `src/data/upcomingPhonesExpansion2026.ts` (or a future expansion file):
1. Search Current Market (`src/data/phones.ts`, `src/data/pakistanCatalog.ts`, `src/data/batch*Catalog.ts`) by brand + normalized model slug.
2. Search existing upcoming files (`src/data/upcomingPhonesGlobal.ts`, `src/data/upcomingPhonesRegional.ts`, `src/data/upcomingPhonesExpansion2026.ts`).
3. If the phone already exists in Current Market, do **not** add an upcoming duplicate.
4. If the phone already exists in Upcoming, update its status/specs in place instead of creating a duplicate slug.

## 5. SEO Title, Indexing & Schema Gate
- **SEO titles must match Current Market format exactly** (`buildUpcomingPhoneSeoTitle` in `src/utils/seo.ts`):
  - Non-imported: `{Name} Price in Pakistan {Year} & Specs | DialSpecs`
  - Imported (`apple`, `google-pixel`, `oneplus`, `motorola`, Samsung flagships): `{Name} Price in Pakistan {Year} – PTA & Non-PTA | DialSpecs`
  - Forbidden words in titles: `Coming Soon`, `Upcoming`, `Rumoured`, `Rumored`, `Expected`, `Launch`.
- **Never fabricate PKR prices or filler specs:**
  - Set `pakistanPriceStatus: 'Not Announced'` and `pakistanLaunchStatus: 'Awaited'` when local launch/price is unconfirmed.
  - Provide `internationalPrice`, `internationalPriceAmount`, and `internationalPriceCurrency` only when verified.
- **Indexing gate (`isUpcomingPhoneIndexable`):**
  - `Officially Announced` / `Launched Internationally` / `Available in Pakistan`: indexable with `>= 4` verified spec fields + summary (`>= 50` chars) + launch date/year or verified international price.
  - `Rumoured` / `Expected`: indexable only with `>= 6` populated spec fields + summary + year + price reference.
  - Incomplete stubs (`hasDetailedSpecs: false` or thin specs) stay `noindex, follow` automatically and are excluded from `public/sitemap.xml`.
- **Structured data:** `buildUpcomingPhoneSchema` outputs `Product` + `BreadcrumbList`, emitting `Offer` only when a verified numeric international launch price exists.

## 6. Image Policy
- Never fabricate or hotlink unverified official press photos.
- Use dedicated local assets (`src/assets/images/` or `public/upcoming-renders/<slug>.svg`).
- Clearly label renders as `AI Concept Render` or `Concept Render` until licensed official press imagery is available.

## 7. Automated Audit & Sitemap Update
After adding or updating entries:
```bash
npm exec tsx scripts/auditUpcoming.ts
npm run generate:sitemap
npm run build
```
Review every line of `scripts/auditUpcoming.ts` output:
- Zero duplicate IDs/slugs (within Upcoming and vs Current Market).
- Zero forbidden words in SEO titles.
- Zero duplicate SEO titles.
- Zero missing image assets.
- Verify intentional `noindex` stubs remain excluded from `sitemap.xml`.
