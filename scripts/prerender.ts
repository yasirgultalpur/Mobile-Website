import fs from 'node:fs';
import path from 'node:path';
import { BRANDS, IQOO_LANDING_META, SAMSUNG_FLAGSHIPS_LANDING_META } from '../src/data/brands';
import { SEEDED_MARKET_PRICE_RANGES } from '../src/data/marketPrices';
import { getFreshOnePlusPage } from '../src/data/oneplusFreshPages';
import { getPhoneEditorialDossier } from '../src/data/oneplusPilotDossiers';
import {
  FOOTER_POPULAR_COMPARISONS,
  POPULAR_COMPARISONS,
  PopularComparisonEntry,
  getPopularComparisonPath,
  getPopularComparisonsForPhone,
} from '../src/data/popularComparisons';
import { SEO_GUIDES } from '../src/data/seoGuides';
import { UPCOMING_PHONES, getUpcomingPhoneSlug } from '../src/data/upcomingPhones';
import { imageMediaRepository } from '../src/services/imageMediaRepository';
import { MarketPriceRangeEntry } from '../src/types/marketPrice';
import { BrandLandingMeta, Smartphone, UpcomingPhone } from '../src/types/smartphone';
import {
  formatPkr,
  getPositivePrice,
  getPrimaryVariant,
  sanitizeImageUrl,
} from '../src/utils/formatters';
import {
  buildPhoneFaqs,
  getPhoneDisplayName,
  getPhoneSeoDisplayName,
  getPublicPhoneSummary,
  getPublicPhoneWarranty,
  isIqooModel,
  isPtaEligibleBrand,
  matchesBrandLandingFilter,
} from '../src/utils/ptaPolicy';
import {
  buildComparisonInsights,
  buildPhoneInsights,
  selectRivalPhone,
} from '../src/utils/editorialInsights';
import {
  buildCanonicalComparePath,
  buildCompareSeo,
  buildGuideSchema,
  buildHomeSchema,
  buildPhoneProductSchema,
  buildPhoneSeoDescription,
  buildPhoneSeoTitle,
  buildUpcomingHubSchema,
  buildUpcomingPhoneSchema,
  buildUpcomingPhoneSeoDescription,
  buildUpcomingPhoneSeoTitle,
  isConceptImageUrl,
  isConceptSvgUrl,
  isImageRemovalTestSlug,
  isUpcomingPhoneIndexable,
  resolveAbsoluteUrl,
  resolveCatalogListingSeo,
  resolveUpcomingSeoYear,
} from '../src/utils/seo';
import { getCatalogForSitemap } from '../src/utils/sitemap';

const SITE_ORIGIN = 'https://dialspecs.com';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const INDEX_PATH = path.join(DIST_DIR, 'index.html');
const APP_FALLBACK_PATH = path.join(DIST_DIR, 'app.html');
const PRERENDER_MARKER = 'data-prerendered="true"';
const FORBIDDEN_UPCOMING_TITLE_RE =
  /\b(coming soon|upcoming|rumoured|rumored|expected|leaked|predicted|announced)\b/i;

const HOME_TITLE = 'DialSpecs – Mobile Prices in Pakistan 2026 & Full Specs';
const HOME_DESCRIPTION =
  'DialSpecs – Explore Technology. Compare 2026 smartphone specifications, Pakistani market prices (PKR), cameras, processors, and battery life across leading brands.';

