import { Smartphone } from '../types/smartphone';
import { getPrimaryVariant, parseReleaseDateToIso } from './formatters';

export const CURATED_SECTION_LIMIT = 6;

export interface CuratedHomepageCategory {
  id: 'popular' | 'latest' | 'budget' | 'camera-gaming';
  numberLabel: string;
  title: string;
  subtitle: string;
  viewAllHref: string;
  viewAllLabel: string;
  phones: Smartphone[];
}

export function getReleaseSortKey(phone: Smartphone): string {
  const iso = phone.releaseDateIso ?? parseReleaseDateToIso(phone.releaseDate);
  if (iso && iso.length === 7) return `${iso}-01`;
  if (iso) return iso;
  return '2000-01-01';
}

export function computeCameraGamingScore(phone: Smartphone): number {
  const chipset = phone.specs.performance.chipset.toLowerCase();
  const rear = phone.specs.camera.rearSetup.toLowerCase();
  const features = phone.specs.camera.rearFeatures.toLowerCase();
  const antutu = phone.specs.performance.antutuScore ?? 0;

  let score = 0;

  // Processor / SoC tier for gaming & computational imaging
  if (
    chipset.includes('snapdragon 8 elite') ||
    chipset.includes('dimensity 9400') ||
    chipset.includes('a19 pro') ||
    chipset.includes('a18 pro')
  ) {
    score += 46;
  } else if (
    chipset.includes('snapdragon 8 gen 3') ||
    chipset.includes('dimensity 9300') ||
    chipset.includes('a17 pro') ||
    chipset.includes('a19')
  ) {
    score += 40;
  } else if (
    chipset.includes('snapdragon 8s gen 3') ||
    chipset.includes('dimensity 8400') ||
    chipset.includes('dimensity 9200') ||
    chipset.includes('snapdragon 8 gen 2') ||
    chipset.includes('exynos 2400') ||
    chipset.includes('tensor g4')
  ) {
    score += 34;
  } else if (
    chipset.includes('dimensity 8300') ||
    chipset.includes('dimensity 8200') ||
    chipset.includes('snapdragon 7 gen 3') ||
    chipset.includes('snapdragon 7s gen 3') ||
    chipset.includes('a18') ||
    chipset.includes('a16')
  ) {
    score += 24;
  } else if (antutu >= 1200000) {
    score += 30;
  }

  // Camera hardware & optical stabilization
  if (phone.specs.camera.mainMp >= 200) score += 18;
  else if (phone.specs.camera.mainMp >= 108) score += 11;
  else if (phone.specs.camera.mainMp >= 48) score += 14;

  if (rear.includes('periscope') || rear.includes('telephoto')) score += 16;
  if (rear.includes('ois') || features.includes('ois') || rear.includes('leica') || rear.includes('zeiss') || rear.includes('hasselblad')) {
    score += 12;
  }
  if (rear.includes('1-inch') || rear.includes('lyt-900') || features.includes('leica')) {
    score += 10;
  }

  // High-refresh display + endurance + fast charging for gaming
  if (phone.specs.display.refreshRateHz >= 144) score += 10;
  else if (phone.specs.display.refreshRateHz >= 120) score += 7;

  if (phone.specs.battery.capacityMah >= 5500) score += 8;
  else if (phone.specs.battery.capacityMah >= 5000) score += 5;

  if (phone.specs.battery.wiredChargingW >= 80) score += 8;
  else if (phone.specs.battery.wiredChargingW >= 45) score += 4;

  return score;
}

function pickUniqueWithBrandDiversity(
  candidates: Smartphone[],
  usedIds: Set<string>,
  limit: number,
  maxPerBrand: number
): Smartphone[] {
  const picked: Smartphone[] = [];
  const brandCounts = new Map<string, number>();

  for (const phone of candidates) {
    if (picked.length >= limit) break;
    if (usedIds.has(phone.id)) continue;
    const count = brandCounts.get(phone.brandSlug) ?? 0;
    if (count >= maxPerBrand) continue;
    picked.push(phone);
    usedIds.add(phone.id);
    brandCounts.set(phone.brandSlug, count + 1);
  }

  // Fill remainder without strict brand cap if catalog subset is small
  if (picked.length < limit) {
    for (const phone of candidates) {
      if (picked.length >= limit) break;
      if (usedIds.has(phone.id)) continue;
      picked.push(phone);
      usedIds.add(phone.id);
    }
  }

  return picked;
}

/**
 * Selects strictly 5-6 carefully chosen phones for each of the 4 homepage categories,
 * minimizing cross-category repetition and keeping homepage payload fixed regardless of total catalog size.
 */
