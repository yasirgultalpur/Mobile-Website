import { MARKET_APPROVAL_CATEGORIES, MarketApprovalCategory, MarketPriceRangeEntry } from '../types/marketPrice';
import { BrandLandingSlug, BrandSlug, Smartphone } from '../types/smartphone';
import { formatPkr, formatPriceRangePkr, getPositivePrice, getPrimaryVariant } from './formatters';

/**
 * Strict 5-brand scope for PTA-related pricing, approval tiers, and PTA-focused SEO.
 * Local Pakistani brands (Sparx, Dcode, VGO TEL) and all other brands outside these five
 * MUST NOT receive PTA-related SEO titles, labels, or approval sections.
 */
export const PTA_ELIGIBLE_BRAND_SLUGS = new Set<BrandSlug>([
  'samsung',
  'apple',
  'google-pixel',
  'motorola',
  'oneplus',
]);

export const LOCAL_PAKISTANI_BRAND_SLUGS = new Set<BrandSlug>([
  'sparx',
  'dcode',
  'vgotel',
]);

export function isPtaEligibleBrand(brandSlugOrName: string): boolean {
  const normalized = brandSlugOrName.trim().toLowerCase();
  if (normalized === 'samsung-flagships' || normalized === 'iqoo') {
    return true;
  }
  if (PTA_ELIGIBLE_BRAND_SLUGS.has(normalized as BrandSlug)) {
    return true;
  }
  return (
    normalized === 'samsung' ||
    normalized === 'apple' ||
    normalized === 'google pixel' ||
    normalized === 'motorola' ||
    normalized === 'oneplus'
  );
}

export function isLocalPakistaniBrand(brandSlugOrName: string): boolean {
  const normalized = brandSlugOrName.trim().toLowerCase();
  return (
    LOCAL_PAKISTANI_BRAND_SLUGS.has(normalized as BrandSlug) ||
    normalized === 'sparx' ||
    normalized === 'dcode' ||
    normalized === 'vgo tel'
  );
}

export function isSamsungFlagshipModel(
  phone: Pick<Smartphone, 'brandSlug' | 'model'>
): boolean {
  return (
    phone.brandSlug === 'samsung' &&
    /\bgalaxy\s+(s\d+|z\s+(fold|flip)|note\s*\d+)/i.test(phone.model.trim())
  );
}

export function isIqooModel(
  phone: Pick<Smartphone, 'model'> & { id?: string; slug?: string }
): boolean {
  return (
    /\biqoo\b/i.test(phone.model.trim()) ||
    /\biqoo\b/i.test(phone.slug ?? '') ||
    /\biqoo\b/i.test(phone.id ?? '')
  );
}

export function matchesBrandLandingFilter(
  phone: Pick<Smartphone, 'brandSlug' | 'model'> & { id?: string; slug?: string },
  brandFilter: BrandLandingSlug | 'all'
): boolean {
  if (brandFilter === 'all') return true;
  if (brandFilter === 'samsung-flagships') {
    return isSamsungFlagshipModel(phone);
  }
  if (brandFilter === 'iqoo') {
    return isIqooModel(phone);
  }
  return phone.brandSlug === brandFilter;
}

export function isImportedSeoModel(
  phone: Pick<Smartphone, 'brandSlug' | 'model'>
): boolean {
  return (
    phone.brandSlug === 'apple' ||
    phone.brandSlug === 'google-pixel' ||
    phone.brandSlug === 'oneplus' ||
    phone.brandSlug === 'motorola' ||
    isSamsungFlagshipModel(phone)
  );
}

/**
 * Returns a natural, non-duplicative display name (e.g. "Samsung Galaxy S24 Ultra",
 * "iPhone 15 Pro Max", "Google Pixel 9 Pro Fold", "Sparx Note 20").
 */
export function getPhoneDisplayName(phone: Pick<Smartphone, 'brand' | 'brandSlug' | 'model'>): string {
  const model = phone.model.trim();
  const lower = model.toLowerCase();

  if (phone.brandSlug === 'apple') {
    if (lower.startsWith('iphone') || lower.startsWith('apple')) {
      return model;
    }
    return `Apple ${model}`;
  }

  if (phone.brandSlug === 'google-pixel') {
    if (lower.startsWith('google pixel')) return model;
    if (lower.startsWith('pixel')) return `Google ${model}`;
    return `Google Pixel ${model}`;
  }

  if (phone.brandSlug === 'zte-nubia') {
    if (lower.startsWith('zte') || lower.startsWith('nubia') || lower.startsWith('redmagic')) {
      return model;
    }
    return `ZTE ${model}`;
  }

  if (phone.brandSlug === 'nokia-hmd') {
    if (lower.startsWith('nokia') || lower.startsWith('hmd')) {
      return model;
    }
    return `Nokia ${model}`;
  }

  if (lower.startsWith(phone.brand.toLowerCase())) {
    return model;
  }

  return `${phone.brand} ${model}`;
}

