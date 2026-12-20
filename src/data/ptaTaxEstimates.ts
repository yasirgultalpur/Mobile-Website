import { Smartphone } from '../types/smartphone';
import { isImportedSeoModel } from '../utils/ptaPolicy';

export type PtaTaxBasis = 'fbr-used' | 'launch-price';

export interface PtaTaxEstimate {
  slug: string;
  basis: PtaTaxBasis;
  passportPkr: number;
  cnicFilerPkr: number;
  cnicNonFilerPkr: number;
  /** Only populated for launch-price based estimates; never claims an FBR used valuation */
  launchPriceUsd?: number;
  launchBasisNote?: string;
}

export const PTA_USD_RATE_PKR = 280;

export const PTA_FBR_DISCLAIMER =
  'PTA tax shown is an estimate based on the FBR used-phone valuation (VR 2070/2026) at Rs 280/US$. The final amount is confirmed only through your DIRBS PSID.';

export const PTA_LAUNCH_DISCLAIMER =
  'PTA tax shown is an estimate. The final amount is confirmed only through your DIRBS PSID. Calculated from the indicative launch price using FBR slab rates at Rs 280/US$ (not an FBR used-phone valuation). Disputed charges (10% fine, 4% additional duty, Rs 250 fee) are excluded.';

/**
 * Verifies against Pakistan FBR DIRBS mobile tax slabs (at Rs 280/US$, excluding
 * disputed 10% fine / 4% additional duty / Rs 250 fee) — matches all 27 supplied
 * FBR valuation figures to the exact rupee.
 */
export function calculateIndicativePtaTaxFromUsd(usdValue: number): {
  passportPkr: number;
  cnicFilerPkr: number;
  cnicNonFilerPkr: number;
} {
  const pkrValue = usdValue * PTA_USD_RATE_PKR;

  let regulatoryDuty = 0;
  let mobileLevy = 0;
  let salesTaxRate = 0.18;
  let incomeTaxFiler = 0;
  let incomeTaxNonFiler = 0;

  if (usdValue <= 30) {
    regulatoryDuty = 240;
    mobileLevy = 100;
    salesTaxRate = 0.18;
    incomeTaxFiler = 100;
    incomeTaxNonFiler = 200;
  } else if (usdValue <= 100) {
    regulatoryDuty = 2400;
    mobileLevy = 200;
    salesTaxRate = 0.18;
    incomeTaxFiler = 100;
    incomeTaxNonFiler = 200;
  } else if (usdValue <= 200) {
    regulatoryDuty = 6000;
    mobileLevy = 200;
    salesTaxRate = 0.18;
    incomeTaxFiler = 100;
    incomeTaxNonFiler = 200;
  } else if (usdValue <= 350) {
    regulatoryDuty = 8800;
    mobileLevy = 1800;
    salesTaxRate = 0.18;
    incomeTaxFiler = 970;
    incomeTaxNonFiler = 1940;
  } else if (usdValue <= 500) {
    regulatoryDuty = 12000;
    mobileLevy = 4000;
    salesTaxRate = 0.18;
    incomeTaxFiler = 5000;
    incomeTaxNonFiler = 10000;
  } else if (usdValue <= 700) {
    regulatoryDuty = 17600;
    mobileLevy = 8000;
    salesTaxRate = 0.25;
    incomeTaxFiler = 11500;
    incomeTaxNonFiler = 23000;
  } else {
    regulatoryDuty = 17600;
    mobileLevy = 16000;
    salesTaxRate = 0.25;
    incomeTaxFiler = 11500;
    incomeTaxNonFiler = 23000;
  }

  const salesTax = pkrValue * salesTaxRate;
  const passportPkr = Math.round(regulatoryDuty + mobileLevy + salesTax);
  return {
    passportPkr,
    cnicFilerPkr: passportPkr + incomeTaxFiler,
    cnicNonFilerPkr: passportPkr + incomeTaxNonFiler,
  };
}

/**
 * 27 exact FBR Valuation Based Estimate records copied verbatim from
 * Specora_PTA_display_pack_488733a5.md (VR 2070/2026 at Rs 280/US$).
 * DO NOT modify or recalculate these figures.
 */
