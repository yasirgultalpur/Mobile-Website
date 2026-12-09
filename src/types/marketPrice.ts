export type TargetPriceBrandName =
  | 'Samsung'
  | 'Apple'
  | 'Google Pixel'
  | 'Motorola'
  | 'OnePlus';

export type TargetPriceBrandSlug =
  | 'samsung'
  | 'apple'
  | 'google-pixel'
  | 'motorola'
  | 'oneplus';

export type MarketApprovalCategory =
  | 'Official PTA / Tax Paid'
  | 'PTA Approved'
  | 'Server Approved / CPID'
  | 'Non-PTA'
  | 'Factory Unlocked Non-PTA'
  | 'JV / Factory Locked / SIM Locked'
  | 'Unverified Approval Status';

export type MarketDeviceCondition =
  | 'Sealed / Box-Pack'
  | 'Fresh / Like-New'
  | 'Used'
  | 'Kit Only'
  | 'Mixed Market Condition';

export type MarketSimStatus =
  | 'Dual SIM'
  | 'Physical + eSIM'
  | 'Single SIM'
  | 'SIM Unlocked'
  | 'SIM Locked'
  | 'Standard';

export type CatalogMatchStatus =
  | 'matched'
  | 'variant-mismatch'
  | 'uncatalogued';

export interface MarketPriceRangeEntry {
  id: string;
  phoneId: string | null;
  brand: TargetPriceBrandName;
  brandSlug: TargetPriceBrandSlug;
  modelName: string;
  catalogStatus: CatalogMatchStatus;
  ramGb: number | null;
  storageGb: number | null;
  variantLabel: string;
  approvalCategory: MarketApprovalCategory;
  minPricePkr: number;
  maxPricePkr: number;
  condition: MarketDeviceCondition;
  simStatus: MarketSimStatus;
  notes?: string;
}

export const MARKET_APPROVAL_CATEGORIES: MarketApprovalCategory[] = [
  'Official PTA / Tax Paid',
  'PTA Approved',
  'Server Approved / CPID',
  'Non-PTA',
  'Factory Unlocked Non-PTA',
  'JV / Factory Locked / SIM Locked',
  'Unverified Approval Status',
];

export const TARGET_PRICE_BRANDS: {
  name: TargetPriceBrandName;
  slug: TargetPriceBrandSlug;
  scopeNote: string;
}[] = [
  { name: 'Samsung', slug: 'samsung', scopeNote: 'Flagships (S, FE, Note, Z Fold, Z Flip)' },
  { name: 'Apple', slug: 'apple', scopeNote: 'All iPhone models' },
  { name: 'Google Pixel', slug: 'google-pixel', scopeNote: 'All Pixel models' },
  { name: 'Motorola', slug: 'motorola', scopeNote: 'Pakistani market models' },
  { name: 'OnePlus', slug: 'oneplus', scopeNote: 'Catalog & market models' },
];