export function getPhoneSeoDisplayName(
  phone: Pick<Smartphone, 'brand' | 'brandSlug' | 'model'>
): string {
  const model = phone.model.trim();
  if (phone.brandSlug === 'apple') {
    return model.toLowerCase().startsWith('apple') ? model : `Apple ${model}`;
  }
  return getPhoneDisplayName(phone);
}

export function getPublicPhoneSummary(
  phone: Pick<Smartphone, 'brandSlug' | 'summary'>
): string {
  const raw = phone.summary?.trim() ?? '';
  if (!raw || isPtaEligibleBrand(phone.brandSlug)) {
    return raw;
  }

  return raw
    .replace(/\bout-of-the-box\s+PTA\s+compliance\b/gi, 'out-of-the-box Pakistan network readiness')
    .replace(/\bofficial\s+PTA\s+compliance\b/gi, 'official Pakistan warranty support')
    .replace(/\bfactory\s+PTA\s+approval\b/gi, 'official Pakistan retail warranty')
    .replace(/\bofficial\s+PTA\s+approval\b/gi, 'official Pakistan warranty')
    .replace(/\bofficial\s+PTA\s+warranty\b/gi, 'official Pakistan warranty')
    .replace(/\bPTA-approved\b/gi, 'official retail')
    .replace(/\bPTA\s+stock\b/gi, 'official Pakistan stock')
    .replace(/\bPTA\s+compliance\b/gi, 'local network readiness')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function getPublicPhoneWarranty(
  phone: Pick<Smartphone, 'brandSlug' | 'warranty'>
): string {
  const raw = phone.warranty?.trim() ?? '';
  if (!raw || isPtaEligibleBrand(phone.brandSlug)) {
    return raw;
  }

  return raw
    .replace(/\s*\(Verify[^)]*PTA[^)]*\)/gi, '')
    .replace(/\s*\/\s*Verify[^)]*PTA[^)]*/gi, '')
    .replace(/\s*\/\s*PTA\s+Duty/gi, '')
    .replace(/\bPTA\s+Warranty\b/gi, 'Retail Warranty')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export interface ApprovalCategoryGroup {
  category: MarketApprovalCategory;
  shortLabel: string;
  entries: MarketPriceRangeEntry[];
  minPricePkr: number;
  maxPricePkr: number;
}

export function getShortApprovalHeading(category: MarketApprovalCategory): string {
  switch (category) {
    case 'Official PTA / Tax Paid':
      return 'Official PTA Price';
    case 'PTA Approved':
      return 'PTA Approved Price';
    case 'Server Approved / CPID':
      return 'CPID / Server Approved Price';
    case 'Non-PTA':
      return 'Non-PTA Price';
    case 'Factory Unlocked Non-PTA':
      return 'Factory Unlocked Non-PTA Price';
    case 'JV / Factory Locked / SIM Locked':
      return 'JV / Factory Locked Price';
    case 'Unverified Approval Status':
      return 'Unverified Market Price';
  }
}

export function groupMarketRangesByCategory(
  entries: MarketPriceRangeEntry[]
): ApprovalCategoryGroup[] {
  const byCategory = new Map<MarketApprovalCategory, MarketPriceRangeEntry[]>();
  for (const cat of MARKET_APPROVAL_CATEGORIES) {
    byCategory.set(cat, []);
  }
  for (const entry of entries) {
    const bucket = byCategory.get(entry.approvalCategory);
    if (bucket) {
      bucket.push(entry);
    }
  }

  const groups: ApprovalCategoryGroup[] = [];
  for (const category of MARKET_APPROVAL_CATEGORIES) {
    const bucket = byCategory.get(category) ?? [];
    if (bucket.length === 0) continue;
    const sorted = [...bucket].sort(
      (a, b) => (a.storageGb ?? 0) - (b.storageGb ?? 0) || a.minPricePkr - b.minPricePkr
    );
    groups.push({
      category,
      shortLabel: getShortApprovalHeading(category),
      entries: sorted,
      minPricePkr: Math.min(...sorted.map((e) => e.minPricePkr)),
      maxPricePkr: Math.max(...sorted.map((e) => e.maxPricePkr)),
    });
  }
  return groups;
}

export interface PhoneFaqItem {
  question: string;
  answer: string;
}