interface PrerenderRoute {
  routePath: string;
  outRelPath: string;
  routeType: 'home' | 'hub' | 'guide' | 'brand' | 'phone' | 'upcoming-phone' | 'compare-pair';
  title: string;
  description: string;
  robots: string;
  ogType: 'website' | 'product';
  image?: string;
  omitImage?: boolean;
  structuredData?: Record<string, unknown>;
  bodyHtml: string;
  verifyPhone?: {
    displayName: string;
    expectedPrice?: string;
    expectedChipset: string;
    expectedBattery: string;
  };
  verifyUpcoming?: {
    model: string;
  };
  verifyCompare?: {
    nameA: string;
    nameB: string;
    slugA: string;
    slugB: string;
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJsonForScript(obj: Record<string, unknown>): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function routePathToOutRelPath(routePath: string): string {
  if (routePath === '/') return 'index.html';
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  if (!clean) return 'index.html';
  return `${clean}.html`;
}

function replaceOrThrow(
  html: string,
  pattern: RegExp,
  replacement: string | ((match: string, ...args: string[]) => string),
  label: string
): string {
  const globalFlags = pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`;
  const matches = html.match(new RegExp(pattern.source, globalFlags));
  if (!matches || matches.length !== 1) {
    throw new Error(
      `Template tag check failed for "${label}": expected exactly 1 match, found ${matches ? matches.length : 0}.`
    );
  }
  if (typeof replacement === 'function') {
    return html.replace(pattern, replacement);
  }
  return html.replace(pattern, () => replacement);
}

function upsertHeadTag(
  html: string,
  pattern: RegExp,
  newTag: string,
  insertBefore = '</head>'
): string {
  const globalFlags = pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`;
  const globalPattern = new RegExp(pattern.source, globalFlags);
  const matches = html.match(globalPattern);
  if (matches && matches.length > 0) {
    // Replace first match and remove any accidental duplicates
    let replaced = false;
    return html.replace(globalPattern, () => {
      if (!replaced) {
        replaced = true;
        return newTag;
      }
      return '';
    });
  }
  const idx = html.indexOf(insertBefore);
  if (idx === -1) {
    throw new Error(`Could not find "${insertBefore}" in dist/index.html template.`);
  }
  return `${html.slice(0, idx)}    ${newTag}\n  ${html.slice(idx)}`;
}

function renderHtmlFromTemplate(template: string, route: PrerenderRoute): string {
  const normalizedPath = route.routePath === '/' ? '/' : route.routePath.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;
  const ogImage = route.omitImage ? undefined : resolveAbsoluteUrl(route.image);

  let html = template;

  // Mark <html> as prerendered so repeated runs never overwrite dist/app.html with prerendered output
  if (!html.includes(PRERENDER_MARKER)) {
    html = replaceOrThrow(
      html,
      /<html\b([^>]*)>/i,
      (_match, attrs) => `<html${attrs} ${PRERENDER_MARKER}>`,
      '<html>'
    );
  }

  // Replace core metadata strictly in place (zero duplicates)
  html = replaceOrThrow(
    html,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(route.title)}</title>`,
    '<title>'
  );
  html = replaceOrThrow(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
    'meta[name="description"]'
  );
  html = upsertHeadTag(
    html,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/gi,
    `<meta name="robots" content="${escapeHtml(route.robots)}" />`
  );
  html = upsertHeadTag(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/gi,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );

  // OpenGraph
  html = upsertHeadTag(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/gi,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`
  );
  html = upsertHeadTag(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/gi,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`
  );
  html = upsertHeadTag(
    html,
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/gi,
    `<meta property="og:type" content="${escapeHtml(route.ogType)}" />`
  );
  html = upsertHeadTag(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/gi,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  if (route.omitImage) {
    html = html.replace(/\s*<meta\s+property="og:image(?::(?:width|height|alt))?"\s+content="[^"]*"\s*\/?>/gi, '');
  } else {
    html = upsertHeadTag(
      html,
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/gi,
      `<meta property="og:image" content="${escapeHtml(ogImage!)}" />`
    );
  }

  // Twitter
  html = upsertHeadTag(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/gi,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
  );
  html = upsertHeadTag(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/gi,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
  );
  if (route.omitImage) {
    html = html.replace(/\s*<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/gi, '');
  } else {
    html = upsertHeadTag(
      html,
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/gi,
      `<meta name="twitter:image" content="${escapeHtml(ogImage!)}" />`
    );
  }

  // JSON-LD #structured-data
  const ldPattern =
    /<script\s+id="structured-data"\s+type="application\/ld\+json">[\s\S]*?<\/script>/gi;
  if (route.structuredData) {
    const ldBlock = `<script id="structured-data" type="application/ld+json">${escapeJsonForScript(
      route.structuredData
    )}</script>`;
    html = upsertHeadTag(html, ldPattern, ldBlock);
  } else {
    html = html.replace(ldPattern, '');
  }

  // Semantic static HTML fallback inside <div id="root"> (cleanly replaced by createRoot on mount)
  html = replaceOrThrow(
    html,
    /<div\s+id="root"><\/div>/i,
    `<div id="root">${route.bodyHtml}</div>`,
    '<div id="root"></div>'
  );

  return html;
}

function buildFooterLinksHtml(): string {
  const brandLinks = [
    ...BRANDS.slice(0, 12).map((b) => `<a href="/brand/${escapeHtml(b.slug)}">${escapeHtml(b.name)}</a>`),
    '<a href="/brand/iqoo">iQOO</a>',
  ].join(' · ');
  const guideLinks = SEO_GUIDES.slice(0, 6)
    .map((g) => `<a href="/${escapeHtml(g.slug)}">${escapeHtml(g.shortTitle)}</a>`)
    .join(' · ');
  const compareLinks = FOOTER_POPULAR_COMPARISONS.map(
    (pair) =>
      `<a href="${escapeHtml(getPopularComparisonPath(pair))}">${escapeHtml(pair.label)}</a>`
  ).join(' · ');
  return `<footer style="padding:1.5rem;border-top:1px solid #dbe4f3;font-size:0.875rem"><p><a href="/">Home</a> · <a href="/phones">All Smartphones</a> · <a href="/compare">Compare Phones</a> · <a href="/upcoming">Upcoming Phones</a></p><p>Brands: ${brandLinks}</p><p>Guides: ${guideLinks}</p><p>Popular Comparisons: ${compareLinks}</p></footer>`;
}

function wrapStaticShell(mainHtml: string, breadcrumbHtml = ''): string {
  return `<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">${breadcrumbHtml}<main>${mainHtml}</main>${buildFooterLinksHtml()}</div>`;
}

function buildHomeBody(phones: Smartphone[]): string {
  const brandList = BRANDS.map(
    (b) => `<li><a href="/brand/${escapeHtml(b.slug)}">${escapeHtml(b.name)} Mobile Prices in Pakistan</a></li>`
  ).join('');
  const guideList = SEO_GUIDES.map(
    (g) => `<li><a href="/${escapeHtml(g.slug)}">${escapeHtml(g.shortTitle)}</a></li>`
  ).join('');
  const featured = phones
    .slice(0, 24)
    .map((p) => {
      const name = getPhoneDisplayName(p);
      const price = getPositivePrice(getPrimaryVariant(p)?.pricePkr ?? p.pricePkr);
      return `<li><a href="/phones/${escapeHtml(p.slug)}">${escapeHtml(name)}</a>${price ? ` — ${escapeHtml(formatPkr(price))}` : ''}</li>`;
    })
    .join('');

  const popularCompareList = POPULAR_COMPARISONS.slice(0, 12)
    .map(
      (pair) =>
        `<li><a href="${escapeHtml(getPopularComparisonPath(pair))}">${escapeHtml(pair.label)}</a></li>`
    )
    .join('');

  return wrapStaticShell(
    `<h1>Smartphone Specs &amp; Prices in Pakistan (2026)</h1>
<p>${escapeHtml(HOME_DESCRIPTION)}</p>
<section><h2>Popular Smartphones</h2><ul>${featured}</ul></section>
<section><h2>Popular Comparisons</h2><ul>${popularCompareList}</ul></section>
<section><h2>Browse by Brand</h2><ul>${brandList}<li><a href="/brand/samsung-flagships">Samsung Flagships</a></li><li><a href="/brand/iqoo">iQOO Mobile Prices in Pakistan</a></li></ul></section>
<section><h2>Buying Guides</h2><ul>${guideList}</ul></section>
<section><h2>Explore More</h2><p><a href="/phones">Browse All ${phones.length} Smartphones</a> · <a href="/compare">Compare Phones</a> · <a href="/upcoming">Upcoming Smartphones</a></p></section>`
  );
}

function buildPhonesHubBody(phones: Smartphone[]): string {
  const brandLinks = BRANDS.map(
    (b) => `<li><a href="/brand/${escapeHtml(b.slug)}">${escapeHtml(b.name)}</a></li>`
  ).join('');
  const phoneItems = phones
    .slice(0, 60)
    .map((p) => {
      const name = getPhoneDisplayName(p);
      const price = getPositivePrice(getPrimaryVariant(p)?.pricePkr ?? p.pricePkr);
      return `<li><a href="/phones/${escapeHtml(p.slug)}">${escapeHtml(name)}</a>${price ? ` — ${escapeHtml(formatPkr(price))}` : ''}</li>`;
    })
    .join('');
  return wrapStaticShell(
    `<h1>All Mobile Prices in Pakistan 2026</h1>
<p>Browse ${phones.length} smartphone specifications, PKR market prices, cameras, processors, and battery endurance on DialSpecs.</p>
<section><h2>Brands</h2><ul>${brandLinks}<li><a href="/brand/samsung-flagships">Samsung Flagships</a></li><li><a href="/brand/iqoo">iQOO</a></li></ul></section>
<section><h2>Popular Models</h2><ul>${phoneItems}</ul></section>`,
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>All Smartphones</span></nav>`
  );
}

function buildCompareHubBody(phones: Smartphone[]): string {
  const popularPairs = POPULAR_COMPARISONS.map(
    (pair) =>
      `<li><a href="${escapeHtml(getPopularComparisonPath(pair))}">${escapeHtml(pair.label)}</a></li>`
  ).join('');
  const popular = phones
    .slice(0, 12)
    .map((p) => `<li><a href="/phones/${escapeHtml(p.slug)}">${escapeHtml(getPhoneDisplayName(p))}</a></li>`)
    .join('');
  return wrapStaticShell(
    `<h1>Compare Smartphone Specs &amp; Prices in Pakistan</h1>
<p>Compare up to 3 smartphones side by side across display, processor, camera sensors, battery life, and PKR pricing on DialSpecs.</p>
<section><h2>Popular Smartphone Comparisons (${POPULAR_COMPARISONS.length})</h2><ul>${popularPairs}</ul></section>
<section><h2>Popular Phones to Compare</h2><ul>${popular}</ul></section>`,
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Compare Phones</span></nav>`
  );
}

function buildComparePairBody(
  phoneA: Smartphone,
  phoneB: Smartphone,
  relatedPairs: PopularComparisonEntry[]
): string {
  const nameA = getPhoneDisplayName(phoneA);
  const nameB = getPhoneDisplayName(phoneB);
  const varA = getPrimaryVariant(phoneA);
  const varB = getPrimaryVariant(phoneB);
  const priceA = getPositivePrice(varA?.pricePkr ?? phoneA.pricePkr);
  const priceB = getPositivePrice(varB?.pricePkr ?? phoneB.pricePkr);
  const ptaA = isPtaEligibleBrand(phoneA.brandSlug);
  const ptaB = isPtaEligibleBrand(phoneB.brandSlug);
  const nonPtaA = ptaA ? getPositivePrice(varA?.nonPtaPricePkr ?? phoneA.nonPtaPricePkr) : undefined;
  const nonPtaB = ptaB ? getPositivePrice(varB?.nonPtaPricePkr ?? phoneB.nonPtaPricePkr) : undefined;

  const formatVariantsSummary = (p: Smartphone, ptaEligible: boolean): string => {
    if (p.variants.length === 0) return priceSummaryOrDash(getPositivePrice(p.pricePkr));
    return p.variants
      .map((v) => {
        const vp = getPositivePrice(v.pricePkr);
        const vn = ptaEligible ? getPositivePrice(v.nonPtaPricePkr) : undefined;
        return `${v.label}${vp ? ` (${formatPkr(vp)})` : ''}${vn ? ` / Non-PTA ${formatPkr(vn)}` : ''}`;
      })
      .join('; ');
  };

  const priceSummaryOrDash = (value?: number): string =>
    value !== undefined ? formatPkr(value) : '—';

  const comparisonRows: [string, string, string][] = [
    ['Brand', phoneA.brand, phoneB.brand],
    ['Price in Pakistan (PKR)', priceSummaryOrDash(priceA), priceSummaryOrDash(priceB)],
    ...(ptaA || ptaB
      ? [
          [
            'Non-PTA Price (PKR)',
            nonPtaA !== undefined ? formatPkr(nonPtaA) : 'N/A',
            nonPtaB !== undefined ? formatPkr(nonPtaB) : 'N/A',
          ] as [string, string, string],
          [
            'PTA Status',
            ptaA ? phoneA.ptaStatus : 'Standard / Official',
            ptaB ? phoneB.ptaStatus : 'Standard / Official',
          ] as [string, string, string],
        ]
      : []),
    ['Available Variants', formatVariantsSummary(phoneA, ptaA), formatVariantsSummary(phoneB, ptaB)],
    [
      'Display',
      `${phoneA.specs.display.sizeInches}" ${phoneA.specs.display.type}, ${phoneA.specs.display.resolution}, ${phoneA.specs.display.refreshRateHz}Hz`,
      `${phoneB.specs.display.sizeInches}" ${phoneB.specs.display.type}, ${phoneB.specs.display.resolution}, ${phoneB.specs.display.refreshRateHz}Hz`,
    ],
    ['Processor', phoneA.specs.performance.chipset, phoneB.specs.performance.chipset],
    [
      'CPU / GPU',
      `${phoneA.specs.performance.cpu} / ${phoneA.specs.performance.gpu}`,
      `${phoneB.specs.performance.cpu} / ${phoneB.specs.performance.gpu}`,
    ],
    ['Operating System', phoneA.specs.performance.os, phoneB.specs.performance.os],
    [
      'RAM Options',
      `${phoneA.specs.memory.ramOptionsGb.join(' / ')} GB`,
      `${phoneB.specs.memory.ramOptionsGb.join(' / ')} GB`,
    ],
    [
      'Storage Options',
      `${phoneA.specs.memory.storageOptionsGb.join(' / ')} GB (${phoneA.specs.memory.storageType})`,
      `${phoneB.specs.memory.storageOptionsGb.join(' / ')} GB (${phoneB.specs.memory.storageType})`,
    ],
    ['Rear Camera', phoneA.specs.camera.rearSetup, phoneB.specs.camera.rearSetup],
    ['Front Camera', phoneA.specs.camera.frontDetails, phoneB.specs.camera.frontDetails],
    [
      'Battery',
      `${phoneA.specs.battery.capacityMah} mAh`,
      `${phoneB.specs.battery.capacityMah} mAh`,
    ],
    [
      'Charging',
      phoneA.specs.battery.wiredChargingW > 0 ? `${phoneA.specs.battery.wiredChargingW}W Wired` : 'Standard',
      phoneB.specs.battery.wiredChargingW > 0 ? `${phoneB.specs.battery.wiredChargingW}W Wired` : 'Standard',
    ],
    ['Network', phoneA.specs.connectivity.network, phoneB.specs.connectivity.network],
    ['SIM', phoneA.specs.connectivity.sim, phoneB.specs.connectivity.sim],
    ['Warranty', getPublicPhoneWarranty(phoneA), getPublicPhoneWarranty(phoneB)],
    ['Release Date', phoneA.releaseDate, phoneB.releaseDate],
  ];

  const tableRowsHtml = comparisonRows
    .map(
      ([label, valA, valB]) =>
        `<tr><th scope="row">${escapeHtml(label)}</th><td>${escapeHtml(valA)}</td><td>${escapeHtml(valB)}</td></tr>`
    )
    .join('');

  const relatedHtml =
    relatedPairs.length > 0
      ? `<section><h2>More Popular Comparisons</h2><ul>${relatedPairs
          .map(
            (p) =>
              `<li><a href="${escapeHtml(getPopularComparisonPath(p))}">${escapeHtml(p.label)}</a></li>`
          )
          .join('')}</ul></section>`
      : '';

  const priceLineA = priceA !== undefined ? ` (${formatPkr(priceA)})` : '';
  const priceLineB = priceB !== undefined ? ` (${formatPkr(priceB)})` : '';
  const comparisonInsights = buildComparisonInsights([phoneA, phoneB]);

  const prosConsHtml = comparisonInsights.perPhone
    .map(
      (item) => `<section>
<h3>${escapeHtml(item.displayName)}</h3>
<p><strong>Pros:</strong></p>
<ul>${item.pros.map((pro) => `<li>${escapeHtml(pro)}</li>`).join('')}</ul>
<p><strong>Cons:</strong></p>
<ul>${item.cons.map((con) => `<li>${escapeHtml(con)}</li>`).join('')}</ul>
</section>`
    )
    .join('');

  const compareFaqHtml =
    comparisonInsights.faqs.length > 0
      ? `<section><h2>Frequently Asked Questions</h2><dl>${comparisonInsights.faqs
          .map((faq) => `<dt>${escapeHtml(faq.question)}</dt><dd>${escapeHtml(faq.answer)}</dd>`)
          .join('')}</dl></section>`
      : '';

  return wrapStaticShell(
    `<article>
<h1>${escapeHtml(nameA)} vs ${escapeHtml(nameB)}</h1>
<p>Side-by-side smartphone comparison between <a href="/phones/${escapeHtml(phoneA.slug)}">${escapeHtml(nameA)}</a>${escapeHtml(priceLineA)} and <a href="/phones/${escapeHtml(phoneB.slug)}">${escapeHtml(nameB)}</a>${escapeHtml(priceLineB)} in Pakistan across display, processor, cameras, battery endurance, charging speed, and PKR pricing.</p>
<section>
<h2>Full Specification Comparison</h2>
<table>
<thead><tr><th scope="col">Specification</th><th scope="col"><a href="/phones/${escapeHtml(phoneA.slug)}">${escapeHtml(nameA)}</a></th><th scope="col"><a href="/phones/${escapeHtml(phoneB.slug)}">${escapeHtml(nameB)}</a></th></tr></thead>
<tbody>${tableRowsHtml}</tbody>
</table>
</section>
<section>
<h2>Comparison Verdict &amp; Pros/Cons</h2>
<p>${escapeHtml(comparisonInsights.verdict)}</p>
${prosConsHtml}
</section>
${compareFaqHtml}
<section>
<h2>Explore Individual Pages</h2>
<ul>
<li><a href="/phones/${escapeHtml(phoneA.slug)}">${escapeHtml(nameA)} Full Specs &amp; Price in Pakistan</a></li>
<li><a href="/phones/${escapeHtml(phoneB.slug)}">${escapeHtml(nameB)} Full Specs &amp; Price in Pakistan</a></li>
<li><a href="/brand/${escapeHtml(phoneA.brandSlug)}">All ${escapeHtml(phoneA.brand)} Phones</a></li>
${phoneA.brandSlug !== phoneB.brandSlug ? `<li><a href="/brand/${escapeHtml(phoneB.brandSlug)}">All ${escapeHtml(phoneB.brand)} Phones</a></li>` : ''}
<li><a href="/compare">Compare More Smartphones</a></li>
</ul>
</section>
${relatedHtml}
</article>`,
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/compare">Compare Phones</a> / <span>${escapeHtml(nameA)} vs ${escapeHtml(nameB)}</span></nav>`
  );
}

const FOREIGN_CURRENCY_RE =
  /\b(?:CNY|USD|EUR|GBP|INR|RMB|AED|JPY|KRW|yuan|dollars?|euros?)\b|[\$¥₹£€]/i;

function hasPkrExpectedPrice(value?: string): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed || /^not available yet/i.test(trimmed)) return false;
  return !FOREIGN_CURRENCY_RE.test(trimmed);
}

