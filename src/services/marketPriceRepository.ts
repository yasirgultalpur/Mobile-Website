import { SEEDED_MARKET_PRICE_RANGES } from '../data/marketPrices';
import {
  MARKET_APPROVAL_CATEGORIES,
  MarketApprovalCategory,
  MarketDeviceCondition,
  MarketPriceRangeEntry,
  MarketSimStatus,
  TARGET_PRICE_BRANDS,
  TargetPriceBrandSlug,
} from '../types/marketPrice';
import { StorageVariant } from '../types/smartphone';

const STORAGE_KEY = 'dialspecs_market_price_ranges_v1';
export const MARKET_PRICES_UPDATED_EVENT = 'dialspecs-market-prices-updated';

const VALID_BRAND_SLUGS = new Set<TargetPriceBrandSlug>(
  TARGET_PRICE_BRANDS.map((b) => b.slug)
);
const VALID_APPROVAL_CATEGORIES = new Set<MarketApprovalCategory>(
  MARKET_APPROVAL_CATEGORIES
);
const VALID_CONDITIONS = new Set<MarketDeviceCondition>([
  'Sealed / Box-Pack',
  'Fresh / Like-New',
  'Used',
  'Kit Only',
  'Mixed Market Condition',
]);
const VALID_SIM_STATUSES = new Set<MarketSimStatus>([
  'Dual SIM',
  'Physical + eSIM',
  'Single SIM',
  'SIM Unlocked',
  'SIM Locked',
  'Standard',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeEntry(raw: unknown): MarketPriceRangeEntry | null {
  if (!isRecord(raw)) return null;
  if (typeof raw.id !== 'string' || !raw.id.trim()) return null;
  if (typeof raw.brandSlug !== 'string' || !VALID_BRAND_SLUGS.has(raw.brandSlug as TargetPriceBrandSlug)) {
    return null;
  }
  if (typeof raw.modelName !== 'string' || !raw.modelName.trim()) return null;
  if (
    typeof raw.approvalCategory !== 'string' ||
    !VALID_APPROVAL_CATEGORIES.has(raw.approvalCategory as MarketApprovalCategory)
  ) {
    return null;
  }

  const rawMin = typeof raw.minPricePkr === 'number' ? Math.round(raw.minPricePkr) : NaN;
  const rawMax = typeof raw.maxPricePkr === 'number' ? Math.round(raw.maxPricePkr) : NaN;
  if (!Number.isFinite(rawMin) || !Number.isFinite(rawMax) || rawMin < 1000 || rawMax < rawMin) {
    return null;
  }

  const brandMeta = TARGET_PRICE_BRANDS.find((b) => b.slug === raw.brandSlug);
  if (!brandMeta) return null;

  const catalogStatus =
    raw.catalogStatus === 'matched' ||
    raw.catalogStatus === 'variant-mismatch' ||
    raw.catalogStatus === 'uncatalogued'
      ? raw.catalogStatus
      : 'matched';

  const ramGb =
    typeof raw.ramGb === 'number' && Number.isFinite(raw.ramGb) && raw.ramGb > 0
      ? Math.round(raw.ramGb)
      : null;
  const storageGb =
    typeof raw.storageGb === 'number' && Number.isFinite(raw.storageGb) && raw.storageGb > 0
      ? Math.round(raw.storageGb)
      : null;

  const variantLabel =
    typeof raw.variantLabel === 'string' && raw.variantLabel.trim()
      ? raw.variantLabel.trim().slice(0, 60)
      : ramGb && storageGb
      ? `${ramGb}GB / ${storageGb}GB`
      : storageGb
      ? `${storageGb}GB`
      : 'Standard Variant';

  const condition: MarketDeviceCondition =
    typeof raw.condition === 'string' && VALID_CONDITIONS.has(raw.condition as MarketDeviceCondition)
      ? (raw.condition as MarketDeviceCondition)
      : 'Mixed Market Condition';

  const simStatus: MarketSimStatus =
    typeof raw.simStatus === 'string' && VALID_SIM_STATUSES.has(raw.simStatus as MarketSimStatus)
      ? (raw.simStatus as MarketSimStatus)
      : 'Standard';

  const phoneId =
    typeof raw.phoneId === 'string' && raw.phoneId.trim() ? raw.phoneId.trim() : null;

  const notes =
    typeof raw.notes === 'string' && raw.notes.trim()
      ? raw.notes.trim().slice(0, 240)
      : undefined;

  return {
    id: raw.id.trim().slice(0, 96),
    phoneId,
    brand: brandMeta.name,
    brandSlug: brandMeta.slug,
    modelName: raw.modelName.trim().slice(0, 120),
    catalogStatus,
    ramGb,
    storageGb,
    variantLabel,
    approvalCategory: raw.approvalCategory as MarketApprovalCategory,
    minPricePkr: rawMin,
    maxPricePkr: rawMax,
    condition,
    simStatus,
    ...(notes ? { notes } : {}),
  };
}

function readOverrides(): Record<string, MarketPriceRangeEntry> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return {};
    const result: Record<string, MarketPriceRangeEntry> = {};
    for (const [key, val] of Object.entries(parsed)) {
      const sanitized = sanitizeEntry(val);
      if (sanitized) {
        result[key] = sanitized;
      }
    }
    return result;
  } catch {
    return {};
  }
}

