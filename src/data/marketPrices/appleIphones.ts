import {
  CatalogMatchStatus,
  MarketApprovalCategory,
  MarketDeviceCondition,
  MarketPriceRangeEntry,
  MarketSimStatus,
} from '../../types/marketPrice';

function appleRange(
  id: string,
  phoneId: string | null,
  modelName: string,
  catalogStatus: CatalogMatchStatus,
  ramGb: number | null,
  storageGb: number,
  approvalCategory: MarketApprovalCategory,
  minPricePkr: number,
  maxPricePkr: number,
  condition: MarketDeviceCondition,
  simStatus: MarketSimStatus = 'Physical + eSIM',
  notes?: string
): MarketPriceRangeEntry {
  return {
    id,
    phoneId,
    brand: 'Apple',
    brandSlug: 'apple',
    modelName,
    catalogStatus,
    ramGb,
    storageGb,
    variantLabel: ramGb ? `${ramGb}GB / ${storageGb}GB` : `${storageGb}GB`,
    approvalCategory,
    minPricePkr,
    maxPricePkr,
    condition,
    simStatus,
    ...(notes ? { notes } : {}),
  };
}

export const APPLE_IPHONE_MARKET_PRICES: MarketPriceRangeEntry[] = [
  // iPhone 12 (Catalogued)
  appleRange('app-12-128-pta', 'apple-iphone-12', 'iPhone 12', 'matched', 4, 128, 'PTA Approved', 95000, 130000, 'Used', 'Physical + eSIM'),
  appleRange('app-12-128-fu', 'apple-iphone-12', 'iPhone 12', 'matched', 4, 128, 'Factory Unlocked Non-PTA', 55000, 68000, 'Used', 'SIM Unlocked'),
  appleRange('app-12-128-jv', 'apple-iphone-12', 'iPhone 12', 'matched', 4, 128, 'JV / Factory Locked / SIM Locked', 35000, 48000, 'Used', 'SIM Locked'),
  appleRange('app-12-256-pta', 'apple-iphone-12', 'iPhone 12', 'matched', 4, 256, 'PTA Approved', 108000, 140000, 'Used', 'Physical + eSIM'),
  appleRange('app-12-256-fu', 'apple-iphone-12', 'iPhone 12', 'matched', 4, 256, 'Factory Unlocked Non-PTA', 65000, 78000, 'Used', 'SIM Unlocked'),

  // iPhone 13 (Catalogued)
  appleRange('app-13-128-pta', 'apple-iphone-13', 'iPhone 13', 'matched', 4, 128, 'PTA Approved', 115000, 155000, 'Used', 'Physical + eSIM'),
  appleRange('app-13-128-fu', 'apple-iphone-13', 'iPhone 13', 'matched', 4, 128, 'Factory Unlocked Non-PTA', 65000, 82000, 'Used', 'SIM Unlocked'),
  appleRange('app-13-128-jv', 'apple-iphone-13', 'iPhone 13', 'matched', 4, 128, 'JV / Factory Locked / SIM Locked', 42000, 56000, 'Used', 'SIM Locked'),
  appleRange('app-13-256-pta', 'apple-iphone-13', 'iPhone 13', 'matched', 4, 256, 'PTA Approved', 135000, 175000, 'Used', 'Physical + eSIM'),
  appleRange('app-13-256-fu', 'apple-iphone-13', 'iPhone 13', 'matched', 4, 256, 'Factory Unlocked Non-PTA', 78000, 95000, 'Used', 'SIM Unlocked'),

  // iPhone 13 Pro (Catalogued)
  appleRange('app-13p-128-pta', 'apple-iphone-13-pro', 'iPhone 13 Pro', 'matched', 6, 128, 'PTA Approved', 165000, 205000, 'Used', 'Physical + eSIM'),
  appleRange('app-13p-128-fu', 'apple-iphone-13-pro', 'iPhone 13 Pro', 'matched', 6, 128, 'Factory Unlocked Non-PTA', 95000, 115000, 'Used', 'SIM Unlocked'),
  appleRange('app-13p-128-jv', 'apple-iphone-13-pro', 'iPhone 13 Pro', 'matched', 6, 128, 'JV / Factory Locked / SIM Locked', 70000, 85000, 'Used', 'SIM Locked'),
  appleRange('app-13p-256-pta', 'apple-iphone-13-pro', 'iPhone 13 Pro', 'matched', 6, 256, 'PTA Approved', 180000, 220000, 'Used', 'Physical + eSIM'),
  appleRange('app-13p-256-fu', 'apple-iphone-13-pro', 'iPhone 13 Pro', 'matched', 6, 256, 'Factory Unlocked Non-PTA', 108000, 128000, 'Used', 'SIM Unlocked'),

  // iPhone 13 Pro Max (Catalogued)
  appleRange('app-13pm-128-pta', 'apple-iphone-13-pro-max', 'iPhone 13 Pro Max', 'matched', 6, 128, 'PTA Approved', 190000, 225000, 'Used', 'Physical + eSIM'),
  appleRange('app-13pm-128-fu', 'apple-iphone-13-pro-max', 'iPhone 13 Pro Max', 'matched', 6, 128, 'Factory Unlocked Non-PTA', 125000, 145000, 'Used', 'SIM Unlocked'),
  appleRange('app-13pm-128-jv', 'apple-iphone-13-pro-max', 'iPhone 13 Pro Max', 'matched', 6, 128, 'JV / Factory Locked / SIM Locked', 92000, 108000, 'Used', 'SIM Locked'),
  appleRange('app-13pm-256-pta', 'apple-iphone-13-pro-max', 'iPhone 13 Pro Max', 'matched', 6, 256, 'PTA Approved', 210000, 245000, 'Used', 'Physical + eSIM'),
  appleRange('app-13pm-256-fu', 'apple-iphone-13-pro-max', 'iPhone 13 Pro Max', 'matched', 6, 256, 'Factory Unlocked Non-PTA', 138000, 160000, 'Used', 'SIM Unlocked'),

  // iPhone 14 (Catalogued)
  appleRange('app-14-128-pta', 'apple-iphone-14', 'iPhone 14', 'matched', 6, 128, 'PTA Approved', 120000, 175000, 'Used', 'Physical + eSIM'),
  appleRange('app-14-128-fu', 'apple-iphone-14', 'iPhone 14', 'matched', 6, 128, 'Factory Unlocked Non-PTA', 80000, 98000, 'Used', 'SIM Unlocked'),
  appleRange('app-14-128-jv', 'apple-iphone-14', 'iPhone 14', 'matched', 6, 128, 'JV / Factory Locked / SIM Locked', 60000, 74000, 'Used', 'SIM Locked'),
  appleRange('app-14-256-pta', 'apple-iphone-14', 'iPhone 14', 'matched', 6, 256, 'PTA Approved', 165000, 195000, 'Used', 'Physical + eSIM'),
  appleRange('app-14-256-fu', 'apple-iphone-14', 'iPhone 14', 'matched', 6, 256, 'Factory Unlocked Non-PTA', 95000, 112000, 'Used', 'SIM Unlocked'),

  // iPhone 14 Pro (Catalogued)
  appleRange('app-14p-128-pta', 'apple-iphone-14-pro', 'iPhone 14 Pro', 'matched', 6, 128, 'PTA Approved', 210000, 245000, 'Used', 'Physical + eSIM'),
  appleRange('app-14p-128-fu', 'apple-iphone-14-pro', 'iPhone 14 Pro', 'matched', 6, 128, 'Factory Unlocked Non-PTA', 125000, 145000, 'Used', 'SIM Unlocked'),
  appleRange('app-14p-128-jv', 'apple-iphone-14-pro', 'iPhone 14 Pro', 'matched', 6, 128, 'JV / Factory Locked / SIM Locked', 95000, 112000, 'Used', 'SIM Locked'),
  appleRange('app-14p-256-pta', 'apple-iphone-14-pro', 'iPhone 14 Pro', 'matched', 6, 256, 'PTA Approved', 230000, 265000, 'Used', 'Physical + eSIM'),
  appleRange('app-14p-256-fu', 'apple-iphone-14-pro', 'iPhone 14 Pro', 'matched', 6, 256, 'Factory Unlocked Non-PTA', 138000, 158000, 'Used', 'SIM Unlocked'),

  // iPhone 14 Pro Max (Catalogued)
  appleRange('app-14pm-128-pta', 'apple-iphone-14-pro-max', 'iPhone 14 Pro Max', 'matched', 6, 128, 'PTA Approved', 195000, 250000, 'Used', 'Physical + eSIM', 'Pre-owned battery health typically 85%–92%'),
  appleRange('app-14pm-128-fu', 'apple-iphone-14-pro-max', 'iPhone 14 Pro Max', 'matched', 6, 128, 'Factory Unlocked Non-PTA', 140000, 160000, 'Used', 'SIM Unlocked'),
  appleRange('app-14pm-128-jv', 'apple-iphone-14-pro-max', 'iPhone 14 Pro Max', 'matched', 6, 128, 'JV / Factory Locked / SIM Locked', 118000, 135000, 'Used', 'SIM Locked'),
  appleRange('app-14pm-256-pta', 'apple-iphone-14-pro-max', 'iPhone 14 Pro Max', 'matched', 6, 256, 'PTA Approved', 235000, 275000, 'Used', 'Physical + eSIM'),
  appleRange('app-14pm-256-fu', 'apple-iphone-14-pro-max', 'iPhone 14 Pro Max', 'matched', 6, 256, 'Factory Unlocked Non-PTA', 155000, 178000, 'Used', 'SIM Unlocked'),

  // iPhone 15 (Catalogued)
  appleRange('app-15-128-official', 'apple-iphone-15', 'iPhone 15', 'matched', 6, 128, 'Official PTA / Tax Paid', 255000, 295000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  appleRange('app-15-128-pta', 'apple-iphone-15', 'iPhone 15', 'matched', 6, 128, 'PTA Approved', 225000, 255000, 'Used', 'Physical + eSIM'),
  appleRange('app-15-128-fu', 'apple-iphone-15', 'iPhone 15', 'matched', 6, 128, 'Factory Unlocked Non-PTA', 100000, 125000, 'Used', 'SIM Unlocked'),
  appleRange('app-15-128-jv', 'apple-iphone-15', 'iPhone 15', 'matched', 6, 128, 'JV / Factory Locked / SIM Locked', 75000, 92000, 'Used', 'SIM Locked'),
  appleRange('app-15-256-official', 'apple-iphone-15', 'iPhone 15', 'matched', 6, 256, 'Official PTA / Tax Paid', 285000, 335000, 'Sealed / Box-Pack', 'Physical + eSIM'),

  // iPhone 15 Plus (Catalogued)
  appleRange('app-15pl-128-official', 'apple-iphone-15-plus', 'iPhone 15 Plus', 'matched', 6, 128, 'Official PTA / Tax Paid', 275000, 310000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  appleRange('app-15pl-128-fu', 'apple-iphone-15-plus', 'iPhone 15 Plus', 'matched', 6, 128, 'Factory Unlocked Non-PTA', 115000, 138000, 'Used', 'SIM Unlocked'),
  appleRange('app-15pl-128-jv', 'apple-iphone-15-plus', 'iPhone 15 Plus', 'matched', 6, 128, 'JV / Factory Locked / SIM Locked', 85000, 102000, 'Used', 'SIM Locked'),
  appleRange('app-15pl-256-official', 'apple-iphone-15-plus', 'iPhone 15 Plus', 'matched', 6, 256, 'Official PTA / Tax Paid', 310000, 345000, 'Sealed / Box-Pack', 'Physical + eSIM'),

  // iPhone 15 Pro (Catalogued)
  appleRange('app-15p-128-pta', 'apple-iphone-15-pro', 'iPhone 15 Pro', 'matched', 8, 128, 'PTA Approved', 275000, 325000, 'Fresh / Like-New', 'Physical + eSIM'),
  appleRange('app-15p-128-fu', 'apple-iphone-15-pro', 'iPhone 15 Pro', 'matched', 8, 128, 'Factory Unlocked Non-PTA', 150000, 175000, 'Used', 'SIM Unlocked'),
  appleRange('app-15p-128-jv', 'apple-iphone-15-pro', 'iPhone 15 Pro', 'matched', 8, 128, 'JV / Factory Locked / SIM Locked', 115000, 135000, 'Used', 'SIM Locked'),
  appleRange('app-15p-256-pta', 'apple-iphone-15-pro', 'iPhone 15 Pro', 'matched', 8, 256, 'PTA Approved', 295000, 345000, 'Fresh / Like-New', 'Physical + eSIM'),

  // iPhone 15 Pro Max (Catalogued)
  appleRange('app-15pm-256-official', 'apple-iphone-15-pro-max', 'iPhone 15 Pro Max', 'matched', 8, 256, 'Official PTA / Tax Paid', 285000, 360000, 'Fresh / Like-New', 'Physical + eSIM', 'Clean box units around 88%–95% battery health'),
  appleRange('app-15pm-256-pta', 'apple-iphone-15-pro-max', 'iPhone 15 Pro Max', 'matched', 8, 256, 'PTA Approved', 260000, 300000, 'Used', 'Physical + eSIM'),
  appleRange('app-15pm-256-fu', 'apple-iphone-15-pro-max', 'iPhone 15 Pro Max', 'matched', 8, 256, 'Factory Unlocked Non-PTA', 175000, 215000, 'Used', 'SIM Unlocked'),
  appleRange('app-15pm-256-jv', 'apple-iphone-15-pro-max', 'iPhone 15 Pro Max', 'matched', 8, 256, 'JV / Factory Locked / SIM Locked', 145000, 170000, 'Used', 'SIM Locked'),
  appleRange('app-15pm-512-official', 'apple-iphone-15-pro-max', 'iPhone 15 Pro Max', 'matched', 8, 512, 'Official PTA / Tax Paid', 330000, 395000, 'Fresh / Like-New', 'Physical + eSIM'),

  // iPhone 16 / 16 Plus / 16e / 16 Pro / 16 Pro Max (Catalogued)
  appleRange('app-16e-128-official', 'apple-iphone-16e', 'iPhone 16e', 'matched', 8, 128, 'Official PTA / Tax Paid', 250000, 295000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  appleRange('app-16e-128-nonpta', 'apple-iphone-16e', 'iPhone 16e', 'matched', 8, 128, 'Non-PTA', 115000, 135000, 'Sealed / Box-Pack', 'SIM Unlocked'),
  appleRange('app-16e-256-official', 'apple-iphone-16e', 'iPhone 16e', 'matched', 8, 256, 'Official PTA / Tax Paid', 290000, 335000, 'Sealed / Box-Pack', 'Physical + eSIM'),

  appleRange('app-16-128-official', 'apple-iphone-16', 'iPhone 16', 'matched', 8, 128, 'Official PTA / Tax Paid', 320000, 365000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  appleRange('app-16-128-fu', 'apple-iphone-16', 'iPhone 16', 'matched', 8, 128, 'Factory Unlocked Non-PTA', 165000, 195000, 'Fresh / Like-New', 'SIM Unlocked'),
  appleRange('app-16-128-jv', 'apple-iphone-16', 'iPhone 16', 'matched', 8, 128, 'JV / Factory Locked / SIM Locked', 120000, 140000, 'Fresh / Like-New', 'SIM Locked'),
  appleRange('app-16-256-official', 'apple-iphone-16', 'iPhone 16', 'matched', 8, 256, 'Official PTA / Tax Paid', 355000, 405000, 'Sealed / Box-Pack', 'Physical + eSIM'),

  appleRange('app-16pl-128-official', 'apple-iphone-16-plus', 'iPhone 16 Plus', 'matched', 8, 128, 'Official PTA / Tax Paid', 345000, 380000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  appleRange('app-16pl-128-jv', 'apple-iphone-16-plus', 'iPhone 16 Plus', 'matched', 8, 128, 'JV / Factory Locked / SIM Locked', 150000, 175000, 'Fresh / Like-New', 'SIM Locked'),
  appleRange('app-16pl-256-official', 'apple-iphone-16-plus', 'iPhone 16 Plus', 'matched', 8, 256, 'Official PTA / Tax Paid', 375000, 415000, 'Sealed / Box-Pack', 'Physical + eSIM'),

  appleRange('app-16p-128-official', 'apple-iphone-16-pro', 'iPhone 16 Pro', 'matched', 8, 128, 'Official PTA / Tax Paid', 395000, 430000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  appleRange('app-16p-128-fu', 'apple-iphone-16-pro', 'iPhone 16 Pro', 'matched', 8, 128, 'Factory Unlocked Non-PTA', 225000, 260000, 'Fresh / Like-New', 'SIM Unlocked'),
  appleRange('app-16p-128-jv', 'apple-iphone-16-pro', 'iPhone 16 Pro', 'matched', 8, 128, 'JV / Factory Locked / SIM Locked', 185000, 215000, 'Fresh / Like-New', 'SIM Locked'),
  appleRange('app-16p-256-official', 'apple-iphone-16-pro', 'iPhone 16 Pro', 'matched', 8, 256, 'Official PTA / Tax Paid', 430000, 465000, 'Sealed / Box-Pack', 'Physical + eSIM'),

  appleRange('app-16pm-256-official', 'apple-iphone-16-pro-max', 'iPhone 16 Pro Max', 'matched', 8, 256, 'Official PTA / Tax Paid', 455000, 515000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  appleRange('app-16pm-256-fu', 'apple-iphone-16-pro-max', 'iPhone 16 Pro Max', 'matched', 8, 256, 'Factory Unlocked Non-PTA', 275000, 325000, 'Fresh / Like-New', 'SIM Unlocked'),
  appleRange('app-16pm-256-jv', 'apple-iphone-16-pro-max', 'iPhone 16 Pro Max', 'matched', 8, 256, 'JV / Factory Locked / SIM Locked', 225000, 260000, 'Fresh / Like-New', 'SIM Locked'),
  appleRange('app-16pm-512-official', 'apple-iphone-16-pro-max', 'iPhone 16 Pro Max', 'matched', 8, 512, 'Official PTA / Tax Paid', 535000, 610000, 'Sealed / Box-Pack', 'Physical + eSIM'),

  // iPhone 17 / Air / 17 Pro / 17 Pro Max (Catalogued)
  appleRange('app-17-256-official', 'apple-iphone-17', 'iPhone 17', 'matched', 8, 256, 'Official PTA / Tax Paid', 285000, 385000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  appleRange('app-17-256-fu', 'apple-iphone-17', 'iPhone 17', 'matched', 8, 256, 'Factory Unlocked Non-PTA', 215000, 245000, 'Sealed / Box-Pack', 'SIM Unlocked'),

  appleRange('app-air-256-official', 'apple-iphone-air', 'iPhone Air', 'matched', 12, 256, 'Official PTA / Tax Paid', 320000, 415000, 'Sealed / Box-Pack', 'Physical + eSIM', 'Listed locally as iPhone Air / iPhone 17 Air'),
  appleRange('app-air-256-fu', 'apple-iphone-air', 'iPhone Air', 'matched', 12, 256, 'Factory Unlocked Non-PTA', 255000, 285000, 'Sealed / Box-Pack', 'SIM Unlocked'),
  appleRange('app-air-512-official', 'apple-iphone-air', 'iPhone Air', 'matched', 12, 512, 'Official PTA / Tax Paid', 445000, 480000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  appleRange('app-air-1024-official', 'apple-iphone-air', 'iPhone Air', 'matched', 12, 1024, 'Official PTA / Tax Paid', 505000, 540000, 'Sealed / Box-Pack', 'Physical + eSIM'),

  appleRange('app-17p-256-official', 'apple-iphone-17-pro', 'iPhone 17 Pro', 'matched', 12, 256, 'Official PTA / Tax Paid', 385000, 490000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  appleRange('app-17p-256-fu', 'apple-iphone-17-pro', 'iPhone 17 Pro', 'matched', 12, 256, 'Factory Unlocked Non-PTA', 310000, 345000, 'Sealed / Box-Pack', 'SIM Unlocked'),
  appleRange('app-17p-512-official', 'apple-iphone-17-pro', 'iPhone 17 Pro', 'matched', 12, 512, 'Official PTA / Tax Paid', 495000, 575000, 'Sealed / Box-Pack', 'Physical + eSIM'),

  appleRange('app-17pm-256-official', 'apple-iphone-17-pro-max', 'iPhone 17 Pro Max', 'matched', 12, 256, 'Official PTA / Tax Paid', 465000, 560000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  appleRange('app-17pm-256-fu', 'apple-iphone-17-pro-max', 'iPhone 17 Pro Max', 'matched', 12, 256, 'Factory Unlocked Non-PTA', 350000, 395000, 'Sealed / Box-Pack', 'SIM Unlocked'),
  appleRange('app-17pm-256-jv', 'apple-iphone-17-pro-max', 'iPhone 17 Pro Max', 'matched', 12, 256, 'JV / Factory Locked / SIM Locked', 300000, 335000, 'Sealed / Box-Pack', 'SIM Locked'),

  // Uncatalogued Apple iPhone Models (Flagged separately)
  appleRange('app-se2-64-pta', null, 'iPhone SE (2nd Gen)', 'uncatalogued', 3, 64, 'PTA Approved', 35000, 42000, 'Used', 'Physical + eSIM'),
  appleRange('app-se2-64-nonpta', null, 'iPhone SE (2nd Gen)', 'uncatalogued', 3, 64, 'Non-PTA', 28000, 35000, 'Used', 'SIM Unlocked'),
  appleRange('app-se2-64-jv', null, 'iPhone SE (2nd Gen)', 'uncatalogued', 3, 64, 'JV / Factory Locked / SIM Locked', 24000, 30000, 'Used', 'SIM Locked'),

  appleRange('app-x-64-pta', null, 'iPhone X', 'uncatalogued', 3, 64, 'PTA Approved', 50000, 60000, 'Used', 'Single SIM'),
  appleRange('app-x-64-nonpta', null, 'iPhone X', 'uncatalogued', 3, 64, 'Non-PTA', 32000, 40000, 'Used', 'SIM Unlocked'),
  appleRange('app-x-64-jv', null, 'iPhone X', 'uncatalogued', 3, 64, 'JV / Factory Locked / SIM Locked', 25000, 30000, 'Used', 'SIM Locked'),

  appleRange('app-12p-128-pta', null, 'iPhone 12 Pro', 'uncatalogued', 6, 128, 'PTA Approved', 115000, 145000, 'Used', 'Physical + eSIM'),
  appleRange('app-12p-128-fu', null, 'iPhone 12 Pro', 'uncatalogued', 6, 128, 'Factory Unlocked Non-PTA', 72000, 88000, 'Used', 'SIM Unlocked'),
  appleRange('app-12p-128-jv', null, 'iPhone 12 Pro', 'uncatalogued', 6, 128, 'JV / Factory Locked / SIM Locked', 55000, 68000, 'Used', 'SIM Locked'),
];
