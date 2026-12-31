export type ComparisonCategory = 'flagship' | 'upper-midrange' | 'midrange' | 'budget';

export interface PopularComparisonEntry {
  /** Alphabetically sorted canonical slugs: [slugA, slugB] with slugA < slugB */
  slugs: readonly [string, string];
  /** Short readable label for navigation lists and footer links */
  label: string;
  category: ComparisonCategory;
  /** True when featured in the site-wide footer Popular Comparisons list */
  featuredInFooter?: boolean;
}

function makePair(
  rawA: string,
  rawB: string,
  label: string,
  category: ComparisonCategory,
  featuredInFooter = false
): PopularComparisonEntry {
  const a = rawA.trim().toLowerCase();
  const b = rawB.trim().toLowerCase();
  const slugs: readonly [string, string] =
    a.localeCompare(b) <= 0 ? [a, b] : [b, a];
  return {
    slugs,
    label,
    category,
    ...(featuredInFooter ? { featuredInFooter: true } : {}),
  };
}

/**
 * Curated high-intent Pakistan smartphone comparison pairs (40 total).
 * All slugs are canonicalized alphabetically so /compare/<slugA>-vs-<slugB>
 * matches buildCanonicalComparePath() and runtime resolveComparePhonesForSeo().
 */
export const POPULAR_COMPARISONS: readonly PopularComparisonEntry[] = [
  // Flagships & Ultra Flagships (10)
  makePair(
    'apple-iphone-16-pro-max',
    'samsung-galaxy-s24-ultra',
    'Galaxy S24 Ultra vs iPhone 16 Pro Max',
    'flagship',
    true
  ),
  makePair(
    'apple-iphone-16-pro-max',
    'samsung-galaxy-s25-ultra',
    'Galaxy S25 Ultra vs iPhone 16 Pro Max',
    'flagship'
  ),
  makePair(
    'apple-iphone-17-pro-max',
    'samsung-galaxy-s25-ultra',
    'Galaxy S25 Ultra vs iPhone 17 Pro Max',
    'flagship'
  ),
  makePair(
    'apple-iphone-16-pro',
    'samsung-galaxy-s25-plus',
    'Galaxy S25+ vs iPhone 16 Pro',
    'flagship'
  ),
  makePair(
    'google-pixel-9-pro-xl',
    'samsung-galaxy-s25-ultra',
    'Pixel 9 Pro XL vs Galaxy S25 Ultra',
    'flagship'
  ),
  makePair(
    'apple-iphone-16-pro-max',
    'google-pixel-9-pro-xl',
    'iPhone 16 Pro Max vs Pixel 9 Pro XL',
    'flagship'
  ),
  makePair(
    'samsung-galaxy-s25-ultra',
    'xiaomi-15-ultra',
    'Galaxy S25 Ultra vs Xiaomi 15 Ultra',
    'flagship'
  ),
  makePair(
    'samsung-galaxy-s25-ultra',
    'vivo-x200-pro',
    'Galaxy S25 Ultra vs Vivo X200 Pro',
    'flagship'
  ),
  makePair(
    'apple-iphone-16-pro-max',
    'xiaomi-15-ultra',
    'iPhone 16 Pro Max vs Xiaomi 15 Ultra',
    'flagship'
  ),
  makePair(
    'oneplus-13',
    'samsung-galaxy-s25-ultra',
    'OnePlus 13 vs Galaxy S25 Ultra',
    'flagship'
  ),

  // Sub-Flagships & Value Flagships (10)
  makePair(
    'vivo-v40-5g',
    'xiaomi-14t-pro',
    'Xiaomi 14T Pro vs Vivo V40 5G',
    'upper-midrange',
    true
  ),
  makePair(
    'oneplus-13',
    'xiaomi-15',
    'OnePlus 13 vs Xiaomi 15',
    'flagship'
  ),
  makePair(
    'oneplus-13r',
    'poco-f7-pro',
    'OnePlus 13R vs POCO F7 Pro',
    'upper-midrange'
  ),
  makePair(
    'motorola-edge-50-ultra',
    'oneplus-13',
    'Motorola Edge 50 Ultra vs OnePlus 13',
    'flagship'
  ),
  makePair(
    'apple-iphone-15',
    'samsung-galaxy-s25',
    'iPhone 15 vs Galaxy S25',
    'flagship'
  ),
  makePair(
    'apple-iphone-16',
    'google-pixel-9',
    'iPhone 16 vs Pixel 9',
    'flagship'
  ),
  makePair(
    'google-pixel-9a',
    'samsung-galaxy-a56-5g',
    'Pixel 9a vs Galaxy A56 5G',
    'upper-midrange'
  ),
  makePair(
    'nothing-phone-3a',
    'samsung-galaxy-a56-5g',
    'Nothing Phone (3a) vs Galaxy A56 5G',
    'upper-midrange'
  ),
  makePair(
    'nothing-phone-3a-pro',
    'oneplus-13r',
    'Nothing Phone (3a) Pro vs OnePlus 13R',
    'upper-midrange'
  ),
  makePair(
    'oneplus-13',
    'realme-gt-7-pro',
    'OnePlus 13 vs Realme GT 7 Pro',
    'flagship'
  ),

  // Upper Mid-Range (10)
  makePair(
    'samsung-galaxy-a55-5g',
    'samsung-galaxy-a56-5g',
    'Galaxy A55 5G vs Galaxy A56 5G',
    'upper-midrange'
  ),
  makePair(
    'samsung-galaxy-a56-5g',
    'vivo-v50-5g',
    'Galaxy A56 5G vs Vivo V50 5G',
    'upper-midrange'
  ),
  makePair(
    'oppo-reno-13-5g',
    'vivo-v50-5g',
    'Oppo Reno 13 5G vs Vivo V50 5G',
    'upper-midrange'
  ),
  makePair(
    'poco-x7-pro-5g',
    'samsung-galaxy-a56-5g',
    'POCO X7 Pro 5G vs Galaxy A56 5G',
    'upper-midrange'
  ),
  makePair(
    'redmi-note-14-pro-plus-5g',
    'samsung-galaxy-a56-5g',
    'Redmi Note 14 Pro+ vs Galaxy A56 5G',
    'upper-midrange'
  ),
  makePair(
    'infinix-gt-30-pro',
    'poco-x7-pro-5g',
    'Infinix GT 30 Pro vs POCO X7 Pro 5G',
    'upper-midrange'
  ),
  makePair(
    'realme-14-pro-plus-5g',
    'redmi-note-14-pro-plus-5g',
    'Realme 14 Pro+ vs Redmi Note 14 Pro+',
    'upper-midrange'
  ),
  makePair(
    'motorola-edge-60-fusion',
    'vivo-v50-5g',
    'Motorola Edge 60 Fusion vs Vivo V50 5G',
    'upper-midrange'
  ),
  makePair(
    'oppo-reno-13-5g',
    'tecno-camon-40-premier-5g',
    'Oppo Reno 13 5G vs Camon 40 Premier',
    'upper-midrange'
  ),
  makePair(
    'honor-x9c-5g',
    'redmi-note-14-pro-5g',
    'HONOR X9c 5G vs Redmi Note 14 Pro 5G',
    'midrange'
  ),

  // Mid-Range & Budget Popular in Pakistan (10)
  makePair(
    'infinix-note-40-pro',
    'xiaomi-redmi-note-13-pro',
    'Infinix Note 40 Pro vs Redmi Note 13 Pro',
    'midrange',
    true
  ),
  makePair(
    'infinix-note-50-pro',
    'redmi-note-14-pro',
    'Infinix Note 50 Pro vs Redmi Note 14 Pro',
    'midrange'
  ),
  makePair(
    'infinix-note-50-pro',
    'tecno-camon-40-pro',
    'Infinix Note 50 Pro vs Camon 40 Pro',
    'midrange'
  ),
  makePair(
    'infinix-note-50-pro',
    'oppo-reno-13f-5g',
    'Infinix Note 50 Pro vs Oppo Reno 13F 5G',
    'midrange'
  ),
  makePair(
    'realme-13-plus-5g',
    'tecno-camon-30-pro-5g',
    'Realme 13+ 5G vs Camon 30 Pro 5G',
    'midrange'
  ),
  makePair(
    'infinix-hot-50-pro-plus',
    'redmi-note-14',
    'Infinix Hot 50 Pro+ vs Redmi Note 14',
    'budget'
  ),
  makePair(
    'redmi-note-14',
    'samsung-galaxy-a16',
    'Redmi Note 14 vs Galaxy A16',
    'budget'
  ),
  makePair(
    'realme-c75',
    'tecno-spark-30-pro',
    'Realme C75 vs Tecno Spark 30 Pro',
    'budget'
  ),
  makePair(
    'infinix-hot-50-pro',
    'itel-s25-ultra',
    'Infinix Hot 50 Pro vs itel S25 Ultra',
    'budget'
  ),
  makePair(
    'redmi-14c',
    'samsung-galaxy-a06',
    'Redmi 14C vs Galaxy A06',
    'budget'
  ),
];

export const FOOTER_POPULAR_COMPARISONS: readonly PopularComparisonEntry[] =
  POPULAR_COMPARISONS.filter((entry) => entry.featuredInFooter);

export function getPopularComparisonPath(entry: PopularComparisonEntry): string {
  return `/compare/${entry.slugs[0]}-vs-${entry.slugs[1]}`;
}

const CURATED_COMPARISON_PATHS = new Set<string>(
  POPULAR_COMPARISONS.map((entry) => getPopularComparisonPath(entry))
);

export function isCuratedComparisonPath(path: string): boolean {
  const normalized = path.trim().toLowerCase().replace(/\/+$/, '');
  return CURATED_COMPARISON_PATHS.has(normalized);
}

export function getPopularComparisonsForPhone(
  slug: string,
  limit = 6
): PopularComparisonEntry[] {
  const normalized = slug.trim().toLowerCase();
  return POPULAR_COMPARISONS.filter(
    (entry) => entry.slugs[0] === normalized || entry.slugs[1] === normalized
  ).slice(0, limit);
}
