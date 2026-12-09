import {
  CatalogMatchStatus,
  MarketApprovalCategory,
  MarketDeviceCondition,
  MarketPriceRangeEntry,
  MarketSimStatus,
} from '../../types/marketPrice';

function pixelRange(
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
  simStatus: MarketSimStatus = 'Physical + eSIM',
  notes?: string
): MarketPriceRangeEntry {
  return {
    id,
    phoneId,
    brand: 'Google Pixel',
    brandSlug: 'google-pixel',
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

export const GOOGLE_PIXEL_MARKET_PRICES: MarketPriceRangeEntry[] = [
  // Uncatalogued Pixel 4
  pixelRange('pix-4-6-64-fu', null, 'Pixel 4', 'uncatalogued', 6, 64, 'Factory Unlocked Non-PTA', 18000, 22000, 'Kit Only', 'SIM Unlocked'),

  // Pixel 6a (Catalogued)
  pixelRange('pix-6a-6-128-official', 'google-pixel-6a', 'Pixel 6a', 'matched', 6, 128, 'Official PTA / Tax Paid', 47500, 56000, 'Used', 'Physical + eSIM'),
  pixelRange('pix-6a-6-128-cpid', 'google-pixel-6a', 'Pixel 6a', 'matched', 6, 128, 'Server Approved / CPID', 38000, 45000, 'Used', 'Physical + eSIM'),
  pixelRange('pix-6a-6-128-nonpta', 'google-pixel-6a', 'Pixel 6a', 'matched', 6, 128, 'Non-PTA', 32000, 40000, 'Kit Only', 'SIM Unlocked'),

  // Pixel 6 (Catalogued)
  pixelRange('pix-6-8-128-official', 'google-pixel-6', 'Pixel 6', 'matched', 8, 128, 'Official PTA / Tax Paid', 52500, 62000, 'Used', 'Physical + eSIM'),
  pixelRange('pix-6-8-128-cpid', 'google-pixel-6', 'Pixel 6', 'matched', 8, 128, 'Server Approved / CPID', 43000, 50000, 'Used', 'Physical + eSIM'),
  pixelRange('pix-6-8-128-nonpta', 'google-pixel-6', 'Pixel 6', 'matched', 8, 128, 'Non-PTA', 38000, 46000, 'Kit Only', 'SIM Unlocked'),
  pixelRange('pix-6-8-256-official', 'google-pixel-6', 'Pixel 6', 'matched', 8, 256, 'Official PTA / Tax Paid', 60000, 70000, 'Used', 'Physical + eSIM'),

  // Pixel 6 Pro (Catalogued)
  pixelRange('pix-6p-12-128-official', 'google-pixel-6-pro', 'Pixel 6 Pro', 'matched', 12, 128, 'Official PTA / Tax Paid', 70000, 82000, 'Used', 'Physical + eSIM'),
  pixelRange('pix-6p-12-128-cpid', 'google-pixel-6-pro', 'Pixel 6 Pro', 'matched', 12, 128, 'Server Approved / CPID', 52000, 65000, 'Used', 'Physical + eSIM'),
  pixelRange('pix-6p-12-128-nonpta', 'google-pixel-6-pro', 'Pixel 6 Pro', 'matched', 12, 128, 'Non-PTA', 48000, 58000, 'Kit Only', 'SIM Unlocked'),
  pixelRange('pix-6p-12-256-official', 'google-pixel-6-pro', 'Pixel 6 Pro', 'matched', 12, 256, 'Official PTA / Tax Paid', 78000, 92000, 'Used', 'Physical + eSIM'),

  // Pixel 7a (Catalogued)
  pixelRange('pix-7a-8-128-official', 'google-pixel-7a', 'Pixel 7a', 'matched', 8, 128, 'Official PTA / Tax Paid', 62000, 72000, 'Used', 'Physical + eSIM'),
  pixelRange('pix-7a-8-128-cpid', 'google-pixel-7a', 'Pixel 7a', 'matched', 8, 128, 'Server Approved / CPID', 52000, 58000, 'Used', 'Physical + eSIM'),
  pixelRange('pix-7a-8-128-nonpta', 'google-pixel-7a', 'Pixel 7a', 'matched', 8, 128, 'Non-PTA', 46000, 54000, 'Kit Only', 'SIM Unlocked'),

  // Pixel 7 (Catalogued)
  pixelRange('pix-7-8-128-official', 'google-pixel-7', 'Pixel 7', 'matched', 8, 128, 'Official PTA / Tax Paid', 68000, 78000, 'Used', 'Physical + eSIM'),
  pixelRange('pix-7-8-128-cpid', 'google-pixel-7', 'Pixel 7', 'matched', 8, 128, 'Server Approved / CPID', 54000, 62000, 'Used', 'Physical + eSIM'),
  pixelRange('pix-7-8-128-nonpta', 'google-pixel-7', 'Pixel 7', 'matched', 8, 128, 'Non-PTA', 48000, 58000, 'Kit Only', 'SIM Unlocked'),
  pixelRange('pix-7-8-256-official', 'google-pixel-7', 'Pixel 7', 'matched', 8, 256, 'Official PTA / Tax Paid', 76000, 88000, 'Used', 'Physical + eSIM'),

  // Pixel 7 Pro (Catalogued)
  pixelRange('pix-7p-12-128-official', 'google-pixel-7-pro', 'Pixel 7 Pro', 'matched', 12, 128, 'Official PTA / Tax Paid', 88000, 102000, 'Used', 'Physical + eSIM'),
  pixelRange('pix-7p-12-128-cpid', 'google-pixel-7-pro', 'Pixel 7 Pro', 'matched', 12, 128, 'Server Approved / CPID', 70000, 82000, 'Used', 'Physical + eSIM'),
  pixelRange('pix-7p-12-128-nonpta', 'google-pixel-7-pro', 'Pixel 7 Pro', 'matched', 12, 128, 'Non-PTA', 65000, 78000, 'Kit Only', 'SIM Unlocked'),
  pixelRange('pix-7p-12-256-official', 'google-pixel-7-pro', 'Pixel 7 Pro', 'matched', 12, 256, 'Official PTA / Tax Paid', 96000, 112000, 'Used', 'Physical + eSIM'),

  // Pixel 8a (Catalogued)
  pixelRange('pix-8a-8-128-official', 'google-pixel-8a', 'Pixel 8a', 'matched', 8, 128, 'Official PTA / Tax Paid', 73000, 88000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-8a-8-128-cpid', 'google-pixel-8a', 'Pixel 8a', 'matched', 8, 128, 'Server Approved / CPID', 62000, 70000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-8a-8-128-nonpta', 'google-pixel-8a', 'Pixel 8a', 'matched', 8, 128, 'Non-PTA', 55000, 64000, 'Fresh / Like-New', 'SIM Unlocked'),
  pixelRange('pix-8a-8-256-official', 'google-pixel-8a', 'Pixel 8a', 'matched', 8, 256, 'Official PTA / Tax Paid', 85000, 98000, 'Fresh / Like-New', 'Physical + eSIM'),

  // Pixel 8 (Catalogued)
  pixelRange('pix-8-8-128-official', 'google-pixel-8', 'Pixel 8', 'matched', 8, 128, 'Official PTA / Tax Paid', 85000, 98000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-8-8-128-cpid', 'google-pixel-8', 'Pixel 8', 'matched', 8, 128, 'Server Approved / CPID', 68000, 78000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-8-8-128-nonpta', 'google-pixel-8', 'Pixel 8', 'matched', 8, 128, 'Non-PTA', 62000, 74000, 'Used', 'SIM Unlocked'),
  pixelRange('pix-8-8-256-official', 'google-pixel-8', 'Pixel 8', 'matched', 8, 256, 'Official PTA / Tax Paid', 96000, 112000, 'Fresh / Like-New', 'Physical + eSIM'),

  // Pixel 8 Pro (Catalogued)
  pixelRange('pix-8p-12-128-official', 'google-pixel-8-pro', 'Pixel 8 Pro', 'matched', 12, 128, 'Official PTA / Tax Paid', 105000, 128000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-8p-12-128-cpid', 'google-pixel-8-pro', 'Pixel 8 Pro', 'matched', 12, 128, 'Server Approved / CPID', 90000, 105000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-8p-12-128-nonpta', 'google-pixel-8-pro', 'Pixel 8 Pro', 'matched', 12, 128, 'Non-PTA', 82000, 98000, 'Used', 'SIM Unlocked'),
  pixelRange('pix-8p-12-256-official', 'google-pixel-8-pro', 'Pixel 8 Pro', 'matched', 12, 256, 'Official PTA / Tax Paid', 110000, 132000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-8p-12-256-cpid', 'google-pixel-8-pro', 'Pixel 8 Pro', 'matched', 12, 256, 'Server Approved / CPID', 98000, 114000, 'Fresh / Like-New', 'Physical + eSIM'),

  // Pixel 9a (Catalogued)
  pixelRange('pix-9a-8-128-official', 'google-pixel-9a', 'Google Pixel 9a', 'matched', 8, 128, 'Official PTA / Tax Paid', 155000, 178000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  pixelRange('pix-9a-8-128-pta', 'google-pixel-9a', 'Google Pixel 9a', 'matched', 8, 128, 'PTA Approved', 90000, 118000, 'Fresh / Like-New', 'Physical + eSIM', 'Open-market approved units; confirm official tax-paid status'),
  pixelRange('pix-9a-8-128-nonpta', 'google-pixel-9a', 'Google Pixel 9a', 'matched', 8, 128, 'Non-PTA', 95000, 115000, 'Fresh / Like-New', 'SIM Unlocked'),
  pixelRange('pix-9a-8-256-official', 'google-pixel-9a', 'Google Pixel 9a', 'matched', 8, 256, 'Official PTA / Tax Paid', 175000, 198000, 'Sealed / Box-Pack', 'Physical + eSIM'),

  // Pixel 9 (Catalogued)
  pixelRange('pix-9-12-128-official', 'google-pixel-9', 'Pixel 9', 'matched', 12, 128, 'Official PTA / Tax Paid', 140000, 185000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-9-12-128-pta', 'google-pixel-9', 'Pixel 9', 'matched', 12, 128, 'PTA Approved', 125000, 145000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-9-12-128-cpid', 'google-pixel-9', 'Pixel 9', 'matched', 12, 128, 'Server Approved / CPID', 125000, 148000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-9-12-128-nonpta', 'google-pixel-9', 'Pixel 9', 'matched', 12, 128, 'Non-PTA', 110000, 130000, 'Fresh / Like-New', 'SIM Unlocked'),
  pixelRange('pix-9-12-256-official', 'google-pixel-9', 'Pixel 9', 'matched', 12, 256, 'Official PTA / Tax Paid', 140000, 195000, 'Fresh / Like-New', 'Physical + eSIM'),

  // Pixel 9 Pro (Catalogued)
  pixelRange('pix-9p-16-128-official', 'google-pixel-9-pro', 'Pixel 9 Pro', 'matched', 16, 128, 'Official PTA / Tax Paid', 195000, 235000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-9p-16-128-cpid', 'google-pixel-9-pro', 'Pixel 9 Pro', 'matched', 16, 128, 'Server Approved / CPID', 135000, 160000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-9p-16-128-nonpta', 'google-pixel-9-pro', 'Pixel 9 Pro', 'matched', 16, 128, 'Non-PTA', 118000, 135000, 'Fresh / Like-New', 'SIM Unlocked'),
  pixelRange('pix-9p-16-256-official', 'google-pixel-9-pro', 'Pixel 9 Pro', 'matched', 16, 256, 'Official PTA / Tax Paid', 215000, 255000, 'Fresh / Like-New', 'Physical + eSIM'),

  // Pixel 9 Pro XL (Catalogued)
  pixelRange('pix-9pxl-16-256-official', 'google-pixel-9-pro-xl', 'Google Pixel 9 Pro XL', 'matched', 16, 256, 'Official PTA / Tax Paid', 195000, 225000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-9pxl-16-256-cpid', 'google-pixel-9-pro-xl', 'Google Pixel 9 Pro XL', 'matched', 16, 256, 'Server Approved / CPID', 155000, 175000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-9pxl-16-256-nonpta', 'google-pixel-9-pro-xl', 'Google Pixel 9 Pro XL', 'matched', 16, 256, 'Non-PTA', 140000, 165000, 'Fresh / Like-New', 'SIM Unlocked'),

  // Pixel 9 Pro Fold (Catalogued)
  pixelRange('pix-9pfold-16-256-official', 'google-pixel-9-pro-fold', 'Pixel 9 Pro Fold', 'matched', 16, 256, 'Official PTA / Tax Paid', 385000, 440000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  pixelRange('pix-9pfold-16-256-cpid', 'google-pixel-9-pro-fold', 'Pixel 9 Pro Fold', 'matched', 16, 256, 'Server Approved / CPID', 210000, 285000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-9pfold-16-256-nonpta', 'google-pixel-9-pro-fold', 'Pixel 9 Pro Fold', 'matched', 16, 256, 'Non-PTA', 210000, 245000, 'Fresh / Like-New', 'SIM Unlocked'),
  pixelRange('pix-9pfold-16-512-official', 'google-pixel-9-pro-fold', 'Pixel 9 Pro Fold', 'matched', 16, 512, 'Official PTA / Tax Paid', 425000, 485000, 'Sealed / Box-Pack', 'Physical + eSIM'),

  // Pixel 10 / 10 Pro / 10 Pro XL (Catalogued)
  pixelRange('pix-10-12-128-official', 'google-pixel-10', 'Pixel 10', 'matched', 12, 128, 'Official PTA / Tax Paid', 210000, 235000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  pixelRange('pix-10-12-128-cpid', 'google-pixel-10', 'Pixel 10', 'matched', 12, 128, 'Server Approved / CPID', 150000, 175000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-10-12-128-nonpta', 'google-pixel-10', 'Pixel 10', 'matched', 12, 128, 'Non-PTA', 118000, 140000, 'Fresh / Like-New', 'SIM Unlocked'),
  pixelRange('pix-10-12-256-official', 'google-pixel-10', 'Pixel 10', 'matched', 12, 256, 'Official PTA / Tax Paid', 235000, 265000, 'Sealed / Box-Pack', 'Physical + eSIM'),

  pixelRange('pix-10p-16-128-official', 'google-pixel-10-pro', 'Pixel 10 Pro', 'matched', 16, 128, 'Official PTA / Tax Paid', 245000, 285000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  pixelRange('pix-10p-16-256-official', 'google-pixel-10-pro', 'Pixel 10 Pro', 'matched', 16, 256, 'Official PTA / Tax Paid', 260000, 310000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  pixelRange('pix-10p-16-256-cpid', 'google-pixel-10-pro', 'Pixel 10 Pro', 'matched', 16, 256, 'Server Approved / CPID', 200000, 240000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-10p-16-256-nonpta', 'google-pixel-10-pro', 'Pixel 10 Pro', 'matched', 16, 256, 'Factory Unlocked Non-PTA', 185000, 220000, 'Sealed / Box-Pack', 'SIM Unlocked'),
  pixelRange('pix-10p-16-512-official', 'google-pixel-10-pro', 'Pixel 10 Pro', 'matched', 16, 512, 'Official PTA / Tax Paid', 310000, 355000, 'Sealed / Box-Pack', 'Physical + eSIM'),

  pixelRange('pix-10pxl-16-256-official', 'google-pixel-10-pro-xl', 'Pixel 10 Pro XL', 'matched', 16, 256, 'Official PTA / Tax Paid', 345000, 390000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  pixelRange('pix-10pxl-16-256-cpid', 'google-pixel-10-pro-xl', 'Pixel 10 Pro XL', 'matched', 16, 256, 'Server Approved / CPID', 290000, 330000, 'Fresh / Like-New', 'Physical + eSIM'),
  pixelRange('pix-10pxl-16-256-nonpta', 'google-pixel-10-pro-xl', 'Pixel 10 Pro XL', 'matched', 16, 256, 'Factory Unlocked Non-PTA', 250000, 285000, 'Sealed / Box-Pack', 'SIM Unlocked'),
  pixelRange('pix-10pxl-16-512-official', 'google-pixel-10-pro-xl', 'Pixel 10 Pro XL', 'matched', 16, 512, 'Official PTA / Tax Paid', 395000, 445000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  pixelRange('pix-10pxl-16-1024-official', 'google-pixel-10-pro-xl', 'Pixel 10 Pro XL', 'matched', 16, 1024, 'Official PTA / Tax Paid', 445000, 495000, 'Sealed / Box-Pack', 'Physical + eSIM'),
];