const FBR_USED_ESTIMATES: Record<
  string,
  Pick<PtaTaxEstimate, 'passportPkr' | 'cnicFilerPkr' | 'cnicNonFilerPkr'>
> = {
  // Google Pixel (10)
  'google-pixel-6': { passportPkr: 7338, cnicFilerPkr: 7438, cnicNonFilerPkr: 7538 },
  'google-pixel-6-pro': { passportPkr: 11744, cnicFilerPkr: 11844, cnicNonFilerPkr: 11944 },
  'google-pixel-6a': { passportPkr: 6733, cnicFilerPkr: 6833, cnicNonFilerPkr: 6933 },
  'google-pixel-7': { passportPkr: 11492, cnicFilerPkr: 11592, cnicNonFilerPkr: 11692 },
  'google-pixel-7-pro': { passportPkr: 13508, cnicFilerPkr: 13608, cnicNonFilerPkr: 13708 },
  'google-pixel-8-pro': { passportPkr: 21436, cnicFilerPkr: 22406, cnicNonFilerPkr: 23376 },
  'google-pixel-8a': { passportPkr: 12248, cnicFilerPkr: 12348, cnicNonFilerPkr: 12448 },
  'google-pixel-9': { passportPkr: 21436, cnicFilerPkr: 22406, cnicNonFilerPkr: 23376 },
  'google-pixel-9-pro': { passportPkr: 25216, cnicFilerPkr: 26186, cnicNonFilerPkr: 27156 },
  'google-pixel-9-pro-xl': { passportPkr: 28139, cnicFilerPkr: 29109, cnicNonFilerPkr: 30079 },

  // Apple iPhone (11)
  'apple-iphone-12': { passportPkr: 14062, cnicFilerPkr: 14162, cnicNonFilerPkr: 14262 },
  'apple-iphone-13': { passportPkr: 21940, cnicFilerPkr: 22910, cnicNonFilerPkr: 23880 },
  'apple-iphone-13-pro': { passportPkr: 25367, cnicFilerPkr: 26337, cnicNonFilerPkr: 27307 },
  'apple-iphone-13-pro-max': { passportPkr: 34850, cnicFilerPkr: 39850, cnicNonFilerPkr: 44850 },
  'apple-iphone-14': { passportPkr: 24460, cnicFilerPkr: 25430, cnicNonFilerPkr: 26400 },
  'apple-iphone-14-pro': { passportPkr: 28240, cnicFilerPkr: 29210, cnicNonFilerPkr: 30180 },
  'apple-iphone-14-pro-max': { passportPkr: 36815, cnicFilerPkr: 41815, cnicNonFilerPkr: 46815 },
  'apple-iphone-15': { passportPkr: 35051, cnicFilerPkr: 40051, cnicNonFilerPkr: 45051 },
  'apple-iphone-15-plus': { passportPkr: 35656, cnicFilerPkr: 40656, cnicNonFilerPkr: 45656 },
  'apple-iphone-15-pro': { passportPkr: 39789, cnicFilerPkr: 44789, cnicNonFilerPkr: 49789 },
  'apple-iphone-15-pro-max': { passportPkr: 60950, cnicFilerPkr: 72450, cnicNonFilerPkr: 83950 },

  // Samsung Flagships (1)
  'samsung-galaxy-s23-ultra': { passportPkr: 25972, cnicFilerPkr: 26942, cnicNonFilerPkr: 27912 },

  // OnePlus (5)
  'oneplus-10-pro': { passportPkr: 11895, cnicFilerPkr: 11995, cnicNonFilerPkr: 12095 },
  'oneplus-10t-5g': { passportPkr: 7136, cnicFilerPkr: 7236, cnicNonFilerPkr: 7336 },
  'oneplus-11': { passportPkr: 12298, cnicFilerPkr: 12398, cnicNonFilerPkr: 12498 },
  'oneplus-12': { passportPkr: 21234, cnicFilerPkr: 22204, cnicNonFilerPkr: 23174 },
  'oneplus-12r': { passportPkr: 15070, cnicFilerPkr: 15170, cnicNonFilerPkr: 15270 },
};

/**
 * Remaining 63 imported models using verified official/global base launch price (USD).
 * Displayed strictly as "Estimated Tax – Launch Price Based".
 */
