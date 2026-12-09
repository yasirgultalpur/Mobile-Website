import {
  CatalogMatchStatus,
  MarketApprovalCategory,
  MarketDeviceCondition,
  MarketPriceRangeEntry,
  MarketSimStatus,
} from '../../types/marketPrice';

function oneplusRange(
  id: string,
  phoneId: string | null,
  modelName: string,
  catalogStatus: CatalogMatchStatus,
  ramGb: number,
  storageGb: number,
  approvalCategory: MarketApprovalCategory,
  minPricePkr: number,
  maxPricePkr: number,
  condition: MarketDeviceCondition,
  simStatus: MarketSimStatus = 'Dual SIM',
  notes?: string
): MarketPriceRangeEntry {
  return {
    id,
    phoneId,
    brand: 'OnePlus',
    brandSlug: 'oneplus',
    modelName,
    catalogStatus,
    ramGb,
    storageGb,
    variantLabel: `${ramGb}GB / ${storageGb}GB`,
    approvalCategory,
    minPricePkr,
    maxPricePkr,
    condition,
    simStatus,
    ...(notes ? { notes } : {}),
  };
}

export const ONEPLUS_MARKET_PRICES: MarketPriceRangeEntry[] = [
  // Uncatalogued OnePlus 8 & 8T
  oneplusRange('op-8-8-128-official', null, 'OnePlus 8', 'uncatalogued', 8, 128, 'Official PTA / Tax Paid', 38000, 58000, 'Used', 'Dual SIM'),
  oneplusRange('op-8-8-128-nonpta', null, 'OnePlus 8', 'uncatalogued', 8, 128, 'Non-PTA', 32000, 42000, 'Used', 'SIM Unlocked'),
  oneplusRange('op-8t-12-256-official', null, 'OnePlus 8T', 'uncatalogued', 12, 256, 'Official PTA / Tax Paid', 45000, 68000, 'Used', 'Dual SIM'),
  oneplusRange('op-8t-12-256-nonpta', null, 'OnePlus 8T', 'uncatalogued', 12, 256, 'Non-PTA', 38000, 50000, 'Used', 'SIM Unlocked'),

  // OnePlus 8 Pro (Catalogued)
  oneplusRange('op-8p-8-128-pta', 'oneplus-8-pro', 'OnePlus 8 Pro', 'matched', 8, 128, 'PTA Approved', 50000, 64000, 'Used', 'Dual SIM'),
  oneplusRange('op-8p-8-128-nonpta', 'oneplus-8-pro', 'OnePlus 8 Pro', 'matched', 8, 128, 'Non-PTA', 35000, 45000, 'Used', 'SIM Unlocked'),
  oneplusRange('op-8p-12-256-official', 'oneplus-8-pro', 'OnePlus 8 Pro', 'matched', 12, 256, 'Official PTA / Tax Paid', 55000, 72000, 'Used', 'Dual SIM'),
  oneplusRange('op-8p-12-256-nonpta', 'oneplus-8-pro', 'OnePlus 8 Pro', 'matched', 12, 256, 'Non-PTA', 42000, 58000, 'Used', 'SIM Unlocked'),

  // OnePlus 9 (Catalogued — 8/128GB and 12/256GB kept strictly separate)
  oneplusRange('op-9-8-128-pta', 'oneplus-9', 'OnePlus 9', 'matched', 8, 128, 'PTA Approved', 45000, 65000, 'Fresh / Like-New', 'Dual SIM'),
  oneplusRange('op-9-8-128-nonpta', 'oneplus-9', 'OnePlus 9', 'matched', 8, 128, 'Non-PTA', 38000, 48000, 'Used', 'SIM Unlocked'),
  oneplusRange('op-9-12-256-official', 'oneplus-9', 'OnePlus 9', 'matched', 12, 256, 'Official PTA / Tax Paid', 55000, 82000, 'Fresh / Like-New', 'Dual SIM'),
  oneplusRange('op-9-12-256-nonpta', 'oneplus-9', 'OnePlus 9', 'matched', 12, 256, 'Non-PTA', 46000, 62000, 'Used', 'SIM Unlocked'),

  // OnePlus 9 Pro (Catalogued)
  oneplusRange('op-9p-8-128-pta', 'oneplus-9-pro', 'OnePlus 9 Pro', 'matched', 8, 128, 'PTA Approved', 58000, 79000, 'Used', 'Dual SIM'),
  oneplusRange('op-9p-8-128-nonpta', 'oneplus-9-pro', 'OnePlus 9 Pro', 'matched', 8, 128, 'Non-PTA', 46000, 60000, 'Used', 'SIM Unlocked'),
  oneplusRange('op-9p-12-256-official', 'oneplus-9-pro', 'OnePlus 9 Pro', 'matched', 12, 256, 'Official PTA / Tax Paid', 65000, 95000, 'Fresh / Like-New', 'Dual SIM'),
  oneplusRange('op-9p-12-256-nonpta', 'oneplus-9-pro', 'OnePlus 9 Pro', 'matched', 12, 256, 'Non-PTA', 56000, 75000, 'Used', 'SIM Unlocked'),

  // OnePlus 10T 5G (Catalogued)
  oneplusRange('op-10t-8-128-pta', 'oneplus-10t-5g', 'OnePlus 10T 5G', 'matched', 8, 128, 'PTA Approved', 68000, 95000, 'Fresh / Like-New', 'Dual SIM'),
  oneplusRange('op-10t-8-128-nonpta', 'oneplus-10t-5g', 'OnePlus 10T 5G', 'matched', 8, 128, 'Non-PTA', 50000, 68000, 'Used', 'SIM Unlocked'),
  oneplusRange('op-10t-16-256-official', 'oneplus-10t-5g', 'OnePlus 10T 5G', 'matched', 16, 256, 'Official PTA / Tax Paid', 75000, 118000, 'Fresh / Like-New', 'Dual SIM'),
  oneplusRange('op-10t-16-256-nonpta', 'oneplus-10t-5g', 'OnePlus 10T 5G', 'matched', 16, 256, 'Non-PTA', 60000, 79000, 'Used', 'SIM Unlocked'),

  // OnePlus 10 Pro (Catalogued)
  oneplusRange('op-10p-8-128-pta', 'oneplus-10-pro', 'OnePlus 10 Pro', 'matched', 8, 128, 'PTA Approved', 78000, 112000, 'Fresh / Like-New', 'Dual SIM'),
  oneplusRange('op-10p-8-128-nonpta', 'oneplus-10-pro', 'OnePlus 10 Pro', 'matched', 8, 128, 'Non-PTA', 55000, 72000, 'Used', 'SIM Unlocked'),
  oneplusRange('op-10p-12-256-official', 'oneplus-10-pro', 'OnePlus 10 Pro', 'matched', 12, 256, 'Official PTA / Tax Paid', 85000, 145000, 'Fresh / Like-New', 'Dual SIM'),
  oneplusRange('op-10p-12-256-nonpta', 'oneplus-10-pro', 'OnePlus 10 Pro', 'matched', 12, 256, 'Non-PTA', 68000, 88000, 'Used', 'SIM Unlocked'),

  // OnePlus 11 (Catalogued)
  oneplusRange('op-11-8-128-pta', 'oneplus-11', 'OnePlus 11', 'matched', 8, 128, 'PTA Approved', 98000, 130000, 'Fresh / Like-New', 'Dual SIM'),
  oneplusRange('op-11-8-128-nonpta', 'oneplus-11', 'OnePlus 11', 'matched', 8, 128, 'Non-PTA', 74000, 95000, 'Used', 'SIM Unlocked'),
  oneplusRange('op-11-16-256-official', 'oneplus-11', 'OnePlus 11', 'matched', 16, 256, 'Official PTA / Tax Paid', 110000, 165000, 'Fresh / Like-New', 'Dual SIM'),
  oneplusRange('op-11-16-256-nonpta', 'oneplus-11', 'OnePlus 11', 'matched', 16, 256, 'Non-PTA', 88000, 125000, 'Fresh / Like-New', 'SIM Unlocked'),

  // OnePlus 11R (Catalogued)
  oneplusRange('op-11r-8-128-nonpta', 'oneplus-11r', 'OnePlus 11R', 'matched', 8, 128, 'Non-PTA', 65000, 78000, 'Used', 'SIM Unlocked'),
  oneplusRange('op-11r-16-256-official', 'oneplus-11r', 'OnePlus 11R', 'matched', 16, 256, 'Official PTA / Tax Paid', 105000, 125000, 'Fresh / Like-New', 'Dual SIM'),
  oneplusRange('op-11r-16-256-nonpta', 'oneplus-11r', 'OnePlus 11R', 'matched', 16, 256, 'Non-PTA', 78000, 95000, 'Fresh / Like-New', 'SIM Unlocked'),

  // OnePlus 12 & 12R (Catalogued)
  oneplusRange('op-12-12-256-official', 'oneplus-12', 'OnePlus 12', 'matched', 12, 256, 'Official PTA / Tax Paid', 175000, 225000, 'Sealed / Box-Pack', 'Dual SIM'),
  oneplusRange('op-12-12-256-nonpta', 'oneplus-12', 'OnePlus 12', 'matched', 12, 256, 'Non-PTA', 110000, 140000, 'Fresh / Like-New', 'SIM Unlocked'),
  oneplusRange('op-12-16-512-official', 'oneplus-12', 'OnePlus 12', 'matched', 16, 512, 'Official PTA / Tax Paid', 150000, 210000, 'Fresh / Like-New', 'Dual SIM'),
  oneplusRange('op-12-16-512-nonpta', 'oneplus-12', 'OnePlus 12', 'matched', 16, 512, 'Non-PTA', 130000, 165000, 'Fresh / Like-New', 'SIM Unlocked'),

  oneplusRange('op-12r-8-128-official', 'oneplus-12r', 'OnePlus 12R', 'matched', 8, 128, 'Official PTA / Tax Paid', 145000, 185000, 'Sealed / Box-Pack', 'Dual SIM'),
  oneplusRange('op-12r-8-128-nonpta', 'oneplus-12r', 'OnePlus 12R', 'matched', 8, 128, 'Non-PTA', 108000, 128000, 'Fresh / Like-New', 'SIM Unlocked'),
  oneplusRange('op-12r-16-256-official', 'oneplus-12r', 'OnePlus 12R', 'matched', 16, 256, 'Official PTA / Tax Paid', 165000, 205000, 'Sealed / Box-Pack', 'Dual SIM'),
  oneplusRange('op-12r-16-256-nonpta', 'oneplus-12r', 'OnePlus 12R', 'matched', 16, 256, 'Non-PTA', 120000, 145000, 'Fresh / Like-New', 'SIM Unlocked'),

  // OnePlus 13, 13R, 13s (Catalogued)
  oneplusRange('op-13-12-256-official', 'oneplus-13', 'OnePlus 13', 'matched', 12, 256, 'Official PTA / Tax Paid', 175000, 210000, 'Sealed / Box-Pack', 'Dual SIM'),
  oneplusRange('op-13-12-256-nonpta', 'oneplus-13', 'OnePlus 13', 'matched', 12, 256, 'Factory Unlocked Non-PTA', 115000, 145000, 'Fresh / Like-New', 'SIM Unlocked'),
  oneplusRange('op-13-16-512-official', 'oneplus-13', 'OnePlus 13', 'matched', 16, 512, 'Official PTA / Tax Paid', 185000, 225000, 'Sealed / Box-Pack', 'Dual SIM'),
  oneplusRange('op-13-16-512-nonpta', 'oneplus-13', 'OnePlus 13', 'matched', 16, 512, 'Factory Unlocked Non-PTA', 145000, 185000, 'Fresh / Like-New', 'SIM Unlocked'),

  oneplusRange('op-13r-12-256-nonpta', 'oneplus-13r', 'OnePlus 13R', 'matched', 12, 256, 'Factory Unlocked Non-PTA', 120000, 152000, 'Sealed / Box-Pack', 'SIM Unlocked'),
  oneplusRange('op-13s-12-256-nonpta', 'oneplus-13s', 'OnePlus 13s', 'matched', 12, 256, 'Factory Unlocked Non-PTA', 145000, 178000, 'Sealed / Box-Pack', 'SIM Unlocked'),
  oneplusRange('op-13s-12-512-nonpta', 'oneplus-13s', 'OnePlus 13s', 'matched', 12, 512, 'Factory Unlocked Non-PTA', 162000, 195000, 'Sealed / Box-Pack', 'SIM Unlocked'),

  // Nord Series & Open (Catalogued + Uncatalogued Nord CE 3 Lite)
  oneplusRange('op-n3-8-128-nonpta', 'oneplus-nord-3', 'OnePlus Nord 3', 'matched', 8, 128, 'Non-PTA', 78000, 95000, 'Fresh / Like-New', 'SIM Unlocked'),
  oneplusRange('op-n3-16-256-nonpta', 'oneplus-nord-3', 'OnePlus Nord 3', 'matched', 16, 256, 'Non-PTA', 90000, 108000, 'Fresh / Like-New', 'SIM Unlocked'),

  oneplusRange('op-n4-12-256-official', 'oneplus-nord-4', 'OnePlus Nord 4', 'matched', 12, 256, 'Official PTA / Tax Paid', 145000, 168000, 'Sealed / Box-Pack', 'Dual SIM'),
  oneplusRange('op-n4-12-256-nonpta', 'oneplus-nord-4', 'OnePlus Nord 4', 'matched', 12, 256, 'Non-PTA', 95000, 118000, 'Fresh / Like-New', 'SIM Unlocked'),
  oneplusRange('op-n4-16-512-official', 'oneplus-nord-4', 'OnePlus Nord 4', 'matched', 16, 512, 'Official PTA / Tax Paid', 162000, 185000, 'Sealed / Box-Pack', 'Dual SIM'),

  oneplusRange('op-nce3l-8-256-official', null, 'Nord CE 3 Lite', 'uncatalogued', 8, 256, 'Official PTA / Tax Paid', 42000, 75000, 'Fresh / Like-New', 'Dual SIM'),

  oneplusRange('op-nce4-8-256-nonpta', 'oneplus-nord-ce-4', 'OnePlus Nord CE 4', 'matched', 8, 256, 'Factory Unlocked Non-PTA', 85000, 96000, 'Sealed / Box-Pack', 'SIM Unlocked'),
  oneplusRange('op-nce4l-8-128-official', 'oneplus-nord-ce-4-lite', 'OnePlus Nord CE 4 Lite', 'matched', 8, 128, 'Official PTA / Tax Paid', 58000, 75000, 'Sealed / Box-Pack', 'Dual SIM'),
  oneplusRange('op-nce4l-8-256-official', 'oneplus-nord-ce-4-lite', 'OnePlus Nord CE 4 Lite', 'matched', 8, 256, 'Official PTA / Tax Paid', 55000, 83000, 'Sealed / Box-Pack', 'Dual SIM'),

  oneplusRange('op-open-16-512-official', 'oneplus-open', 'OnePlus Open', 'matched', 16, 512, 'Official PTA / Tax Paid', 365000, 425000, 'Fresh / Like-New', 'Dual SIM'),
  oneplusRange('op-open-16-512-nonpta', 'oneplus-open', 'OnePlus Open', 'matched', 16, 512, 'Non-PTA', 250000, 320000, 'Fresh / Like-New', 'SIM Unlocked'),
];
