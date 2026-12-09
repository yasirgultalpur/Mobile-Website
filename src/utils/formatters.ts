import { DeviceCondition, Smartphone, StorageVariant } from '../types/smartphone';

export function formatPkr(amount: number): string {
  return `Rs. ${new Intl.NumberFormat('en-PK').format(Math.round(amount))}`;
}

export function formatPriceRangePkr(minAmount: number, maxAmount: number): string {
  const minRounded = Math.round(minAmount);
  const maxRounded = Math.round(maxAmount);
  const fmt = new Intl.NumberFormat('en-PK');
  if (minRounded >= maxRounded) {
    return `Rs. ${fmt.format(minRounded)}`;
  }
  return `Rs. ${fmt.format(minRounded)} – Rs. ${fmt.format(maxRounded)}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function getPositivePrice(amount?: number | null): number | undefined {
  return typeof amount === 'number' && Number.isFinite(amount) && amount > 0
    ? Math.round(amount)
    : undefined;
}

const MONTH_INDEX_BY_NAME: Record<string, string> = {
  january: '01',
  jan: '01',
  february: '02',
  feb: '02',
  march: '03',
  mar: '03',
  april: '04',
  apr: '04',
  may: '05',
  june: '06',
  jun: '06',
  july: '07',
  jul: '07',
  august: '08',
  aug: '08',
  september: '09',
  sep: '09',
  sept: '09',
  october: '10',
  oct: '10',
  november: '11',
  nov: '11',
  december: '12',
  dec: '12',
};

export const ISO_RELEASE_DATE_REGEX = /^[0-9]{4}-(0[1-9]|1[0-2])(-[0-9]{2})?$/;

export function parseReleaseDateToIso(raw?: string | null): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (ISO_RELEASE_DATE_REGEX.test(trimmed)) return trimmed;

  const monthYear = trimmed.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (monthYear) {
    const month = MONTH_INDEX_BY_NAME[monthYear[1].toLowerCase()];
    if (month) return `${monthYear[2]}-${month}`;
  }

  const yearOnly = trimmed.match(/^(\d{4})$/);
  if (yearOnly) {
    return `${yearOnly[1]}-01`;
  }

  return undefined;
}

export function formatConditionLabel(condition?: DeviceCondition): string {
  switch (condition) {
    case 'official-new':
      return 'Official Box / Brand New';
    case 'imported-like-new':
      return 'Imported / Like-New';
    case 'used':
      return 'Used Market';
    default:
      return 'Not Specified';
  }
}

const LOCAL_ASSET_REGEX = /^\/src\/assets\/images\/[a-zA-Z0-9_-]+\.(webp|png|jpg|jpeg)$/;

export function isValidPhoneImageUrl(raw?: string | null): boolean {
  if (!raw || !raw.trim()) return true;
  const trimmed = raw.trim();
  if (trimmed.includes('..') || trimmed.includes('\\')) return false;
  if (LOCAL_ASSET_REGEX.test(trimmed)) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function sanitizeImageUrl(raw?: string | null): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed || !isValidPhoneImageUrl(trimmed)) return undefined;
  if (trimmed.startsWith('/src/assets/images/') && trimmed.endsWith('.jpg')) {
    return trimmed.replace(/\.jpg$/, '.webp');
  }
  return trimmed;
}

export function getPrimaryVariant(phone: Smartphone): StorageVariant | undefined {
  if (!phone.variants || phone.variants.length === 0) return undefined;
  return phone.variants.find((v) => v.pricePkr === phone.pricePkr) ?? phone.variants[0];
}

export function getPrimaryVariantIndex(phone: Smartphone): number {
  if (!phone.variants || phone.variants.length === 0) return 0;
  const idx = phone.variants.findIndex((v) => v.pricePkr === phone.pricePkr);
  return idx >= 0 ? idx : 0;
}

export type PriceRangeKey = 'all' | 'under-50k' | '50k-100k' | '100k-250k' | '250k-plus';

export const PRICE_RANGES: { key: PriceRangeKey; label: string; min: number; max: number }[] = [
  { key: 'all', label: 'All Budgets', min: 0, max: Number.POSITIVE_INFINITY },
  { key: 'under-50k', label: 'Under Rs. 50,000', min: 0, max: 49999 },
  { key: '50k-100k', label: 'Rs. 50k – 100k', min: 50000, max: 100000 },
  { key: '100k-250k', label: 'Rs. 100k – 250k', min: 100001, max: 250000 },
  { key: '250k-plus', label: 'Flagship Rs. 250k+', min: 250001, max: Number.POSITIVE_INFINITY },
];