const LAUNCH_PRICE_BASES: Record<string, { usd: number; note: string }> = {
  // Apple iPhone (12)
  'apple-iphone-16': { usd: 799, note: '$799 US launch MSRP (128GB)' },
  'apple-iphone-16-plus': { usd: 899, note: '$899 US launch MSRP (128GB)' },
  'apple-iphone-16-pro': { usd: 999, note: '$999 US launch MSRP (128GB)' },
  'apple-iphone-16-pro-max': { usd: 1199, note: '$1,199 US launch MSRP (256GB)' },
  'apple-iphone-16e': { usd: 599, note: '$599 US launch MSRP (128GB)' },
  'apple-iphone-17': { usd: 799, note: '$799 US launch MSRP' },
  'apple-iphone-17-pro': { usd: 1099, note: '$1,099 US launch MSRP' },
  'apple-iphone-17-pro-max': { usd: 1199, note: '$1,199 US launch MSRP' },
  'apple-iphone-17e': { usd: 599, note: '$599 US launch MSRP' },
  'apple-iphone-18-pro': { usd: 1199, note: '$1,199 US launch MSRP (256GB)' },
  'apple-iphone-18-pro-max': { usd: 1299, note: '$1,299 US launch MSRP' },
  'apple-iphone-air': { usd: 999, note: '$999 US launch MSRP' },

  // Google Pixel (7)
  'google-pixel-7a': { usd: 499, note: '$499 US launch MSRP (128GB)' },
  'google-pixel-8': { usd: 699, note: '$699 US launch MSRP (128GB)' },
  'google-pixel-9-pro-fold': { usd: 1799, note: '$1,799 US launch MSRP (256GB)' },
  'google-pixel-9a': { usd: 499, note: '$499 US launch MSRP (128GB)' },
  'google-pixel-10': { usd: 799, note: '$799 US launch MSRP (128GB)' },
  'google-pixel-10-pro': { usd: 999, note: '$999 US launch MSRP (128GB)' },
  'google-pixel-10-pro-xl': { usd: 1199, note: '$1,199 US launch MSRP (256GB)' },

  // Samsung Flagships (17)
  'samsung-galaxy-s23-fe': { usd: 599, note: '$599 US launch MSRP (128GB)' },
  'samsung-galaxy-s24': { usd: 799, note: '$799 US launch MSRP (128GB)' },
  'samsung-galaxy-s24-plus': { usd: 999, note: '$999 US launch MSRP (256GB)' },
  'samsung-galaxy-s24-ultra': { usd: 1299, note: '$1,299 US launch MSRP (256GB)' },
  'samsung-galaxy-s24-fe': { usd: 649, note: '$649 US launch MSRP (128GB)' },
  'samsung-galaxy-s25': { usd: 799, note: '$799 US launch MSRP (128GB)' },
  'samsung-galaxy-s25-plus': { usd: 999, note: '$999 US launch MSRP (256GB)' },
  'samsung-galaxy-s25-ultra': { usd: 1299, note: '$1,299 US launch MSRP (256GB)' },
  'samsung-galaxy-s25-fe': { usd: 650, note: '$649.99 US launch MSRP (128GB)' },
  'samsung-galaxy-s26': { usd: 899, note: '$899 US launch MSRP' },
  'samsung-galaxy-s26-plus': { usd: 1099, note: '$1,099 US launch MSRP' },
  'samsung-galaxy-s26-ultra': { usd: 1299, note: '$1,299 US launch MSRP' },
  'samsung-galaxy-s26-fe': { usd: 700, note: '$699.99 US launch MSRP (128GB)' },
  'samsung-galaxy-z-flip-6': { usd: 1099, note: '$1,099 US launch MSRP (256GB)' },
  'samsung-galaxy-z-flip7': { usd: 1099, note: '$1,099 US launch MSRP' },
  'samsung-galaxy-z-fold-6': { usd: 1899, note: '$1,899 US launch MSRP (256GB)' },
  'samsung-galaxy-z-fold7': { usd: 1899, note: '$1,899 US launch MSRP' },

  // OnePlus (12)
  'oneplus-8-pro': { usd: 899, note: '$899 US launch MSRP (8/128GB)' },
  'oneplus-9': { usd: 729, note: '$729 US launch MSRP (8/128GB)' },
  'oneplus-9-pro': { usd: 969, note: '$969 US launch MSRP (8/128GB)' },
  'oneplus-11r': { usd: 600, note: '~$600 global launch equivalent' },
  'oneplus-13': { usd: 900, note: '$899.99 US launch MSRP (12/256GB)' },
  'oneplus-13r': { usd: 600, note: '$599.99 US launch MSRP (12/256GB)' },
  'oneplus-13s': { usd: 635, note: '~$635 global launch equivalent (₹54,999)' },
  'oneplus-nord-3': { usd: 490, note: '~$490 global launch equivalent (€449)' },
  'oneplus-nord-4': { usd: 545, note: '~$545 global launch equivalent (€499)' },
  'oneplus-nord-ce-4': { usd: 300, note: '~$300 global launch equivalent (₹24,999)' },
  'oneplus-nord-ce-4-lite': { usd: 305, note: '~$305 global launch equivalent (€279)' },
  'oneplus-open': { usd: 1700, note: '$1,699.99 US launch MSRP (16/512GB)' },

  // Motorola (15)
  'motorola-edge-40': { usd: 650, note: '~$650 global launch equivalent (€599)' },
  'motorola-edge-40-neo': { usd: 430, note: '~$430 global launch equivalent (€399)' },
  'motorola-edge-50-fusion': { usd: 430, note: '~$430 global launch equivalent (€399)' },
  'motorola-edge-50-pro': { usd: 700, note: '~$700 global launch equivalent (€699)' },
  'motorola-edge-50-ultra': { usd: 1060, note: '~$1,060 global launch equivalent (€999)' },
  'motorola-edge-60-fusion': { usd: 350, note: '~$350 global launch equivalent (€329)' },
  'motorola-moto-g-stylus-5g-2024': { usd: 400, note: '$399.99 US launch MSRP' },
  'motorola-moto-g34': { usd: 130, note: '~$130 global launch equivalent (€119)' },
  'motorola-moto-g54': { usd: 200, note: '~$200 global launch equivalent (€200)' },
  'motorola-moto-g55-5g': { usd: 275, note: '~$275 global launch equivalent (€249)' },
  'motorola-moto-g84': { usd: 299, note: '~$299 global launch equivalent (€299)' },
  'motorola-moto-g85': { usd: 350, note: '~$350 global launch equivalent (€349)' },
  'motorola-razr-40-ultra': { usd: 999, note: '$999 US launch MSRP (Razr+ 2023)' },
  'motorola-razr-50': { usd: 970, note: '~$970 global launch equivalent (€899)' },
  'motorola-razr-50-ultra': { usd: 999, note: '$999 US launch MSRP (Razr+ 2024)' },
};

