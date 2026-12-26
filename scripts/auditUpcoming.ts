import fs from 'node:fs';
import path from 'node:path';
import { UPCOMING_PHONES_EXPANSION_2026 } from '../src/data/upcomingPhonesExpansion2026';
import { UPCOMING_PHONES_GLOBAL } from '../src/data/upcomingPhonesGlobal';
import { UPCOMING_PHONES_REGIONAL } from '../src/data/upcomingPhonesRegional';
import {
  buildUpcomingPhoneSchema,
  buildUpcomingPhoneSeoTitle,
  isUpcomingPhoneIndexable,
} from '../src/utils/seo';
import { UpcomingPhone } from '../src/types/smartphone';

const ROOT = process.cwd();
const FORBIDDEN_RE = /\b(coming soon|upcoming|rumoured|rumored|expected|launch)\b/i;

function getSlug(phone: Pick<UpcomingPhone, 'id'>): string {
  return phone.id.replace(/^upcoming-/, '').toLowerCase();
}

function collectCurrentMarketSlugs(): Set<string> {
  const dataDir = path.join(ROOT, 'src', 'data');
  const slugs = new Set<string>();
  const files = fs
    .readdirSync(dataDir)
    .filter((f) => f === 'phones.ts' || f === 'pakistanCatalog.ts' || /^batch\d+Catalog\.ts$/.test(f));

  const re = /"slug":\s*"([^"]+)"|slug:\s*'([^']+)'/g;
  for (const file of files) {
    const content = fs.readFileSync(path.join(dataDir, file), 'utf8');
    let match: RegExpExecArray | null;
    while ((match = re.exec(content)) !== null) {
      const s = (match[1] ?? match[2] ?? '').trim().toLowerCase();
      if (s) slugs.add(s);
    }
  }
  return slugs;
}

const AI_RENDER_OVERRIDES: Record<string, string> = {
  'upcoming-samsung-galaxy-s27-ultra': 'src/assets/images/concept_galaxy_s27_ultra_1797420975126.webp',
  'upcoming-samsung-galaxy-z-fold8': 'src/assets/images/concept_galaxy_z_fold8_1797420976467.webp',
  'upcoming-apple-iphone-19-pro-max': 'src/assets/images/concept_iphone_19_pro_max_1797420977295.webp',
  'upcoming-google-pixel-11-pro-xl': 'src/assets/images/concept_pixel_11_pro_xl_1797420975947.webp',
  'upcoming-xiaomi-18-ultra': 'src/assets/images/concept_xiaomi_18_ultra_1797420977707.webp',
  'upcoming-nothing-phone-5': 'src/assets/images/concept_nothing_phone_5_1797420978880.webp',
  'upcoming-redmi-note-18': 'src/assets/images/redmi_note_18_concept_1798104855373.jpg',
  'upcoming-redmi-note-18-pro': 'src/assets/images/redmi_note_18_pro_concept_1798104854395.jpg',
  'upcoming-redmi-note-18-pro-max': 'src/assets/images/redmi_note_18_pro_max_concept_1798104929648.jpg',
};

const allUpcoming: UpcomingPhone[] = [
  ...UPCOMING_PHONES_EXPANSION_2026,
  ...UPCOMING_PHONES_GLOBAL,
  ...UPCOMING_PHONES_REGIONAL,
];

const currentMarketSlugs = collectCurrentMarketSlugs();

const seenIds = new Set<string>();
const dupIds: string[] = [];
const currentCollisions: string[] = [];
const titleMap = new Map<string, string[]>();
const forbiddenTitles: { id: string; title: string }[] = [];
const missingImages: string[] = [];
const invalidSchemas: string[] = [];

const statusCounts: Record<string, number> = {};
const brandNewCounts: Record<string, number> = {};
let indexableCount = 0;
const noindexList: { id: string; status: string; hasDetailedSpecs: boolean; reason: string }[] = [];

for (const phone of UPCOMING_PHONES_EXPANSION_2026) {
  brandNewCounts[phone.brand] = (brandNewCounts[phone.brand] ?? 0) + 1;
}

