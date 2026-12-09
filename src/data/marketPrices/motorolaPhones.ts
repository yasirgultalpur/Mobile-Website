import {
  CatalogMatchStatus,
  MarketApprovalCategory,
  MarketDeviceCondition,
  MarketPriceRangeEntry,
  MarketSimStatus,
} from '../../types/marketPrice';

function motoRange(
  id: string,
  phoneId: string | null,
  modelName: string,
  catalogStatus: CatalogMatchStatus,
  ramGb: number | null,
  storageGb: number | null,
  approvalCategory: MarketApprovalCategory,
  minPricePkr: number,
  maxPricePkr: number,
  condition: MarketDeviceCondition,
  simStatus: MarketSimStatus = 'Standard',
  notes?: string
): MarketPriceRangeEntry {
  return {
    id,
    phoneId,
    brand: 'Motorola',
    brandSlug: 'motorola',
    modelName,
    catalogStatus,
    ramGb,
    storageGb,
    variantLabel: ramGb && storageGb ? `${ramGb}GB / ${storageGb}GB` : storageGb ? `${storageGb}GB` : 'Standard Variant',
    approvalCategory,
    minPricePkr,
    maxPricePkr,
    condition,
    simStatus,
    ...(notes ? { notes } : {}),
  };
}

export const MOTOROLA_MARKET_PRICES: MarketPriceRangeEntry[] = [
  // Catalogued Motorola Models
  motoRange('moto-e40-8-128-pta', 'motorola-edge-40', 'Edge 40', 'matched', 8, 128, 'PTA Approved', 68000, 86000, 'Fresh / Like-New', 'Physical + eSIM'),
  motoRange('moto-e40-8-128-nonpta', 'motorola-edge-40', 'Edge 40', 'matched', 8, 128, 'Non-PTA', 45000, 56000, 'Used', 'SIM Unlocked'),
  motoRange('moto-e40-8-256-pta', 'motorola-edge-40', 'Edge 40', 'matched', 8, 256, 'PTA Approved', 78000, 95000, 'Fresh / Like-New', 'Physical + eSIM'),

  motoRange('moto-e40n-8-128-pta', 'motorola-edge-40-neo', 'Edge 40 Neo', 'matched', 8, 128, 'PTA Approved', 65000, 82000, 'Fresh / Like-New', 'Dual SIM'),
  motoRange('moto-e40n-8-128-nonpta', 'motorola-edge-40-neo', 'Edge 40 Neo', 'matched', 8, 128, 'Non-PTA', 35000, 48000, 'Used', 'SIM Unlocked'),
  motoRange('moto-e40n-12-256-pta', 'motorola-edge-40-neo', 'Edge 40 Neo', 'matched', 12, 256, 'PTA Approved', 85000, 108000, 'Fresh / Like-New', 'Dual SIM'),

  motoRange('moto-e50f-8-256-official', 'motorola-edge-50-fusion', 'Motorola Edge 50 Fusion', 'matched', 8, 256, 'Official PTA / Tax Paid', 102000, 115000, 'Sealed / Box-Pack', 'Dual SIM'),
  motoRange('moto-e50f-8-256-nonpta', 'motorola-edge-50-fusion', 'Motorola Edge 50 Fusion', 'matched', 8, 256, 'Non-PTA', 55000, 72000, 'Fresh / Like-New', 'SIM Unlocked'),
  motoRange('moto-e50f-12-256-official', 'motorola-edge-50-fusion', 'Motorola Edge 50 Fusion', 'matched', 12, 256, 'Official PTA / Tax Paid', 112000, 125000, 'Sealed / Box-Pack', 'Dual SIM'),

  motoRange('moto-e50p-8-256-pta', 'motorola-edge-50-pro', 'Edge 50 Pro', 'matched', 8, 256, 'PTA Approved', 135000, 155000, 'Sealed / Box-Pack', 'Dual SIM'),
  motoRange('moto-e50p-12-256-pta', 'motorola-edge-50-pro', 'Edge 50 Pro', 'matched', 12, 256, 'PTA Approved', 150000, 178000, 'Sealed / Box-Pack', 'Dual SIM'),
  motoRange('moto-e50p-12-256-nonpta', 'motorola-edge-50-pro', 'Edge 50 Pro', 'matched', 12, 256, 'Non-PTA', 85000, 115000, 'Fresh / Like-New', 'SIM Unlocked'),
  motoRange('moto-e50p-12-512-pta', 'motorola-edge-50-pro', 'Edge 50 Pro', 'matched', 12, 512, 'PTA Approved', 165000, 190000, 'Sealed / Box-Pack', 'Dual SIM'),

  motoRange('moto-e50u-12-512-official', 'motorola-edge-50-ultra', 'Edge 50 Ultra', 'matched', 12, 512, 'Official PTA / Tax Paid', 215000, 240000, 'Sealed / Box-Pack', 'Dual SIM'),
  motoRange('moto-e50u-12-512-nonpta', 'motorola-edge-50-ultra', 'Edge 50 Ultra', 'matched', 12, 512, 'Non-PTA', 130000, 160000, 'Fresh / Like-New', 'SIM Unlocked'),
  motoRange('moto-e50u-16-1024-official', 'motorola-edge-50-ultra', 'Edge 50 Ultra', 'matched', 16, 1024, 'Official PTA / Tax Paid', 235000, 260000, 'Sealed / Box-Pack', 'Dual SIM'),

  // Edge 60 Fusion (Catalogued 8/256 + Variant Mismatch 12/256)
  motoRange('moto-e60f-8-256-official', 'motorola-edge-60-fusion', 'Motorola Edge 60 Fusion', 'matched', 8, 256, 'Official PTA / Tax Paid', 90000, 115000, 'Sealed / Box-Pack', 'Dual SIM'),
  motoRange('moto-e60f-8-256-nonpta', 'motorola-edge-60-fusion', 'Motorola Edge 60 Fusion', 'matched', 8, 256, 'Non-PTA', 65000, 82000, 'Fresh / Like-New', 'SIM Unlocked'),
  motoRange('moto-e60f-12-256-official', 'motorola-edge-60-fusion', 'Motorola Edge 60 Fusion', 'variant-mismatch', 12, 256, 'Official PTA / Tax Paid', 95000, 130000, 'Sealed / Box-Pack', 'Dual SIM', '12GB/256GB import variant not in primary catalog variant list'),
  motoRange('moto-e60f-12-256-cpid', 'motorola-edge-60-fusion', 'Motorola Edge 60 Fusion', 'variant-mismatch', 12, 256, 'Server Approved / CPID', 82000, 92000, 'Fresh / Like-New', 'Dual SIM', '12GB/256GB CPID variant'),

  motoRange('moto-g34-4-128-pta', 'motorola-moto-g34', 'Moto G34 5G', 'matched', 4, 128, 'PTA Approved', 28000, 35000, 'Fresh / Like-New', 'Dual SIM'),
  motoRange('moto-g34-8-128-pta', 'motorola-moto-g34', 'Moto G34 5G', 'matched', 8, 128, 'PTA Approved', 32000, 39000, 'Fresh / Like-New', 'Dual SIM'),

  motoRange('moto-g54-8-128-pta', 'motorola-moto-g54', 'Moto G54 5G', 'matched', 8, 128, 'PTA Approved', 35000, 42000, 'Sealed / Box-Pack', 'Dual SIM'),
  motoRange('moto-g54-8-128-nonpta', 'motorola-moto-g54', 'Moto G54 5G', 'matched', 8, 128, 'Non-PTA', 20000, 28000, 'Used', 'SIM Unlocked'),
  motoRange('moto-g54-12-256-pta', 'motorola-moto-g54', 'Moto G54 5G', 'matched', 12, 256, 'PTA Approved', 40000, 46000, 'Sealed / Box-Pack', 'Dual SIM'),

  motoRange('moto-g55-8-256-cpid', 'motorola-moto-g55-5g', 'Moto G55 5G', 'matched', 8, 256, 'Server Approved / CPID', 43000, 52000, 'Fresh / Like-New', 'Dual SIM'),
  motoRange('moto-g55-8-256-nonpta', 'motorola-moto-g55-5g', 'Moto G55 5G', 'matched', 8, 256, 'Non-PTA', 28000, 36000, 'Fresh / Like-New', 'SIM Unlocked'),

  motoRange('moto-g84-12-256-pta', 'motorola-moto-g84', 'Moto G84 5G', 'matched', 12, 256, 'PTA Approved', 62000, 74000, 'Sealed / Box-Pack', 'Dual SIM'),
  motoRange('moto-g84-12-256-nonpta', 'motorola-moto-g84', 'Moto G84 5G', 'matched', 12, 256, 'Non-PTA', 32000, 42000, 'Used', 'SIM Unlocked'),

  motoRange('moto-g85-8-128-pta', 'motorola-moto-g85', 'Moto G85 5G', 'matched', 8, 128, 'PTA Approved', 68000, 82000, 'Sealed / Box-Pack', 'Dual SIM'),
  motoRange('moto-g85-12-256-pta', 'motorola-moto-g85', 'Moto G85 5G', 'matched', 12, 256, 'PTA Approved', 75000, 90000, 'Sealed / Box-Pack', 'Dual SIM'),
  motoRange('moto-g85-12-256-nonpta', 'motorola-moto-g85', 'Moto G85 5G', 'matched', 12, 256, 'Non-PTA', 45000, 56000, 'Fresh / Like-New', 'SIM Unlocked'),

  // Moto G Stylus 5G (2024) (Catalogued 8/256 + Variant Mismatch 8/128)
  motoRange('moto-gs24-8-256-pta', 'motorola-moto-g-stylus-5g-2024', 'Moto G Stylus 5G (2024)', 'matched', 8, 256, 'PTA Approved', 42000, 54000, 'Fresh / Like-New', 'Physical + eSIM'),
  motoRange('moto-gs24-8-256-nonpta', 'motorola-moto-g-stylus-5g-2024', 'Moto G Stylus 5G (2024)', 'matched', 8, 256, 'Non-PTA', 32000, 40000, 'Fresh / Like-New', 'SIM Unlocked'),
  motoRange('moto-gs24-8-128-nonpta', 'motorola-moto-g-stylus-5g-2024', 'Moto G Stylus 5G (2024)', 'variant-mismatch', 8, 128, 'Non-PTA', 26000, 32000, 'Used', 'SIM Unlocked', '8GB/128GB US import variant not in primary catalog variant list'),
  motoRange('moto-gs24-8-128-jv', 'motorola-moto-g-stylus-5g-2024', 'Moto G Stylus 5G (2024)', 'variant-mismatch', 8, 128, 'JV / Factory Locked / SIM Locked', 22000, 27000, 'Used', 'SIM Locked'),

  // Razr 40 Ultra / 50 / 50 Ultra (Catalogued)
  motoRange('moto-r40u-8-256-nonpta', 'motorola-razr-40-ultra', 'Razr 40 Ultra', 'matched', 8, 256, 'Non-PTA', 70000, 95000, 'Used', 'SIM Unlocked'),
  motoRange('moto-r40u-8-256-pta', 'motorola-razr-40-ultra', 'Razr 40 Ultra', 'matched', 8, 256, 'PTA Approved', 115000, 145000, 'Fresh / Like-New', 'Physical + eSIM'),
  motoRange('moto-r40u-12-512-pta', 'motorola-razr-40-ultra', 'Razr 40 Ultra', 'matched', 12, 512, 'PTA Approved', 135000, 165000, 'Fresh / Like-New', 'Physical + eSIM'),

  motoRange('moto-r50-8-256-pta', 'motorola-razr-50', 'Motorola Razr 50', 'matched', 8, 256, 'PTA Approved', 70000, 95000, 'Fresh / Like-New', 'Physical + eSIM', 'Open-market stock; official box-pack PTA units can exceed Rs. 155k+'),
  motoRange('moto-r50-8-256-cpid', 'motorola-razr-50', 'Motorola Razr 50', 'matched', 8, 256, 'Server Approved / CPID', 72000, 82000, 'Fresh / Like-New', 'Physical + eSIM'),
  motoRange('moto-r50-8-256-nonpta', 'motorola-razr-50', 'Motorola Razr 50', 'matched', 8, 256, 'Non-PTA', 68000, 88000, 'Used', 'SIM Unlocked'),
  motoRange('moto-r50-12-512-official', 'motorola-razr-50', 'Motorola Razr 50', 'matched', 12, 512, 'Official PTA / Tax Paid', 175000, 215000, 'Sealed / Box-Pack', 'Physical + eSIM'),

  motoRange('moto-r50u-12-512-official', 'motorola-razr-50-ultra', 'Razr 50 Ultra', 'matched', 12, 512, 'Official PTA / Tax Paid', 220000, 255000, 'Sealed / Box-Pack', 'Physical + eSIM'),
  motoRange('moto-r50u-12-512-nonpta', 'motorola-razr-50-ultra', 'Razr 50 Ultra', 'matched', 12, 512, 'Non-PTA', 150000, 195000, 'Fresh / Like-New', 'SIM Unlocked'),

  // Uncatalogued Pakistani Market Motorola Models (Flagged separately)
  motoRange('moto-r2022-8-256-pta', null, 'Razr 2022', 'uncatalogued', 8, 256, 'PTA Approved', 55000, 65000, 'Used', 'Physical + eSIM'),
  motoRange('moto-r60-8-256-unv', null, 'Razr 60', 'uncatalogued', 8, 256, 'Unverified Approval Status', 75000, 95000, 'Fresh / Like-New', 'Physical + eSIM', 'Tax-paid status unverified'),

  motoRange('moto-e21-6-128-nonpta', null, 'Edge 2021', 'uncatalogued', 6, 128, 'Non-PTA', 25000, 29000, 'Used', 'SIM Unlocked'),
  motoRange('moto-e21-6-256-nonpta', null, 'Edge 2021', 'uncatalogued', 6, 256, 'Non-PTA', 28000, 32000, 'Used', 'SIM Unlocked'),
  motoRange('moto-e21-8-256-nonpta', null, 'Edge 2021', 'uncatalogued', 8, 256, 'Non-PTA', 32000, 36000, 'Used', 'SIM Unlocked'),
  motoRange('moto-e22-8-128-nonpta', null, 'Edge 2022', 'uncatalogued', 8, 128, 'Non-PTA', 25000, 30000, 'Used', 'SIM Unlocked'),
  motoRange('moto-e30p-12-256-official', null, 'Edge 30 Pro', 'uncatalogued', 12, 256, 'Official PTA / Tax Paid', 58000, 70000, 'Fresh / Like-New', 'Single SIM'),

  motoRange('moto-e24-8-256-official', null, 'Edge 2024', 'uncatalogued', 8, 256, 'Official PTA / Tax Paid', 48000, 56000, 'Fresh / Like-New', 'Physical + eSIM'),
  motoRange('moto-e24-8-256-jv', null, 'Edge 2024', 'uncatalogued', 8, 256, 'JV / Factory Locked / SIM Locked', 34000, 44000, 'Used', 'SIM Locked'),
  motoRange('moto-e25-8-256-pta', null, 'Edge 2025', 'uncatalogued', 8, 256, 'PTA Approved', 64000, 75000, 'Fresh / Like-New', 'Physical + eSIM'),
  motoRange('moto-e60p-12-256-official', null, 'Edge 60 Pro', 'uncatalogued', 12, 256, 'Official PTA / Tax Paid', 112000, 140000, 'Sealed / Box-Pack', 'Dual SIM'),
  motoRange('moto-e70p-8-256-unv', null, 'Edge 70 Pro', 'uncatalogued', 8, 256, 'Unverified Approval Status', 122000, 132000, 'Fresh / Like-New', 'Physical + eSIM', 'Tax-paid classification unverified'),

  motoRange('moto-gp22-4-64-nonpta', null, 'Moto G Power (2022)', 'uncatalogued', 4, 64, 'Non-PTA', 10000, 15000, 'Used', 'SIM Unlocked'),
  motoRange('moto-gp23-4-128-nonpta', null, 'Moto G Power (2023)', 'uncatalogued', 4, 128, 'Non-PTA', 18000, 23000, 'Used', 'SIM Unlocked'),
  motoRange('moto-gp24-8-128-official', null, 'Moto G Power 5G (2024)', 'uncatalogued', 8, 128, 'Official PTA / Tax Paid', 36000, 40000, 'Fresh / Like-New', 'Physical + eSIM'),
  motoRange('moto-gp24-8-128-cpid', null, 'Moto G Power 5G (2024)', 'uncatalogued', 8, 128, 'Server Approved / CPID', 32000, 35000, 'Fresh / Like-New', 'Physical + eSIM'),
  motoRange('moto-gp24-8-128-nonpta', null, 'Moto G Power 5G (2024)', 'uncatalogued', 8, 128, 'Non-PTA', 20000, 27000, 'Used', 'SIM Unlocked'),
  motoRange('moto-gp25-8-128-pta', null, 'Moto G Power (2025)', 'uncatalogued', 8, 128, 'PTA Approved', 35000, 40000, 'Fresh / Like-New', 'Physical + eSIM'),
  motoRange('moto-gp25-8-128-jv', null, 'Moto G Power (2025)', 'uncatalogued', 8, 128, 'JV / Factory Locked / SIM Locked', 24000, 27000, 'Used', 'SIM Locked'),

  motoRange('moto-gs20-4-128-nonpta', null, 'Moto G Stylus (2020)', 'uncatalogued', 4, 128, 'Non-PTA', 13000, 16000, 'Used', 'SIM Unlocked'),
  motoRange('moto-gs21-4-128-nonpta', null, 'Moto G Stylus 5G (2021)', 'uncatalogued', 4, 128, 'Non-PTA', 14000, 17500, 'Used', 'SIM Unlocked'),
  motoRange('moto-gs23-4-64-unv', null, 'Moto G Stylus (2023)', 'uncatalogued', 4, 64, 'Unverified Approval Status', 22000, 25000, 'Used', 'Single SIM', 'Exact PTA approval type unverified'),
  motoRange('moto-gs23-4-128-nonpta', null, 'Moto G Stylus 5G (2023)', 'uncatalogued', 4, 128, 'Non-PTA', 19000, 22000, 'Used', 'SIM Unlocked'),
  motoRange('moto-gs25-8-128-fu', null, 'Moto G Stylus 5G (2025)', 'uncatalogued', 8, 128, 'Factory Unlocked Non-PTA', 38000, 43000, 'Fresh / Like-New', 'SIM Unlocked'),
  motoRange('moto-gs25-8-128-jv', null, 'Moto G Stylus 5G (2025)', 'uncatalogued', 8, 128, 'JV / Factory Locked / SIM Locked', 32000, 36000, 'Fresh / Like-New', 'SIM Locked'),

  motoRange('moto-g5g23-4-64-nonpta', null, 'Moto G 5G (2023)', 'uncatalogued', 4, 64, 'Non-PTA', 16500, 22000, 'Used', 'SIM Unlocked'),
  motoRange('moto-g5g24-4-128-nonpta', null, 'Moto G 5G (2024)', 'uncatalogued', 4, 128, 'Non-PTA', 18000, 22000, 'Used', 'SIM Unlocked'),
  motoRange('moto-g5g25-4-64-official', null, 'Moto G 5G (2025)', 'uncatalogued', 4, 64, 'Official PTA / Tax Paid', 29500, 33000, 'Fresh / Like-New', 'Physical + eSIM'),
  motoRange('moto-g5g25-4-64-cpid', null, 'Moto G 5G (2025)', 'uncatalogued', 4, 64, 'Server Approved / CPID', 26500, 29000, 'Fresh / Like-New', 'Physical + eSIM'),
  motoRange('moto-g5g25-4-128-official', null, 'Moto G 5G (2025)', 'uncatalogued', 4, 128, 'Official PTA / Tax Paid', 34000, 38000, 'Fresh / Like-New', 'Physical + eSIM'),
  motoRange('moto-g5g25-4-128-cpid', null, 'Moto G 5G (2025)', 'uncatalogued', 4, 128, 'Server Approved / CPID', 30000, 33000, 'Fresh / Like-New', 'Physical + eSIM'),
  motoRange('moto-g5g25-4-128-nonpta', null, 'Moto G 5G (2025)', 'uncatalogued', 4, 128, 'Non-PTA', 19500, 24000, 'Used', 'SIM Unlocked'),

  motoRange('moto-gplay24-4-64-nonpta', null, 'Moto G Play (2024)', 'uncatalogued', 4, 64, 'Non-PTA', 14500, 17500, 'Used', 'SIM Unlocked'),
  motoRange('moto-gplay26-4-64-unv', null, 'Moto G Play (2026)', 'uncatalogued', 4, 64, 'Unverified Approval Status', 26000, 29000, 'Fresh / Like-New', 'Physical + eSIM', 'Tax-paid status unverified'),
];