function writeOverrides(overrides: Record<string, MarketPriceRangeEntry>): void {
  if (typeof window === 'undefined') return;
  try {
    if (Object.keys(overrides).length === 0) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    }
    window.dispatchEvent(new CustomEvent(MARKET_PRICES_UPDATED_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export function isTargetPriceBrand(brandSlug: string): brandSlug is TargetPriceBrandSlug {
  return VALID_BRAND_SLUGS.has(brandSlug as TargetPriceBrandSlug);
}

export function listMarketPriceRanges(): MarketPriceRangeEntry[] {
  const overrides = readOverrides();
  const byId = new Map<string, MarketPriceRangeEntry>();
  for (const seed of SEEDED_MARKET_PRICE_RANGES) {
    byId.set(seed.id, seed);
  }
  for (const [id, entry] of Object.entries(overrides)) {
    byId.set(id, entry);
  }
  return Array.from(byId.values());
}

export function getMarketPriceRangesForPhone(phoneId: string): MarketPriceRangeEntry[] {
  return listMarketPriceRanges().filter((entry) => entry.phoneId === phoneId);
}

export function filterMarketRangesForVariant(
  entries: MarketPriceRangeEntry[],
  variant?: StorageVariant
): {
  variantMatches: MarketPriceRangeEntry[];
  otherVariantEntries: MarketPriceRangeEntry[];
} {
  if (!variant) {
    return { variantMatches: entries, otherVariantEntries: [] };
  }
  const variantMatches: MarketPriceRangeEntry[] = [];
  const otherVariantEntries: MarketPriceRangeEntry[] = [];

  for (const entry of entries) {
    const storageMatches = entry.storageGb === null || entry.storageGb === variant.storageGb;
    const ramMatches = entry.ramGb === null || entry.ramGb === variant.ramGb;
    if (storageMatches && ramMatches) {
      variantMatches.push(entry);
    } else {
      otherVariantEntries.push(entry);
    }
  }

  return { variantMatches, otherVariantEntries };
}

export function saveMarketPriceRange(entry: MarketPriceRangeEntry): MarketPriceRangeEntry {
  const sanitized = sanitizeEntry(entry);
  if (!sanitized) {
    throw new Error('Invalid market price range entry.');
  }
  const overrides = readOverrides();
  overrides[sanitized.id] = sanitized;
  writeOverrides(overrides);
  return sanitized;
}

export function resetMarketPriceRangeOverrides(): void {
  writeOverrides({});
}