for (const phone of allUpcoming) {
  const slug = getSlug(phone);
  if (seenIds.has(phone.id)) dupIds.push(phone.id);
  seenIds.add(phone.id);

  if (currentMarketSlugs.has(slug)) {
    currentCollisions.push(`${phone.id} (slug: ${slug})`);
  }

  statusCounts[phone.status] = (statusCounts[phone.status] ?? 0) + 1;

  const title = buildUpcomingPhoneSeoTitle(phone);
  if (FORBIDDEN_RE.test(title)) {
    forbiddenTitles.push({ id: phone.id, title });
  }
  const existing = titleMap.get(title) ?? [];
  existing.push(phone.id);
  titleMap.set(title, existing);

  const imgRel = AI_RENDER_OVERRIDES[phone.id] ?? `public/upcoming-renders/${slug}.svg`;
  if (!fs.existsSync(path.join(ROOT, imgRel))) {
    missingImages.push(`${phone.id} -> ${imgRel}`);
  }

  const schema = buildUpcomingPhoneSchema(phone, `/upcoming/${slug}`);
  const graph = Array.isArray((schema as { '@graph'?: unknown[] })['@graph'])
    ? (schema as { '@graph': Record<string, unknown>[] })['@graph']
    : [];
  const hasProduct = graph.some((node) => node['@type'] === 'Product');
  const hasBreadcrumb = graph.some((node) => node['@type'] === 'BreadcrumbList');
  if (!hasProduct || !hasBreadcrumb) {
    invalidSchemas.push(phone.id);
  }

  if (isUpcomingPhoneIndexable(phone)) {
    indexableCount++;
  } else {
    noindexList.push({
      id: phone.id,
      status: phone.status,
      hasDetailedSpecs: phone.hasDetailedSpecs,
      reason: !phone.hasDetailedSpecs
        ? 'hasDetailedSpecs: false (stub/partial info)'
        : 'insufficient populated specs, price reference, or year',
    });
  }
}

const dupTitles = Array.from(titleMap.entries()).filter(([, ids]) => ids.length > 1);

console.log('=== DIALSPECS UPCOMING AUDIT ===');
console.log(`Current Market slugs scanned: ${currentMarketSlugs.size}`);
console.log(`Total upcoming records: ${allUpcoming.length} (existing: ${UPCOMING_PHONES_GLOBAL.length + UPCOMING_PHONES_REGIONAL.length}, new expansion: ${UPCOMING_PHONES_EXPANSION_2026.length})`);
console.log(`Indexable upcoming pages: ${indexableCount}`);
console.log(`Noindex upcoming pages: ${noindexList.length}`);
console.log('\n--- Status Breakdown (All Upcoming) ---');
console.log(JSON.stringify(statusCounts, null, 2));
console.log('\n--- New Expansion Brand Breakdown ---');
console.log(JSON.stringify(brandNewCounts, null, 2));
console.log('\n--- Noindex Pages ---');
for (const n of noindexList) {
  console.log(`  - ${n.id} [${n.status}] — ${n.reason}`);
}
console.log('\n--- Sample New Expansion SEO Titles ---');
for (const p of UPCOMING_PHONES_EXPANSION_2026.slice(0, 8)) {
  console.log(`  - ${p.id}: ${buildUpcomingPhoneSeoTitle(p)}`);
}
console.log('\n--- Quality Checks ---');
console.log(`Duplicate upcoming IDs: ${dupIds.length}`, dupIds);
console.log(`Current Market slug collisions: ${currentCollisions.length}`, currentCollisions);
console.log(`Forbidden words in SEO titles: ${forbiddenTitles.length}`, forbiddenTitles);
console.log(`Duplicate SEO titles: ${dupTitles.length}`, dupTitles);
console.log(`Missing image assets: ${missingImages.length}`, missingImages);
console.log(`Invalid Product/Breadcrumb schemas: ${invalidSchemas.length}`, invalidSchemas);

if (
  dupIds.length > 0 ||
  currentCollisions.length > 0 ||
  forbiddenTitles.length > 0 ||
  dupTitles.length > 0 ||
  missingImages.length > 0 ||
  invalidSchemas.length > 0
) {
  process.exitCode = 1;
}