export function selectCuratedHomepageCategories(phones: Smartphone[]): CuratedHomepageCategory[] {
  const byId = new Map(phones.map((p) => [p.id, p]));
  const usedIds = new Set<string>();

  // 1. Popular Phones: curated flagship & top Pakistan market leaders
  const popularPrioritySlugs = [
    'samsung-galaxy-s24-ultra',
    'apple-iphone-16-pro-max',
    'samsung-galaxy-a56-5g',
    'xiaomi-14t-pro',
    'vivo-v50-5g',
    'redmi-note-14-pro-plus-5g',
    'infinix-note-50-pro',
    'poco-x7-pro-5g',
  ];
  const popularCandidates: Smartphone[] = [];
  for (const slug of popularPrioritySlugs) {
    const match = byId.get(slug);
    if (match) popularCandidates.push(match);
  }
  for (const p of [...phones].sort((a, b) => a.popularityRank - b.popularityRank)) {
    popularCandidates.push(p);
  }
  const popularPhones = pickUniqueWithBrandDiversity(popularCandidates, usedIds, CURATED_SECTION_LIMIT, 2);

  // 2. Latest Phones: newest releases curated across brands (non-repeating)
  const latestPrioritySlugs = [
    'poco-m8-5g',
    'apple-iphone-17-pro-max',
    'xiaomi-15t-pro',
    'samsung-galaxy-s25',
    'google-pixel-9a',
    'motorola-edge-60-fusion',
    'infinix-hot-60-pro-plus',
    'tecno-camon-40-premier-5g',
  ];
  const latestCandidates: Smartphone[] = [];
  for (const slug of latestPrioritySlugs) {
    const match = byId.get(slug);
    if (match) latestCandidates.push(match);
  }
  for (const p of [...phones].sort(
    (a, b) =>
      getReleaseSortKey(b).localeCompare(getReleaseSortKey(a)) ||
      a.popularityRank - b.popularityRank
  )) {
    latestCandidates.push(p);
  }
  const latestPhones = pickUniqueWithBrandDiversity(latestCandidates, usedIds, CURATED_SECTION_LIMIT, 1);

  // 3. Best Budget Phones: standout sub-50k PKR daily drivers
  const budgetPrioritySlugs = [
    'samsung-galaxy-a15',
    'redmi-note-13',
    'infinix-hot-50-pro-plus',
    'poco-c75',
    'tecno-spark-30-pro',
    'realme-c75',
    'redmi-14c',
    'itel-s25-ultra',
  ];
  const budgetEligible = phones
    .filter((p) => (getPrimaryVariant(p)?.pricePkr ?? p.pricePkr) < 50000)
    .sort((a, b) => {
      const aAmoled = a.specs.display.type.toLowerCase().includes('amoled') ? 1 : 0;
      const bAmoled = b.specs.display.type.toLowerCase().includes('amoled') ? 1 : 0;
      if (aAmoled !== bAmoled) return bAmoled - aAmoled;
      return a.popularityRank - b.popularityRank;
    });

  const budgetCandidates: Smartphone[] = [];
  for (const slug of budgetPrioritySlugs) {
    const match = byId.get(slug);
    if (match && (getPrimaryVariant(match)?.pricePkr ?? match.pricePkr) < 50000) {
      budgetCandidates.push(match);
    }
  }
  budgetCandidates.push(...budgetEligible);
  const budgetPhones = pickUniqueWithBrandDiversity(budgetCandidates, usedIds, CURATED_SECTION_LIMIT, 1);

  // 4. Best Camera & Gaming Phones: flagship imaging + sustained performance leaders
  const cameraGamingPrioritySlugs = [
    'xiaomi-15-ultra',
    'poco-f7-pro',
    'apple-iphone-17-pro',
    'samsung-galaxy-s23-ultra',
    'poco-x7-pro-5g',
    'oneplus-13',
    'google-pixel-9-pro-xl',
    'xiaomi-15',
  ];
  const cameraGamingCandidates: Smartphone[] = [];
  for (const slug of cameraGamingPrioritySlugs) {
    const match = byId.get(slug);
    if (match) cameraGamingCandidates.push(match);
  }
  for (const p of [...phones].sort(
    (a, b) =>
      computeCameraGamingScore(b) - computeCameraGamingScore(a) ||
      a.popularityRank - b.popularityRank
  )) {
    cameraGamingCandidates.push(p);
  }
  const cameraGamingPhones = pickUniqueWithBrandDiversity(
    cameraGamingCandidates,
    usedIds,
    CURATED_SECTION_LIMIT,
    1
  );

  return [
    {
      id: 'popular',
      numberLabel: '01.',
      title: 'Popular Phones',
      subtitle: 'Most compared flagships and upper mid-range daily drivers in Pakistan',
      viewAllHref: '/phones?sort=popular',
      viewAllLabel: 'View All Popular',
      phones: popularPhones,
    },
    {
      id: 'latest',
      numberLabel: '02.',
      title: 'Latest Phones',
      subtitle: 'Recent 2025–2026 global and official Pakistan market arrivals',
      viewAllHref: '/phones?sort=latest',
      viewAllLabel: 'View All Latest',
      phones: latestPhones,
    },
    {
      id: 'budget',
      numberLabel: '03.',
      title: 'Best Budget Phones',
      subtitle: 'Top AMOLED displays, 5000mAh+ batteries, and PTA-approved value under Rs. 50,000',
      viewAllHref: '/phones?budget=under-50k',
      viewAllLabel: 'View All Budget',
      phones: budgetPhones,
    },
    {
      id: 'camera-gaming',
      numberLabel: '04.',
      title: 'Best Camera & Gaming Phones',
      subtitle: 'Flagship telephoto optics, Leica/Pro sensors, high-refresh AMOLEDs, and top SoCs',
      viewAllHref: '/phones?sort=camera-gaming',
      viewAllLabel: 'View All Camera & Gaming',
      phones: cameraGamingPhones,
    },
  ];
}