function sanitizeUpcomingSummary(text: string): string {
  return text
    .replace(/\s*International launch price starts at CNY\s*[\d,]+(?:\s+in\s+China)?;\s*/gi, ' ')
    .replace(/\s*Starts at CNY\s*[\d,]+(?:\s+in\s+China)?;\s*/gi, ' ')
    .replace(/\s*Starts at CNY\s*[\d,]+(?:\s+in\s+China)?\.?/gi, '')
    .replace(/\s*China starting price is CNY\s*[\d,]+\.?/gi, '')
    .replace(/\s+starting at CNY\s*[\d,]+/gi, '')
    .replace(/\s+at CNY\s*[\d,]+/gi, '')
    .replace(/\s*,\s*CNY\s*[\d,]+/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+\./g, '.')
    .replace(/\s+;/g, ';')
    .trim();
}

function buildUpcomingHubBody(indexableUpcoming: UpcomingPhone[]): string {
  const items = indexableUpcoming
    .map((u) => {
      const slug = getUpcomingPhoneSlug(u);
      const priceNote =
        (u.trialDossier?.priceOutlook.amountPkr ?? u.priceCalculation?.amountPkr)
          ? ` — Expected (Not Official): ${escapeHtml((u.trialDossier?.priceOutlook.amountPkr ?? u.priceCalculation?.amountPkr)!)}`
          : u.pakistanPriceStatus !== 'Not Announced' && hasPkrExpectedPrice(u.expectedPriceRangePkr)
          ? ` — Expected (Not Official): ${escapeHtml(u.expectedPriceRangePkr!)}`
          : ' — Pakistan Price Not Announced';
      return `<li><a href="/upcoming/${escapeHtml(slug)}">${escapeHtml(u.brand)} ${escapeHtml(u.model)}</a> (${escapeHtml(u.status)})${priceNote}</li>`;
    })
    .join('');
  return wrapStaticShell(
    `<h1>Upcoming Smartphones in Pakistan (2026–2027)</h1>
<p>Browse ${indexableUpcoming.length} internationally launched, officially announced, and rumoured smartphones awaiting official Pakistan availability.</p>
<section><h2>All Upcoming &amp; Awaited Models</h2><ul>${items}</ul></section>`,
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Upcoming Phones</span></nav>`
  );
}

function buildBrandBody(
  brandMeta: BrandLandingMeta,
  matchedPhones: Smartphone[],
  upcomingForBrand: UpcomingPhone[]
): string {
  const phoneItems = matchedPhones
    .slice(0, 60)
    .map((p) => {
      const name = getPhoneDisplayName(p);
      const price = getPositivePrice(getPrimaryVariant(p)?.pricePkr ?? p.pricePkr);
      return `<li><a href="/phones/${escapeHtml(p.slug)}">${escapeHtml(name)}</a>${price ? ` — ${escapeHtml(formatPkr(price))}` : ''}</li>`;
    })
    .join('');
  const upcomingItems = upcomingForBrand
    .map(
      (u) =>
        `<li><a href="/upcoming/${escapeHtml(getUpcomingPhoneSlug(u))}">${escapeHtml(u.brand)} ${escapeHtml(u.model)}</a> (${escapeHtml(u.status)})</li>`
    )
    .join('');

  return wrapStaticShell(
    `<h1>${escapeHtml(brandMeta.name)} Mobile Prices in Pakistan 2026</h1>
<p>${escapeHtml(brandMeta.editorialOverview)}</p>
<p><strong>Channel:</strong> ${escapeHtml(brandMeta.availabilityLabel)} · <strong>PTA Summary:</strong> ${escapeHtml(brandMeta.ptaSummary)}</p>
<section><h2>${escapeHtml(brandMeta.name)} Smartphones (${matchedPhones.length})</h2><ul>${phoneItems}</ul></section>
${upcomingItems ? `<section><h2>Upcoming ${escapeHtml(brandMeta.name)} Models</h2><ul>${upcomingItems}</ul></section>` : ''}`,
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/phones">All Smartphones</a> / <span>${escapeHtml(brandMeta.name)}</span></nav>`
  );
}