export function getPtaTaxEstimate(
  phone: Pick<Smartphone, 'slug' | 'brandSlug' | 'model'>
): PtaTaxEstimate | undefined {
  if (!isImportedSeoModel(phone)) {
    return undefined;
  }

  const fbr = FBR_USED_ESTIMATES[phone.slug];
  if (fbr) {
    return {
      slug: phone.slug,
      basis: 'fbr-used',
      passportPkr: fbr.passportPkr,
      cnicFilerPkr: fbr.cnicFilerPkr,
      cnicNonFilerPkr: fbr.cnicNonFilerPkr,
    };
  }

  const launch = LAUNCH_PRICE_BASES[phone.slug];
  if (launch) {
    const calculated = calculateIndicativePtaTaxFromUsd(launch.usd);
    return {
      slug: phone.slug,
      basis: 'launch-price',
      passportPkr: calculated.passportPkr,
      cnicFilerPkr: calculated.cnicFilerPkr,
      cnicNonFilerPkr: calculated.cnicNonFilerPkr,
      launchPriceUsd: launch.usd,
      launchBasisNote: launch.note,
    };
  }

  return undefined;
}

export const FBR_PTA_MODEL_SLUGS = Object.keys(FBR_USED_ESTIMATES);
export const LAUNCH_PTA_MODEL_SLUGS = Object.keys(LAUNCH_PRICE_BASES);
