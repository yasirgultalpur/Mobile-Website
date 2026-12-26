import { BRANDS } from '../data/brands';
import { BATCH_1_PHONES } from '../data/batch1Catalog';
import { BATCH_2_PHONES } from '../data/batch2Catalog';
import { BATCH_3_PHONES } from '../data/batch3Catalog';
import { BATCH_4_PHONES } from '../data/batch4Catalog';
import { BATCH_5_PHONES } from '../data/batch5Catalog';
import { BATCH_6_PHONES } from '../data/batch6Catalog';
import { BATCH_7_PHONES } from '../data/batch7Catalog';
import { BATCH_8_PHONES } from '../data/batch8Catalog';
import { BATCH_9_PHONES } from '../data/batch9Catalog';
import { BATCH_10_PHONES } from '../data/batch10Catalog';
import { BATCH_11_PHONES } from '../data/batch11Catalog';
import { BATCH_12_PHONES } from '../data/batch12Catalog';
import { BATCH_13_PHONES } from '../data/batch13Catalog';
import { BATCH_14_PHONES } from '../data/batch14Catalog';
import { BATCH_15_PHONES } from '../data/batch15Catalog';
import { EXPANDED_PAKISTAN_PHONES } from '../data/pakistanCatalog';
import { INITIAL_PHONES } from '../data/phones';
import { SEO_GUIDES } from '../data/seoGuides';
import { UPCOMING_PHONES, getUpcomingPhoneSlug } from '../data/upcomingPhones';
import { Smartphone } from '../types/smartphone';
import { isUpcomingPhoneIndexable } from './seo';

export const DEFAULT_PUBLIC_ORIGIN = 'https://dialspecs.com';

export function getCatalogForSitemap(): Smartphone[] {
  const seenIds = new Set<string>(INITIAL_PHONES.map((p) => p.id));
  const seenSlugs = new Set<string>(INITIAL_PHONES.map((p) => p.slug));
  const merged: Smartphone[] = [...INITIAL_PHONES];

  for (const phone of [
    ...EXPANDED_PAKISTAN_PHONES,
    ...BATCH_1_PHONES,
    ...BATCH_2_PHONES,
    ...BATCH_3_PHONES,
    ...BATCH_4_PHONES,
    ...BATCH_5_PHONES,
    ...BATCH_6_PHONES,
    ...BATCH_7_PHONES,
    ...BATCH_8_PHONES,
    ...BATCH_9_PHONES,
    ...BATCH_10_PHONES,
    ...BATCH_11_PHONES,
    ...BATCH_12_PHONES,
    ...BATCH_13_PHONES,
    ...BATCH_14_PHONES,
    ...BATCH_15_PHONES,
  ]) {
    if (!seenIds.has(phone.id) && !seenSlugs.has(phone.slug)) {
      seenIds.add(phone.id);
      seenSlugs.add(phone.slug);
      merged.push(phone);
    }
  }
  return merged;
}

export function resolveCanonicalOrigin(rawOrigin?: string): string {
  const candidate = rawOrigin?.trim();
  if (!candidate) return DEFAULT_PUBLIC_ORIGIN;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.origin.replace(/\/+$/, '');
    }
  } catch {
    // Fallback to default origin
  }
  return DEFAULT_PUBLIC_ORIGIN;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeLastMod(rawDate?: string): string | undefined {
  if (!rawDate) return undefined;
  const trimmed = rawDate.trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    return trimmed.slice(0, 10);
  }
  const parsed = Date.parse(trimmed);
  if (Number.isFinite(parsed)) {
    return new Date(parsed).toISOString().slice(0, 10);
  }
  return undefined;
}

export interface SitemapUrlEntry {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  lastmod?: string;
}

export function getSitemapEntries(): SitemapUrlEntry[] {
  const entries: SitemapUrlEntry[] = [
    { path: '/', changefreq: 'daily', priority: '1.0' },
    { path: '/phones', changefreq: 'daily', priority: '0.9' },
    { path: '/compare', changefreq: 'weekly', priority: '0.8' },
  ];

  for (const guide of SEO_GUIDES) {
    entries.push({
      path: `/${guide.slug}`,
      changefreq: 'weekly',
      priority: '0.9',
    });
  }

  for (const brand of BRANDS) {
    entries.push({
      path: `/brand/${brand.slug}`,
      changefreq: 'weekly',
      priority: '0.85',
    });
    if (brand.slug === 'samsung') {
      entries.push({
        path: '/brand/samsung-flagships',
        changefreq: 'weekly',
        priority: '0.85',
      });
    }
  }

  for (const phone of getCatalogForSitemap()) {
    entries.push({
      path: `/phones/${phone.slug}`,
      changefreq: 'weekly',
      priority: '0.8',
      lastmod: normalizeLastMod(phone.updatedAt),
    });
  }

  entries.push({
    path: '/upcoming',
    changefreq: 'weekly',
    priority: '0.8',
  });

  for (const upcomingPhone of UPCOMING_PHONES) {
    if (!isUpcomingPhoneIndexable(upcomingPhone)) continue;
    entries.push({
      path: `/upcoming/${getUpcomingPhoneSlug(upcomingPhone)}`,
      changefreq: 'weekly',
      priority: '0.7',
      lastmod: normalizeLastMod(upcomingPhone.internalResearch.lastVerifiedAt),
    });
  }

  return entries;
}

export function buildSitemapXml(rawOrigin?: string): string {
  const origin = resolveCanonicalOrigin(rawOrigin);
  const entries = getSitemapEntries();

  const urlBlocks = entries
    .map((entry) => {
      const loc = `${origin}${entry.path}`;
      const lines = [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        entry.lastmod ? `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : null,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        '  </url>',
      ].filter((line): line is string => line !== null);
      return lines.join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlBlocks,
    '</urlset>',
    '',
  ].join('\n');
}

export function buildRobotsTxt(rawOrigin?: string): string {
  const origin = resolveCanonicalOrigin(rawOrigin);
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /admin/',
    'Disallow: /api/',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}