function buildGuideBody(
  guide: (typeof SEO_GUIDES)[number],
  matches: ReturnType<(typeof SEO_GUIDES)[number]['selectPhones']>
): string {
  const listItems = matches
    .slice(0, 24)
    .map(
      (m) =>
        `<li><a href="/phones/${escapeHtml(m.phone.slug)}">${escapeHtml(getPhoneDisplayName(m.phone))}</a> — ${escapeHtml(m.priceHeadline)} (${escapeHtml(m.eligibilityLabel)})</li>`
    )
    .join('');
  const faqItems = guide.faqs
    .slice(0, 6)
    .map((f) => `<dt>${escapeHtml(f.question)}</dt><dd>${escapeHtml(f.answer)}</dd>`)
    .join('');
  const related = guide.relatedSlugs
    .map((slug) => {
      const target = SEO_GUIDES.find((g) => g.slug === slug);
      if (!target) return '';
      return `<li><a href="/${escapeHtml(target.slug)}">${escapeHtml(target.shortTitle)}</a></li>`;
    })
    .filter(Boolean)
    .join('');

  return wrapStaticShell(
    `<h1>${escapeHtml(guide.h1)}</h1>
<p>${escapeHtml(guide.intro)}</p>
<section><h2>Top Matching Smartphones</h2><ul>${listItems}</ul></section>
${faqItems ? `<section><h2>Frequently Asked Questions</h2><dl>${faqItems}</dl></section>` : ''}
${related ? `<section><h2>Related Guides</h2><ul>${related}</ul></section>` : ''}`,
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/phones">Guides &amp; Best Phones</a> / <span>${escapeHtml(guide.shortTitle)}</span></nav>`
  );
}