export function buildPhoneFaqs(
  phone: Smartphone,
  marketRanges: MarketPriceRangeEntry[] = []
): PhoneFaqItem[] {
  const displayName = getPhoneDisplayName(phone);
  const ptaEligible = isPtaEligibleBrand(phone.brandSlug);
  const primaryVariant = getPrimaryVariant(phone);
  const primaryPrice = getPositivePrice(primaryVariant?.pricePkr ?? phone.pricePkr);
  const groups = ptaEligible ? groupMarketRangesByCategory(marketRanges) : [];

  const faqs: PhoneFaqItem[] = [];

  // Q1: Price in Pakistan
  if (ptaEligible && groups.length > 0) {
    const summaryParts = groups.map(
      (g) => `${g.category}: ${formatPriceRangePkr(g.minPricePkr, g.maxPricePkr)}`
    );
    faqs.push({
      question: `What is the ${displayName} price in Pakistan in 2026?`,
      answer: `${displayName} market prices in Pakistan vary by storage variant and approval status. Recorded categories include ${summaryParts.join('; ')}.`,
    });
  } else if (ptaEligible) {
    const nonPta = getPositivePrice(primaryVariant?.nonPtaPricePkr ?? phone.nonPtaPricePkr);
    const nonPtaText =
      nonPta !== undefined ? ` A Non-PTA Factory Unlocked option is listed around ${formatPkr(nonPta)}.` : '';
    faqs.push({
      question: `What is the ${displayName} price in Pakistan in 2026?`,
      answer: `${displayName} is listed at ${
        primaryPrice !== undefined ? formatPkr(primaryPrice) : 'an unverified market price'
      } (${phone.ptaStatus}${primaryVariant ? ` for ${primaryVariant.label}` : ''}).${nonPtaText}`,
    });
  } else {
    const variantSummary =
      phone.variants.length > 1
        ? ` across ${phone.variants.map((v) => `${v.label} (${formatPkr(v.pricePkr)})`).join(', ')}`
        : primaryVariant
        ? ` for the ${primaryVariant.label} variant`
        : '';
    faqs.push({
      question: `What is the ${displayName} price in Pakistan in 2026?`,
      answer: `${displayName} is priced at ${
        primaryPrice !== undefined ? formatPkr(primaryPrice) : 'an unverified retail price'
      } in Pakistan${variantSummary}.`,
    });
  }

  // Q2: PTA Approval Breakdown (ONLY for the 5 imported brands) OR Display & Memory (for local/other brands)
  if (ptaEligible) {
    if (groups.length > 0) {
      const catNames = groups.map((g) => g.category).join(', ');
      faqs.push({
        question: `Which PTA and Non-PTA options are available for ${displayName}?`,
        answer: `Listed price entries for ${displayName} cover: ${catNames}. Each approval tier and RAM/storage variant is listed separately so buyers can distinguish tax-paid Official PTA units from CPID, Non-PTA, Factory Unlocked, or SIM-locked JV devices.`,
      });
    } else {
      faqs.push({
        question: `What is the PTA status of ${displayName} in Pakistan?`,
        answer: `${displayName} is listed under ${phone.ptaStatus} status with ${phone.warranty}. Always confirm the IMEI status through official DIRBS verification before purchase.`,
      });
    }
  } else {
    faqs.push({
      question: `What display, RAM, and storage options does ${displayName} offer?`,
      answer: `${displayName} features a ${phone.specs.display.sizeInches}-inch ${phone.specs.display.type} (${phone.specs.display.refreshRateHz}Hz) display, ${phone.specs.memory.ramOptionsGb.join('/')} GB RAM, and ${phone.specs.memory.storageOptionsGb.join('/')} GB internal storage.`,
    });
  }

  // Q3: Camera & Battery
  faqs.push({
    question: `What are the camera and battery specs of ${displayName}?`,
    answer: `${displayName} packs a ${phone.specs.camera.mainMp} MP primary rear camera (${phone.specs.camera.rearSetup}), a ${phone.specs.camera.frontMp} MP selfie camera, and a ${new Intl.NumberFormat('en-PK').format(phone.specs.battery.capacityMah)} mAh battery supporting ${phone.specs.battery.wiredChargingW}W wired charging.`,
  });

  // Q4: Chipset & Connectivity
  faqs.push({
    question: `Which processor powers ${displayName} and does it support ${phone.specs.connectivity.network}?`,
    answer: `${displayName} runs on the ${phone.specs.performance.chipset} processor with ${phone.specs.performance.os} and supports ${phone.specs.connectivity.network} connectivity (${phone.specs.connectivity.sim}).`,
  });

  return faqs;
}