function buildPhoneBody(
  phone: Smartphone,
  marketRanges: MarketPriceRangeEntry[],
  relatedPhones: Smartphone[],
  rivalPhone?: Smartphone
): { bodyHtml: string; expectedPrice?: string } {
  const displayName = getPhoneDisplayName(phone);
  const ptaEligible = isPtaEligibleBrand(phone.brandSlug);
  const primaryVariant = getPrimaryVariant(phone);
  const primaryPrice = getPositivePrice(primaryVariant?.pricePkr ?? phone.pricePkr);
  const nonPtaPrice = ptaEligible
    ? getPositivePrice(primaryVariant?.nonPtaPricePkr ?? phone.nonPtaPricePkr)
    : undefined;
  const priceLabel = primaryPrice !== undefined ? formatPkr(primaryPrice) : undefined;
  const summary = getPublicPhoneSummary(phone);
  const warranty = getPublicPhoneWarranty(phone);
  const freshPage = getFreshOnePlusPage(phone.slug);
  const dossier = freshPage ? undefined : getPhoneEditorialDossier(phone.slug);
  const faqs = freshPage?.faqs ?? dossier?.faqs ?? buildPhoneFaqs(phone, marketRanges);

  const variantsHtml =
    phone.variants.length > 0
      ? `<ul>${phone.variants
          .map((v) => {
            const vp = getPositivePrice(v.pricePkr);
            const vn = ptaEligible ? getPositivePrice(v.nonPtaPricePkr) : undefined;
            return `<li>${escapeHtml(v.label)}${vp ? ` — ${escapeHtml(formatPkr(vp))}` : ''}${vn ? ` (Non-PTA: ${escapeHtml(formatPkr(vn))})` : ''}</li>`;
          })
          .join('')}</ul>`
      : '';

  const specRows: [string, string][] = [
    [
      'Display',
      `${phone.specs.display.sizeInches}" ${phone.specs.display.type}, ${phone.specs.display.resolution}, ${phone.specs.display.refreshRateHz}Hz`,
    ],
    ['Processor', phone.specs.performance.chipset],
    ['CPU / GPU', `${phone.specs.performance.cpu} / ${phone.specs.performance.gpu}`],
    ['Operating System', phone.specs.performance.os],
    ['RAM Options', `${phone.specs.memory.ramOptionsGb.join(' / ')} GB`],
    ['Storage Options', `${phone.specs.memory.storageOptionsGb.join(' / ')} GB (${phone.specs.memory.storageType})`],
    ['Rear Camera', phone.specs.camera.rearSetup],
    ['Front Camera', phone.specs.camera.frontDetails],
    [
      'Battery',
      `${phone.specs.battery.capacityMah} mAh${phone.specs.battery.wiredChargingW > 0 ? ` · ${phone.specs.battery.wiredChargingW}W Wired` : ''}`,
    ],
    ['Network', phone.specs.connectivity.network],
    ['SIM', phone.specs.connectivity.sim],
    ...(ptaEligible ? [['PTA Status', phone.ptaStatus] as [string, string]] : []),
    ['Warranty', warranty],
    ['Release Date', phone.releaseDate],
  ];

  const specsTable = `<table><tbody>${specRows
    .map(([k, v]) => `<tr><th scope="row">${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
    .join('')}</tbody></table>`;

  const relatedHtml =
    relatedPhones.length > 0
      ? `<section><h2>More ${escapeHtml(phone.brand)} Smartphones</h2><ul>${relatedPhones
          .map((rp) => {
            const rPrice = getPositivePrice(getPrimaryVariant(rp)?.pricePkr ?? rp.pricePkr);
            return `<li><a href="/phones/${escapeHtml(rp.slug)}">${escapeHtml(getPhoneDisplayName(rp))}</a>${rPrice ? ` — ${escapeHtml(formatPkr(rPrice))}` : ''}</li>`;
          })
          .join('')}</ul></section>`
      : '';

  const faqHtml =
    !freshPage && faqs.length > 0
      ? `<section><h2>Frequently Asked Questions</h2><dl>${(dossier ? faqs : faqs.slice(0, 5))
          .map((f) => `<dt>${escapeHtml(f.question)}</dt><dd>${escapeHtml(f.answer)}</dd>`)
          .join('')}</dl></section>`
      : '';

  const phoneComparisons = getPopularComparisonsForPhone(phone.slug, 6);
  const comparisonsHtml =
    phoneComparisons.length > 0
      ? `<section><h2>Popular Comparisons for ${escapeHtml(displayName)}</h2><ul>${phoneComparisons
          .map(
            (pair) =>
              `<li><a href="${escapeHtml(getPopularComparisonPath(pair))}">${escapeHtml(pair.label)}</a></li>`
          )
          .join('')}</ul></section>`
      : '';

  const insights = buildPhoneInsights(phone);
  const verdictHtml = dossier
    ? `<section>
<h2>${escapeHtml(displayName)} Overview</h2>
<p>Updated ${escapeHtml(dossier.lastUpdated)}</p>
<p>${escapeHtml(dossier.overview)}</p>
<h3>Pakistan Price &amp; Channel Basis</h3>
<p>${escapeHtml(dossier.priceBasis)}</p>
${dossier.specsHighlights
  .map((item) => `<h3>${escapeHtml(item.label)}</h3><p>${escapeHtml(item.detail)}</p>`)
  .join('\n')}
</section>
<section>
<h2>${escapeHtml(dossier.predecessorComparison.heading)}</h2>
<p>${escapeHtml(dossier.predecessorComparison.relationNote)}</p>
<table><thead><tr><th scope="col">Specification</th><th scope="col">${escapeHtml(dossier.predecessorComparison.comparisonName)}</th><th scope="col">${escapeHtml(displayName)}</th></tr></thead><tbody>${dossier.predecessorComparison.rows
        .map(
          (row) =>
            `<tr><th scope="row">${escapeHtml(row.spec)}</th><td>${escapeHtml(row.baseline)}</td><td>${escapeHtml(row.current)}</td></tr>`
        )
        .join('')}</tbody></table>
</section>
<section>
<h2>Strengths &amp; Limitations</h2>
<h3>Strengths</h3>
<ul>${dossier.strengths.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
<h3>Limitations</h3>
<ul>${dossier.limitations.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
<p>Strengths and limitations are derived directly from published hardware specifications, not independent lab or hands-on testing.</p>
</section>
<section>
<h2>Specification Sources</h2>
<ul>${dossier.sources
        .map(
          (src) =>
            `<li><a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(src.label)}</a></li>`
        )
        .join('')}</ul>
</section>`
    : `<section>
<h2>Quick Verdict &amp; Key Takeaways</h2>
<p>${escapeHtml(insights.verdict)}</p>
<h3>Strengths (Pros)</h3>
<ul>${insights.pros.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
<h3>Trade-offs (Cons)</h3>
<ul>${insights.cons.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
</section>`;

  const rivalCompareHtml = rivalPhone
    ? `<p><a href="${escapeHtml(buildCanonicalComparePath([phone.slug, rivalPhone.slug]))}">Compare ${escapeHtml(displayName)} vs ${escapeHtml(getPhoneDisplayName(rivalPhone))}</a></p>`
    : '';

  const freshEditorialHtml = freshPage
    ? `<section aria-labelledby="fresh-overview-heading">
<h2 id="fresh-overview-heading">${escapeHtml(displayName)} Overview</h2>
<p>Updated ${escapeHtml(freshPage.lastUpdated)}</p>
<p>${escapeHtml(freshPage.releaseBadge)}</p>
<p>${escapeHtml(freshPage.introParagraph)}</p>
<dl>${freshPage.keyMetrics
        .map(
          (m) =>
            `<div><dt>${escapeHtml(m.label)}</dt><dd>${escapeHtml(m.value)}</dd><dd>${escapeHtml(m.note)}</dd></div>`
        )
        .join('')}</dl>
</section>
<section aria-labelledby="fresh-spec-facts-heading">
<h2 id="fresh-spec-facts-heading">Model-Specific Specifications</h2>
<p>${freshPage.specFacts.length} tracked points</p>
${freshPage.specFacts
  .map(
    (item) =>
      `<div><h3>${escapeHtml(item.category)}: ${escapeHtml(item.value)}</h3><span>${escapeHtml(item.evidence)}</span><p>${escapeHtml(item.explanation)}</p></div>`
  )
  .join('\n')}
</section>
<section aria-labelledby="fresh-breakdown-heading">
<h2 id="fresh-breakdown-heading">In-Depth Hardware &amp; Market Breakdown</h2>
${freshPage.sections
  .map(
    (sec) =>
      `<div id="fresh-${escapeHtml(sec.id)}"><h3>${escapeHtml(sec.heading)}</h3>${sec.paragraphs
        .map((para) => `<p>${escapeHtml(para)}</p>`)
        .join('')}</div>`
  )
  .join('\n')}
</section>
<section aria-labelledby="fresh-comparison-heading">
<h2 id="fresh-comparison-heading">${escapeHtml(freshPage.comparison.heading)}</h2>
<p>${escapeHtml(freshPage.comparison.relationNote)}</p>
<table><thead><tr><th scope="col">Specification</th><th scope="col">${escapeHtml(freshPage.comparison.baselineName)}</th><th scope="col">${escapeHtml(displayName)}</th></tr></thead><tbody>${freshPage.comparison.rows
        .map(
          (row) =>
            `<tr><th scope="row">${escapeHtml(row.spec)}</th><td>${escapeHtml(row.baseline)}</td><td>${escapeHtml(row.current)}</td></tr>`
        )
        .join('')}</tbody></table>
</section>
<section aria-labelledby="fresh-pros-cons-heading">
<h2 id="fresh-pros-cons-heading">Advantages &amp; Limitations</h2>
<h3>Advantages</h3>
<ul>${freshPage.advantages.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
<h3>Limitations</h3>
<ul>${freshPage.limitations.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
<p>Advantages and limitations derive solely from published hardware specifications and official product documentation, not hands-on or lab testing.</p>
</section>
<section aria-labelledby="fresh-faq-heading">
<h2 id="fresh-faq-heading">Frequently Asked Questions</h2>
${freshPage.faqs
  .map(
    (faq) =>
      `<div><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></div>`
  )
  .join('\n')}
</section>
<section aria-labelledby="fresh-changelog-heading">
<h2 id="fresh-changelog-heading">Change Log</h2>
<p>Last updated: ${escapeHtml(freshPage.lastUpdated)}</p>
<ul>${freshPage.changeLog
        .map(
          (entry) =>
            `<li><strong>${escapeHtml(entry.date)}:</strong> ${escapeHtml(entry.note)}</li>`
        )
        .join('')}</ul>
</section>
<section aria-labelledby="fresh-sources-heading">
<h2 id="fresh-sources-heading">Official Manufacturer Sources</h2>
<ul>${freshPage.sources
        .map(
          (src) =>
            `<li><a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(src.label)}</a></li>`
        )
        .join('')}</ul>
</section>`
    : undefined;

  const h1Text = freshPage
    ? freshPage.h1
    : `${displayName} Price in Pakistan 2026 & Specifications`;

  const bodyHtml = wrapStaticShell(
    `<article>
<h1>${escapeHtml(h1Text)}</h1>
<p>${escapeHtml(summary)}</p>
<section>
<h2>Price in Pakistan</h2>
<p><strong>${escapeHtml(priceLabel ?? 'Check local market availability')}</strong>${ptaEligible ? ` (${escapeHtml(phone.ptaStatus)})` : ''}${nonPtaPrice ? ` · Non-PTA: ${escapeHtml(formatPkr(nonPtaPrice))}` : ''}</p>
${variantsHtml}
${rivalCompareHtml}
</section>
<section>
<h2>Full Specifications</h2>
${specsTable}
</section>
${freshEditorialHtml ?? verdictHtml}
${comparisonsHtml}
${faqHtml}
${relatedHtml}
</article>`,
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/brand/${escapeHtml(phone.brandSlug)}">${escapeHtml(phone.brand)}</a>${isIqooModel(phone) ? ' / <a href="/brand/iqoo">iQOO</a>' : ''} / <span>${escapeHtml(displayName)}</span></nav>`
  );

  return { bodyHtml, expectedPrice: priceLabel };
}

function buildUpcomingPhoneBody(phone: UpcomingPhone): string {
  const displayName = getPhoneSeoDisplayName({
    brand: phone.brand,
    brandSlug: phone.brandSlug,
    model: phone.model,
  });
  const year = resolveUpcomingSeoYear(phone);
  const ds = phone.detailedSpecs;
  const dossier = phone.trialDossier;
  const priceCalc = dossier?.priceOutlook ?? phone.priceCalculation;
  const hasPrice = priceCalc
    ? Boolean(priceCalc.amountPkr?.trim())
    : phone.pakistanPriceStatus !== 'Not Announced' && hasPkrExpectedPrice(phone.expectedPriceRangePkr);
  const displayPrice = priceCalc?.amountPkr ?? phone.expectedPriceRangePkr;
  const pakistanPriceLabel = hasPrice
    ? `Expected (Not Official): ${displayPrice!}`
    : 'Not enough data yet';
  const headingText = hasPrice
    ? `${displayName} Price in Pakistan ${year} & Specifications`
    : `${displayName} Launch Date & Specifications (${year})`;
  const iqooPhone = isIqooModel(phone);
  const brandHref = iqooPhone ? '/brand/iqoo' : `/brand/${phone.brandSlug}`;
  const brandLabel = iqooPhone ? 'iQOO' : phone.brand;

  const specRows: [string, string][] = [
    ['Status', `${phone.status} (${phone.announcementStatus})`],
    ['Launch Window', phone.expectedLaunch],
    ...(phone.launchCountry ? [['Launch Country', phone.launchCountry] as [string, string]] : []),
    ['Pakistan Price', pakistanPriceLabel],
    ['Pakistan Launch', phone.pakistanLaunchStatus ?? 'Unconfirmed'],
    ...(ds
      ? ([
          ['Display', ds.display.value],
          ['Processor', ds.chipset.value],
          ['RAM', ds.ram.value],
          ['Storage', ds.storage.value],
          ['Main Camera', ds.mainCamera.value],
          ['Front Camera', ds.frontCamera.value],
          ['Battery', ds.battery.value],
          ['Charging', ds.charging.value],
          ['Operating System', ds.os.value],
        ] as [string, string][])
      : []),
  ];

  const specsTable = `<table><tbody>${specRows
    .map(([k, v]) => `<tr><th scope="row">${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
    .join('')}</tbody></table>`;

  const cleanSummary = sanitizeUpcomingSummary(dossier?.statusParagraph ?? phone.summaryNote);
  const conceptFigureHtml =
    phone.expectedImageUrl && isConceptSvgUrl(phone.expectedImageUrl)
      ? `<figure><img src="${escapeHtml(phone.expectedImageUrl)}" alt="${escapeHtml(displayName)} concept render" width="800" height="600" /><figcaption>Concept render — illustrative pre-launch artwork; final retail design may differ.</figcaption></figure>`
      : phone.expectedImageUrl && isConceptImageUrl(phone.expectedImageUrl)
      ? `<figure><img src="${escapeHtml(phone.expectedImageUrl)}" alt="${escapeHtml(displayName)} AI concept — not official" width="800" height="600" /><figcaption>AI Concept — Not Official. Illustrative pre-launch artwork; not the confirmed retail design.</figcaption></figure>`
      : '';

  const dossierHtml = dossier
    ? `<section><h2>Model-Specific Expectations</h2><ul>${dossier.expectations
        .map(
          (item) =>
            `<li><strong>${escapeHtml(item.category)}:</strong> ${escapeHtml(item.value)} [<span>${escapeHtml(item.label)}</span>] — ${escapeHtml(item.explanation)}</li>`
        )
        .join('')}</ul></section>
<section><h2>Comparison vs ${escapeHtml(dossier.predecessorComparison.predecessorName)}</h2><table><thead><tr><th scope="col">Specification</th><th scope="col">${escapeHtml(dossier.predecessorComparison.predecessorName)}</th><th scope="col">${escapeHtml(displayName)}</th></tr></thead><tbody>${dossier.predecessorComparison.rows
        .map(
          (row) =>
            `<tr><th scope="row">${escapeHtml(row.spec)}</th><td>${escapeHtml(row.predecessor)}</td><td>${escapeHtml(row.upcoming)}</td></tr>`
        )
        .join('')}</tbody></table></section>
<section><h2>Pakistan Price Outlook &amp; Calculation</h2><p><strong>${escapeHtml(dossier.priceOutlook.amountPkr ?? 'Not enough data yet')}</strong> (${escapeHtml(dossier.priceOutlook.statusLabel)} · Confidence: ${escapeHtml(dossier.priceOutlook.confidence)})</p><p><strong>Basis:</strong> ${escapeHtml(dossier.priceOutlook.marketBasis)}</p>${dossier.priceOutlook.inputs && dossier.priceOutlook.inputs.length > 0 ? `<table><thead><tr><th scope="col">Model</th><th scope="col">Variant</th><th scope="col">Launch Date</th><th scope="col">Launch Price</th><th scope="col">Source</th></tr></thead><tbody>${dossier.priceOutlook.inputs.map((inp) => `<tr><td>${escapeHtml(inp.model)}</td><td>${escapeHtml(inp.variant)}</td><td>${escapeHtml(inp.launchDate)}</td><td>${escapeHtml(inp.pricePkr)}</td><td><a href="${escapeHtml(inp.sourceUrl)}">${escapeHtml(inp.sourceLabel)}</a></td></tr>`).join('')}</tbody></table>` : ''}${dossier.priceOutlook.calculation ? `<p><strong>Calculation:</strong> ${escapeHtml(dossier.priceOutlook.calculation)}</p>` : ''}${dossier.priceOutlook.sources.length > 0 ? `<ul>${dossier.priceOutlook.sources.map((s) => `<li><a href="${escapeHtml(s.url)}">${escapeHtml(s.label)}</a></li>`).join('')}</ul>` : ''}</section>
<section><h2>Change Log</h2><p><strong>Last Updated:</strong> ${escapeHtml(dossier.lastUpdated)}</p><ul>${dossier.changeLog
        .map((c) => `<li><strong>${escapeHtml(c.date)}:</strong> ${escapeHtml(c.note)}</li>`)
        .join('')}</ul></section>`
    : '';

  const standalonePriceHtml =
    !dossier && phone.priceCalculation
      ? `<section><h2>Pakistan Price Outlook &amp; Calculation</h2><p><strong>${escapeHtml(phone.priceCalculation.amountPkr ?? 'Not enough data yet')}</strong> (${escapeHtml(phone.priceCalculation.statusLabel)} · Confidence: ${escapeHtml(phone.priceCalculation.confidence)})</p><p><strong>Basis:</strong> ${escapeHtml(phone.priceCalculation.marketBasis)}</p>${phone.priceCalculation.inputs && phone.priceCalculation.inputs.length > 0 ? `<table><thead><tr><th scope="col">Model</th><th scope="col">Variant</th><th scope="col">Launch Date</th><th scope="col">Launch Price</th><th scope="col">Source</th></tr></thead><tbody>${phone.priceCalculation.inputs.map((inp) => `<tr><td>${escapeHtml(inp.model)}</td><td>${escapeHtml(inp.variant)}</td><td>${escapeHtml(inp.launchDate)}</td><td>${escapeHtml(inp.pricePkr)}</td><td><a href="${escapeHtml(inp.sourceUrl)}">${escapeHtml(inp.sourceLabel)}</a></td></tr>`).join('')}</tbody></table>` : ''}${phone.priceCalculation.calculation ? `<p><strong>Calculation:</strong> ${escapeHtml(phone.priceCalculation.calculation)}</p>` : ''}${phone.priceCalculation.sources.length > 0 ? `<ul>${phone.priceCalculation.sources.map((s) => `<li><a href="${escapeHtml(s.url)}">${escapeHtml(s.label)}</a></li>`).join('')}</ul>` : ''}</section>`
      : '';

  return wrapStaticShell(
    `<article>
<h1>${escapeHtml(headingText)}</h1>
${conceptFigureHtml}
<p><strong>Status:</strong> ${escapeHtml(phone.status)}</p>
<p>${escapeHtml(cleanSummary)}</p>
${dossierHtml}
${standalonePriceHtml}
<section><h2>Specifications &amp; Availability</h2>${specsTable}</section>
<p><a href="/upcoming">Browse All Upcoming Smartphones</a> · <a href="${escapeHtml(brandHref)}">More ${escapeHtml(brandLabel)} Phones</a></p>
</article>`,
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/upcoming">Upcoming Phones</a> / <a href="${escapeHtml(brandHref)}">${escapeHtml(brandLabel)}</a> / <span>${escapeHtml(phone.model)}</span></nav>`
  );
}

function validateGeneratedHtml(html: string, route: PrerenderRoute): string[] {
  const errors: string[] = [];
  const label = `${route.routePath} (${route.outRelPath})`;

  const titleMatches = html.match(/<title>([\s\S]*?)<\/title>/gi) ?? [];
  if (titleMatches.length !== 1) {
    errors.push(`${label}: expected 1 <title>, found ${titleMatches.length}`);
  } else {
    const inner = titleMatches[0].replace(/<\/?title>/gi, '').trim();
    if (!inner) errors.push(`${label}: empty <title>`);
  }

  const descMatches = html.match(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/gi) ?? [];
  if (descMatches.length !== 1) {
    errors.push(`${label}: expected 1 meta[name="description"], found ${descMatches.length}`);
  }

  const canonicalMatches = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"\s*\/?>/gi) ?? [];
  const expectedCanonical = `${SITE_ORIGIN}${route.routePath === '/' ? '/' : route.routePath.replace(/\/+$/, '')}`;
  if (canonicalMatches.length !== 1) {
    errors.push(`${label}: expected 1 canonical link, found ${canonicalMatches.length}`);
  } else {
    const hrefMatch = canonicalMatches[0].match(/href="([^"]*)"/i);
    const actualHref = hrefMatch?.[1] ?? '';
    if (actualHref !== expectedCanonical) {
      errors.push(`${label}: canonical mismatch (${actualHref} !== ${expectedCanonical})`);
    }
  }

  const robotsMatches = html.match(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/gi) ?? [];
  if (robotsMatches.length !== 1) {
    errors.push(`${label}: expected 1 meta[name="robots"], found ${robotsMatches.length}`);
  }

  const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) ?? [];
  if (h1Matches.length !== 1) {
    errors.push(`${label}: expected 1 <h1>, found ${h1Matches.length}`);
  }

  const ldMatch = html.match(
    /<script\s+id="structured-data"\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i
  );
  if (route.structuredData) {
    if (!ldMatch) {
      errors.push(`${label}: missing #structured-data JSON-LD`);
    } else {
      try {
        JSON.parse(ldMatch[1]);
      } catch (err) {
        errors.push(`${label}: invalid JSON-LD (${(err as Error).message})`);
      }
    }
  }

  if (!html.includes(PRERENDER_MARKER)) {
    errors.push(`${label}: missing ${PRERENDER_MARKER}`);
  }

  if (route.verifyPhone) {
    const lower = html.toLowerCase();
    if (!lower.includes(route.verifyPhone.displayName.toLowerCase())) {
      errors.push(`${label}: phone HTML missing display name "${route.verifyPhone.displayName}"`);
    }
    if (route.verifyPhone.expectedPrice && !html.includes(route.verifyPhone.expectedPrice)) {
      errors.push(`${label}: phone HTML missing price "${route.verifyPhone.expectedPrice}"`);
    }
    if (!html.includes(escapeHtml(route.verifyPhone.expectedChipset)) && !html.includes(route.verifyPhone.expectedChipset)) {
      errors.push(`${label}: phone HTML missing chipset "${route.verifyPhone.expectedChipset}"`);
    }
    if (!html.includes(route.verifyPhone.expectedBattery)) {
      errors.push(`${label}: phone HTML missing battery "${route.verifyPhone.expectedBattery}"`);
    }
  }

  if (route.verifyUpcoming) {
    if (FORBIDDEN_UPCOMING_TITLE_RE.test(route.title)) {
      errors.push(`${label}: forbidden word in upcoming SEO title "${route.title}"`);
    }
    if (!html.toLowerCase().includes(route.verifyUpcoming.model.toLowerCase())) {
      errors.push(`${label}: upcoming HTML missing model "${route.verifyUpcoming.model}"`);
    }
  }

  if (route.verifyCompare) {
    if (route.title.length >= 60) {
      errors.push(
        `${label}: compare <title> must be < 60 chars, got ${route.title.length} ("${route.title}")`
      );
    }
    const lower = html.toLowerCase();
    if (!lower.includes(route.verifyCompare.nameA.toLowerCase())) {
      errors.push(`${label}: compare HTML missing phone A "${route.verifyCompare.nameA}"`);
    }
    if (!lower.includes(route.verifyCompare.nameB.toLowerCase())) {
      errors.push(`${label}: compare HTML missing phone B "${route.verifyCompare.nameB}"`);
    }
    if (!html.includes('<table>') || !html.includes('<th scope="row">Display</th>')) {
      errors.push(`${label}: compare HTML missing full specification comparison table`);
    }
  }

  // Enforce strict PKR-only currency policy on all prerendered upcoming pages and hub
  if (route.routeType === 'upcoming-phone' || route.routePath === '/upcoming') {
    const contentWithoutInlineJs = html
      .replace(/<script(?![^>]*id="structured-data")[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '');
    const foreignMatch = contentWithoutInlineJs.match(FOREIGN_CURRENCY_RE);
    if (foreignMatch) {
      errors.push(`${label}: foreign currency mention found in upcoming HTML ("${foreignMatch[0]}")`);
    }
    if (ldMatch) {
      try {
        const parsed = JSON.parse(ldMatch[1]) as { '@graph'?: Record<string, unknown>[] };
        const nodes = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
        for (const node of nodes) {
          const nodeType = (node as Record<string, unknown>)['@type'];
          if (route.routeType === 'upcoming-phone' && nodeType === 'Product') {
            errors.push(`${label}: upcoming page JSON-LD must use WebPage, not Product`);
          }
          const offers = (node as Record<string, unknown>).offers as
            | { priceCurrency?: string }
            | { priceCurrency?: string }[]
            | undefined;
          const offerList = Array.isArray(offers) ? offers : offers ? [offers] : [];
          if (route.routeType === 'upcoming-phone' && offerList.length > 0) {
            errors.push(`${label}: upcoming page JSON-LD must not contain Offer nodes`);
          }
          for (const offer of offerList) {
            if (offer?.priceCurrency && offer.priceCurrency !== 'PKR') {
              errors.push(`${label}: non-PKR JSON-LD Offer (${offer.priceCurrency})`);
            }
          }
        }
      } catch {
        // Already reported above
      }
    }
  }

  return errors;
}

function main() {
  const startedAt = Date.now();

  if (!fs.existsSync(INDEX_PATH)) {
    throw new Error(`Missing Vite build output: ${INDEX_PATH}. Run vite build first.`);
  }

  const currentIndexHtml = fs.readFileSync(INDEX_PATH, 'utf8');
  let templateHtml: string;

  // Safeguard: NEVER overwrite dist/app.html with a prerendered file, and NEVER use a prerendered file as the SPA template
  if (currentIndexHtml.includes(PRERENDER_MARKER)) {
    if (!fs.existsSync(APP_FALLBACK_PATH)) {
      throw new Error(
        'dist/index.html is already prerendered and dist/app.html is missing. Run a clean vite build first.'
      );
    }
    templateHtml = fs.readFileSync(APP_FALLBACK_PATH, 'utf8');
    if (templateHtml.includes(PRERENDER_MARKER)) {
      throw new Error('dist/app.html is unexpectedly marked as prerendered.');
    }
  } else {
    templateHtml = currentIndexHtml;
    fs.writeFileSync(APP_FALLBACK_PATH, templateHtml, 'utf8');
  }

  // Load bundled catalog data and fail loudly if anything is missing/empty
  const phones = getCatalogForSitemap();
  if (!phones.length || phones.length < 1000) {
    throw new Error(`Bundled phone catalog check failed: expected >= 1000 phones, got ${phones.length}.`);
  }
  if (!BRANDS.length || BRANDS.length < 22) {
    throw new Error(`Brand catalog check failed: expected >= 22 brands, got ${BRANDS.length}.`);
  }
  if (!SEO_GUIDES.length || SEO_GUIDES.length < 20) {
    throw new Error(`SEO guides check failed: expected >= 20 guides, got ${SEO_GUIDES.length}.`);
  }
  if (!UPCOMING_PHONES.length || UPCOMING_PHONES.length < 64) {
    throw new Error(`Upcoming catalog check failed: expected >= 64 phones, got ${UPCOMING_PHONES.length}.`);
  }

  // Build lookup map of seeded market price ranges by phoneId
  const rangesByPhoneId = new Map<string, MarketPriceRangeEntry[]>();
  for (const entry of SEEDED_MARKET_PRICE_RANGES) {
    if (!entry.phoneId) continue;
    const bucket = rangesByPhoneId.get(entry.phoneId) ?? [];
    bucket.push(entry);
    rangesByPhoneId.set(entry.phoneId, bucket);
  }

  const indexableUpcoming = UPCOMING_PHONES.filter(isUpcomingPhoneIndexable).sort(
    (a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model)
  );

  const routes: PrerenderRoute[] = [];

  // 1. Homepage (/)
  routes.push({
    routePath: '/',
    outRelPath: 'index.html',
    routeType: 'home',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    robots: 'index, follow',
    ogType: 'website',
    image: '/og-dialspecs.jpg',
    structuredData: buildHomeSchema(),
    bodyHtml: buildHomeBody(phones),
  });

  // 2. /phones hub
  const phonesHubSeo = resolveCatalogListingSeo({
    brandSlug: 'all',
    phones,
  });
  routes.push({
    routePath: '/phones',
    outRelPath: routePathToOutRelPath('/phones'),
    routeType: 'hub',
    title: phonesHubSeo.title,
    description: phonesHubSeo.description,
    robots: phonesHubSeo.robots,
    ogType: 'website',
    image: '/og-dialspecs.jpg',
    structuredData: phonesHubSeo.structuredData,
    bodyHtml: buildPhonesHubBody(phones),
  });

  // 3. /compare hub
  const compareSeo = buildCompareSeo([], '/compare');
  routes.push({
    routePath: '/compare',
    outRelPath: routePathToOutRelPath('/compare'),
    routeType: 'hub',
    title: compareSeo.title,
    description: compareSeo.description,
    robots: 'index, follow',
    ogType: 'website',
    image: '/og-dialspecs.jpg',
    structuredData: compareSeo.structuredData,
    bodyHtml: buildCompareHubBody(phones),
  });

  // 4. /upcoming hub
  routes.push({
    routePath: '/upcoming',
    outRelPath: routePathToOutRelPath('/upcoming'),
    routeType: 'hub',
    title: 'Upcoming Phones in Pakistan 2026–2027 | DialSpecs',
    description: `Browse ${indexableUpcoming.length} upcoming smartphones in Pakistan with expected release windows, preliminary specifications, and tentative PKR price ranges on DialSpecs.`,
    robots: 'index, follow',
    ogType: 'website',
    image: '/og-dialspecs.jpg',
    structuredData: buildUpcomingHubSchema(
      indexableUpcoming.map((item) => ({
        slug: getUpcomingPhoneSlug(item),
        name: `${item.brand} ${item.model}`,
      }))
    ),
    bodyHtml: buildUpcomingHubBody(indexableUpcoming),
  });

  // 5. All 20 SEO guides
  for (const guide of SEO_GUIDES) {
    const guidePath = `/${guide.slug}`;
    const matches = guide.selectPhones(phones, rangesByPhoneId);
    routes.push({
      routePath: guidePath,
      outRelPath: routePathToOutRelPath(guidePath),
      routeType: 'guide',
      title: guide.seoTitle,
      description: guide.metaDescription,
      robots: 'index, follow',
      ogType: 'website',
      image: '/og-dialspecs.jpg',
      structuredData: buildGuideSchema({
        title: guide.h1,
        description: guide.metaDescription,
        path: guidePath,
        breadcrumbName: guide.shortTitle,
        phones: matches.map((m) => m.phone),
        faqs: guide.faqs,
      }),
      bodyHtml: buildGuideBody(guide, matches),
    });
  }

  // 6. All 24 brand landing pages (22 brands + samsung-flagships + iqoo)
  const brandLandings: BrandLandingMeta[] = [];
  for (const brand of BRANDS) {
    brandLandings.push(brand);
    if (brand.slug === 'samsung') {
      brandLandings.push(SAMSUNG_FLAGSHIPS_LANDING_META);
    }
  }
  brandLandings.push(IQOO_LANDING_META);
  for (const brandMeta of brandLandings) {
    const brandPath = `/brand/${brandMeta.slug}`;
    const matchedPhones = phones.filter((p) => matchesBrandLandingFilter(p, brandMeta.slug));
    const upcomingForBrand =
      brandMeta.slug === 'samsung-flagships'
        ? UPCOMING_PHONES.filter((u) => u.brandSlug === 'samsung' && u.isSamsungFlagship === true)
        : brandMeta.slug === 'iqoo'
        ? UPCOMING_PHONES.filter((u) => isIqooModel(u))
        : UPCOMING_PHONES.filter((u) => u.brandSlug === brandMeta.slug);
    const brandSeo = resolveCatalogListingSeo({
      brandSlug: brandMeta.slug,
      brandName: brandMeta.name,
      phones,
    });
    routes.push({
      routePath: brandPath,
      outRelPath: routePathToOutRelPath(brandPath),
      routeType: 'brand',
      title: brandSeo.title,
      description: brandSeo.description,
      robots: brandSeo.robots,
      ogType: 'website',
      image: '/og-dialspecs.jpg',
      structuredData: brandSeo.structuredData,
      bodyHtml: buildBrandBody(brandMeta, matchedPhones, upcomingForBrand),
    });
  }

  // 7. All bundled Current Market smartphone detail pages (/phones/:slug)
  const phonesByBrand = new Map<string, Smartphone[]>();
  for (const phone of phones) {
    const bucket = phonesByBrand.get(phone.brandSlug) ?? [];
    bucket.push(phone);
    phonesByBrand.set(phone.brandSlug, bucket);
  }

  for (const phone of phones) {
    const phonePath = `/phones/${phone.slug}`;
    const marketRanges = rangesByPhoneId.get(phone.id) ?? [];
    const displayName = getPhoneDisplayName(phone);
    const related = (phonesByBrand.get(phone.brandSlug) ?? [])
      .filter((p) => p.id !== phone.id)
      .slice(0, 8);
    const rivalPhone = selectRivalPhone(phone, phones);
    const { bodyHtml, expectedPrice } = buildPhoneBody(phone, marketRanges, related, rivalPhone);
    const omitImage = isImageRemovalTestSlug(phone.slug);
    const image = omitImage
      ? undefined
      : sanitizeImageUrl(imageMediaRepository.getPrimaryProductImageUrl(phone)) ??
        sanitizeImageUrl(phone.imageUrl) ??
        '/og-dialspecs.jpg';

    const freshPage = getFreshOnePlusPage(phone.slug);
    const dossier = freshPage ? undefined : getPhoneEditorialDossier(phone.slug);
    routes.push({
      routePath: phonePath,
      outRelPath: routePathToOutRelPath(phonePath),
      routeType: 'phone',
      title: freshPage?.seoTitle ?? buildPhoneSeoTitle(phone, marketRanges),
      description: freshPage?.seoDescription ?? buildPhoneSeoDescription(phone, marketRanges),
      robots: 'index, follow',
      ogType: 'product',
      image,
      omitImage,
      structuredData: buildPhoneProductSchema(
        phone,
        marketRanges,
        freshPage?.faqs ?? dossier?.faqs
      ),
      bodyHtml,
      verifyPhone: {
        displayName,
        expectedPrice,
        expectedChipset: phone.specs.performance.chipset,
        expectedBattery: `${phone.specs.battery.capacityMah} mAh`,
      },
    });
  }

  // 8. Curated popular comparison pages (/compare/<slugA>-vs-<slugB>)
  const phoneBySlug = new Map<string, Smartphone>(phones.map((p) => [p.slug, p]));
  const seenComparePaths = new Set<string>();
  for (const pair of POPULAR_COMPARISONS) {
    const [slugA, slugB] = pair.slugs;
    if (slugA === slugB) {
      throw new Error(`Invalid self-comparison pair in popularComparisons.ts: ${slugA}`);
    }
    if (slugA.localeCompare(slugB) > 0) {
      throw new Error(`Non-canonical comparison pair order: ${slugA}-vs-${slugB}`);
    }
    const phoneA = phoneBySlug.get(slugA);
    const phoneB = phoneBySlug.get(slugB);
    if (!phoneA) {
      throw new Error(`Broken comparison slug in popularComparisons.ts: "${slugA}" not found in catalog.`);
    }
    if (!phoneB) {
      throw new Error(`Broken comparison slug in popularComparisons.ts: "${slugB}" not found in catalog.`);
    }
    const comparePath = getPopularComparisonPath(pair);
    if (seenComparePaths.has(comparePath)) {
      throw new Error(`Duplicate comparison pair in popularComparisons.ts: ${comparePath}`);
    }
    seenComparePaths.add(comparePath);

    const comparePairSeo = buildCompareSeo([phoneA, phoneB], comparePath);
    const relatedPairs = POPULAR_COMPARISONS.filter(
      (candidate) =>
        candidate !== pair &&
        (candidate.slugs[0] === slugA ||
          candidate.slugs[1] === slugA ||
          candidate.slugs[0] === slugB ||
          candidate.slugs[1] === slugB)
    ).slice(0, 6);

    routes.push({
      routePath: comparePath,
      outRelPath: routePathToOutRelPath(comparePath),
      routeType: 'compare-pair',
      title: comparePairSeo.title,
      description: comparePairSeo.description,
      robots: 'index, follow',
      ogType: 'website',
      image: '/og-dialspecs.jpg',
      structuredData: comparePairSeo.structuredData,
      bodyHtml: buildComparePairBody(phoneA, phoneB, relatedPairs),
      verifyCompare: {
        nameA: getPhoneDisplayName(phoneA),
        nameB: getPhoneDisplayName(phoneB),
        slugA,
        slugB,
      },
    });
  }

  // 9. All upcoming smartphone detail pages (/upcoming/:slug)
  for (const upcoming of UPCOMING_PHONES) {
    const slug = getUpcomingPhoneSlug(upcoming);
    const upcomingPath = `/upcoming/${slug}`;
    const isIndexable = isUpcomingPhoneIndexable(upcoming);
    routes.push({
      routePath: upcomingPath,
      outRelPath: routePathToOutRelPath(upcomingPath),
      routeType: 'upcoming-phone',
      title: buildUpcomingPhoneSeoTitle(upcoming),
      description: buildUpcomingPhoneSeoDescription(upcoming),
      robots: isIndexable ? 'index, follow' : 'noindex, follow',
      ogType: 'website',
      image:
        upcoming.expectedImageUrl && !isConceptImageUrl(upcoming.expectedImageUrl)
          ? upcoming.expectedImageUrl
          : '/og-dialspecs.jpg',
      structuredData: isIndexable ? buildUpcomingPhoneSchema(upcoming, upcomingPath) : undefined,
      bodyHtml: buildUpcomingPhoneBody(upcoming),
      verifyUpcoming: {
        model: upcoming.model,
      },
    });
  }

  // Duplicate checks BEFORE writing files
  const seenOutPaths = new Set<string>();
  const seenCanonicals = new Set<string>();
  const titleMap = new Map<string, string[]>();
  const preErrors: string[] = [];

  for (const route of routes) {
    if (seenOutPaths.has(route.outRelPath)) {
      preErrors.push(`Duplicate output file path: ${route.outRelPath}`);
    }
    seenOutPaths.add(route.outRelPath);

    const canonical = `${SITE_ORIGIN}${route.routePath === '/' ? '/' : route.routePath.replace(/\/+$/, '')}`;
    if (seenCanonicals.has(canonical)) {
      preErrors.push(`Duplicate canonical URL: ${canonical}`);
    }
    seenCanonicals.add(canonical);

    const existing = titleMap.get(route.title) ?? [];
    existing.push(route.routePath);
    titleMap.set(route.title, existing);
  }

  for (const [title, paths] of titleMap.entries()) {
    if (paths.length > 1) {
      preErrors.push(`Duplicate <title> "${title}" across: ${paths.join(', ')}`);
    }
  }

  if (preErrors.length > 0) {
    console.error('Prerender pre-flight validation failed:');
    for (const err of preErrors.slice(0, 40)) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  // Render, validate, and write every route
  const auditErrors: string[] = [];
  const countsByType: Record<string, number> = {};

  for (const route of routes) {
    const html = renderHtmlFromTemplate(templateHtml, route);
    const errors = validateGeneratedHtml(html, route);
    if (errors.length > 0) {
      auditErrors.push(...errors);
    }

    const fullOutPath = path.join(DIST_DIR, route.outRelPath);
    if (fullOutPath === APP_FALLBACK_PATH) {
      throw new Error('Safeguard triggered: attempted to overwrite dist/app.html during prerender.');
    }
    fs.mkdirSync(path.dirname(fullOutPath), { recursive: true });
    fs.writeFileSync(fullOutPath, html, 'utf8');
    countsByType[route.routeType] = (countsByType[route.routeType] ?? 0) + 1;
  }

  // Final safeguard check on app.html vs index.html
  const finalAppHtml = fs.readFileSync(APP_FALLBACK_PATH, 'utf8');
  const finalIndexHtml = fs.readFileSync(INDEX_PATH, 'utf8');
  if (finalAppHtml.includes(PRERENDER_MARKER)) {
    auditErrors.push('dist/app.html must remain un-prerendered SPA fallback.');
  }
  if (!finalIndexHtml.includes(PRERENDER_MARKER)) {
    auditErrors.push('dist/index.html must be prerendered homepage.');
  }

  const durationMs = Date.now() - startedAt;
  console.log(`=== DIALSPECS PRERENDER SUMMARY ===`);
  console.log(`Total prerendered routes: ${routes.length} (+ dist/app.html SPA fallback)`);
  console.log(`Breakdown:`, JSON.stringify(countsByType));
  console.log(`Unique titles: ${titleMap.size}`);
  console.log(`Unique canonicals: ${seenCanonicals.size}`);
  console.log(`Duration: ${durationMs} ms`);
  if (auditErrors.length === 0) {
    console.log(`Audit status: passed (0 issues)`);
  } else {
    console.error(`Audit status: FAILED (${auditErrors.length} issues)`);
  }

  if (auditErrors.length > 0) {
    console.error('Prerender audit FAILED:');
    for (const err of auditErrors.slice(0, 40)) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }
}

main();
