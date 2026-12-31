import { UpcomingPhone, UpcomingTrialPriceInput, UpcomingTrialPriceOutlook } from '../types/smartphone';

export interface MedianExpectedPriceResult {
  deltas: number[];
  medianDelta: number;
  rawProjectedPkr: number;
  roundedPkr: number;
  formattedPkr: string;
}

/**
 * Independent DialSpecs historical price formula:
 * 1. Compute generational price changes between consecutive comparable launches.
 * 2. Take the median generational price change.
 * 3. Add the median change to the latest comparable Pakistan launch price.
 * 4. Round to the nearest Rs. 5,000.
 *
 * Does NOT require a manufacturer-confirmed launch price for the future model.
 */
export function calculateMedianExpectedPkr(historicalPricesPkr: number[]): MedianExpectedPriceResult {
  if (historicalPricesPkr.length < 3) {
    throw new Error('At least 3 comparable historical Pakistan launch prices are required.');
  }
  const deltas: number[] = [];
  for (let i = 1; i < historicalPricesPkr.length; i++) {
    deltas.push(historicalPricesPkr[i] - historicalPricesPkr[i - 1]);
  }
  const sorted = [...deltas].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const medianDelta =
    sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  const latest = historicalPricesPkr[historicalPricesPkr.length - 1];
  const rawProjectedPkr = latest + medianDelta;
  const roundedPkr = Math.round(rawProjectedPkr / 5000) * 5000;
  return {
    deltas,
    medianDelta,
    rawProjectedPkr,
    roundedPkr,
    formattedPkr: `Rs. ${roundedPkr.toLocaleString('en-PK')}`,
  };
}

function formatSignedPkr(value: number): string {
  const rounded = Math.round(value);
  const sign = rounded >= 0 ? '+' : '−';
  return `${sign}Rs. ${Math.abs(rounded).toLocaleString('en-PK')}`;
}

interface HistoricalEstimateConfig {
  marketBasis: string;
  confidence: 'high' | 'medium' | 'low';
  inputs: (UpcomingTrialPriceInput & { numericPrice: number })[];
  sources?: { label: string; url: string }[];
  updateSummaryNote?: string;
}

function buildOutlookFromConfig(config: HistoricalEstimateConfig): UpcomingTrialPriceOutlook {
  const prices = config.inputs.map((inp) => inp.numericPrice);
  const result = calculateMedianExpectedPkr(prices);
  const steps = config.inputs.map((inp, idx) => {
    const base = `${inp.model} (${inp.variant}, ${inp.launchDate}) ${inp.pricePkr}`;
    if (idx === 0) return base;
    return `${base} (${formatSignedPkr(result.deltas[idx - 1])})`;
  });
  const latest = prices[prices.length - 1];
  const deltaDesc =
    result.deltas.length === 2
      ? `(${Math.round(result.deltas[0]).toLocaleString('en-PK')} + ${Math.round(result.deltas[1]).toLocaleString('en-PK')}) / 2 = ${formatSignedPkr(result.medianDelta)}`
      : `${formatSignedPkr(result.medianDelta)}`;

  return {
    amountPkr: result.formattedPkr,
    statusLabel: 'Expected (Not Official)',
    marketBasis: config.marketBasis,
    calculation: `${steps.join(' → ')}. Median generation change: ${deltaDesc}. Rs. ${latest.toLocaleString('en-PK')} ${result.medianDelta >= 0 ? '+' : '−'} Rs. ${Math.abs(Math.round(result.medianDelta)).toLocaleString('en-PK')} = Rs. ${Math.round(result.rawProjectedPkr).toLocaleString('en-PK')} → rounded to nearest Rs. 5,000 = ${result.formattedPkr}.`,
    confidence: config.confidence,
    inputs: config.inputs.map(({ numericPrice: _n, ...rest }) => rest),
    sources: config.sources ?? [],
  };
}

/**
 * Independent historical Pakistan launch-price calculations built from DialSpecs'
 * own catalog history for existing upcoming pages (excluding pages with a trialDossier,
 * which carry their own priceOutlook in upcomingTrial10.ts).
 *
 * Excluded where comparable 3-generation data is genuinely insufficient or contains
 * anomalous outliers (e.g., Galaxy S27+, where S24+ exceeds S24 Ultra in catalog data).
 */
const HISTORICAL_PRICE_CONFIGS: Record<string, HistoricalEstimateConfig> = {
  'apple-iphone-18': {
    marketBasis:
      'Independent DialSpecs estimate from the previous 3 comparable Apple iPhone base-model (5G · 256 GB) Pakistan entries in our catalog. No official Apple announcement is required for this pre-launch estimate.',
    confidence: 'medium',
    inputs: [
      {
        model: 'iPhone 15',
        variant: '5G · 256 GB',
        launchDate: 'September 2023',
        pricePkr: 'Rs. 335,000',
        numericPrice: 335000,
        sourceLabel: 'DialSpecs catalog — iPhone 15',
        sourceUrl: '/phones/apple-iphone-15',
      },
      {
        model: 'iPhone 16',
        variant: '5G · 256 GB',
        launchDate: 'September 2024',
        pricePkr: 'Rs. 414,999',
        numericPrice: 414999,
        sourceLabel: 'DialSpecs catalog — iPhone 16',
        sourceUrl: '/phones/apple-iphone-16',
      },
      {
        model: 'iPhone 17',
        variant: '5G · 256 GB',
        launchDate: 'September 2025',
        pricePkr: 'Rs. 381,999',
        numericPrice: 381999,
        sourceLabel: 'DialSpecs catalog — iPhone 17',
        sourceUrl: '/phones/apple-iphone-17',
      },
    ],
  },
  'apple-iphone-19-pro': {
    marketBasis:
      'Independent DialSpecs estimate from the previous 3 comparable Apple iPhone Pro (5G · 256 GB) Pakistan entries in our catalog. PTA-approved retail basis; no official Apple announcement required.',
    confidence: 'medium',
    inputs: [
      {
        model: 'iPhone 16 Pro',
        variant: '5G · 256 GB',
        launchDate: 'September 2024',
        pricePkr: 'Rs. 459,999',
        numericPrice: 459999,
        sourceLabel: 'DialSpecs catalog — iPhone 16 Pro',
        sourceUrl: '/phones/apple-iphone-16-pro',
      },
      {
        model: 'iPhone 17 Pro',
        variant: '5G · 256 GB',
        launchDate: 'September 2025',
        pricePkr: 'Rs. 442,395',
        numericPrice: 442395,
        sourceLabel: 'DialSpecs catalog — iPhone 17 Pro',
        sourceUrl: '/phones/apple-iphone-17-pro',
      },
      {
        model: 'iPhone 18 Pro',
        variant: '5G · 256 GB',
        launchDate: 'September 2026',
        pricePkr: 'Rs. 563,999',
        numericPrice: 563999,
        sourceLabel: 'DialSpecs catalog — iPhone 18 Pro',
        sourceUrl: '/phones/apple-iphone-18-pro',
      },
    ],
  },
  'samsung-galaxy-s27': {
    marketBasis:
      'Independent DialSpecs estimate from the previous 3 comparable Samsung Galaxy S base-model (5G · 256 GB) Pakistan entries in our catalog. S24 shipped with 8 GB RAM while S25/S26 moved to 12 GB.',
    confidence: 'medium',
    inputs: [
      {
        model: 'Galaxy S24',
        variant: '5G · 8 GB / 256 GB',
        launchDate: 'January 2024',
        pricePkr: 'Rs. 207,999',
        numericPrice: 207999,
        sourceLabel: 'DialSpecs catalog — Galaxy S24',
        sourceUrl: '/phones/samsung-galaxy-s24',
      },
      {
        model: 'Galaxy S25',
        variant: '5G · 12 GB / 256 GB',
        launchDate: 'January 2025',
        pricePkr: 'Rs. 265,499',
        numericPrice: 265499,
        sourceLabel: 'DialSpecs catalog — Galaxy S25',
        sourceUrl: '/phones/samsung-galaxy-s25',
      },
      {
        model: 'Galaxy S26',
        variant: '5G · 12 GB / 256 GB',
        launchDate: 'February 2026',
        pricePkr: 'Rs. 312,999',
        numericPrice: 312999,
        sourceLabel: 'DialSpecs catalog — Galaxy S26',
        sourceUrl: '/phones/samsung-galaxy-s26',
      },
    ],
  },
  'samsung-galaxy-s27-ultra': {
    marketBasis:
      'Independent DialSpecs estimate from the previous 3 comparable Samsung Galaxy S Ultra (5G · 12 GB / 256 GB) Pakistan entries in our catalog.',
    confidence: 'medium',
    inputs: [
      {
        model: 'Galaxy S24 Ultra',
        variant: '5G · 12 GB / 256 GB',
        launchDate: 'January 2024',
        pricePkr: 'Rs. 369,999',
        numericPrice: 369999,
        sourceLabel: 'DialSpecs catalog — Galaxy S24 Ultra',
        sourceUrl: '/phones/samsung-galaxy-s24-ultra',
      },
      {
        model: 'Galaxy S25 Ultra',
        variant: '5G · 12 GB / 256 GB',
        launchDate: 'January 2025',
        pricePkr: 'Rs. 389,999',
        numericPrice: 389999,
        sourceLabel: 'DialSpecs catalog — Galaxy S25 Ultra',
        sourceUrl: '/phones/samsung-galaxy-s25-ultra',
      },
      {
        model: 'Galaxy S26 Ultra',
        variant: '5G · 12 GB / 256 GB',
        launchDate: 'February 2026',
        pricePkr: 'Rs. 387,995',
        numericPrice: 387995,
        sourceLabel: 'DialSpecs catalog — Galaxy S26 Ultra',
        sourceUrl: '/phones/samsung-galaxy-s26-ultra',
      },
    ],
  },
  'samsung-galaxy-a58-5g': {
    marketBasis:
      'Independent DialSpecs estimate from the previous 3 comparable Samsung Galaxy A5x 5G (8 GB / 256 GB) Pakistan entries in our catalog.',
    confidence: 'medium',
    inputs: [
      {
        model: 'Galaxy A55 5G',
        variant: '5G · 8 GB / 256 GB',
        launchDate: 'March 2024',
        pricePkr: 'Rs. 139,999',
        numericPrice: 139999,
        sourceLabel: 'DialSpecs catalog — Galaxy A55 5G',
        sourceUrl: '/phones/samsung-galaxy-a55-5g',
      },
      {
        model: 'Galaxy A56 5G',
        variant: '5G · 8 GB / 256 GB',
        launchDate: 'March 2025',
        pricePkr: 'Rs. 137,999',
        numericPrice: 137999,
        sourceLabel: 'DialSpecs catalog — Galaxy A56 5G',
        sourceUrl: '/phones/samsung-galaxy-a56-5g',
      },
      {
        model: 'Galaxy A57 5G',
        variant: '5G · 8 GB / 256 GB',
        launchDate: 'April 2026',
        pricePkr: 'Rs. 157,995',
        numericPrice: 157995,
        sourceLabel: 'DialSpecs catalog — Galaxy A57 5G',
        sourceUrl: '/phones/samsung-galaxy-a57-5g',
      },
    ],
  },
  'redmi-note-16': {
    marketBasis:
      'Independent DialSpecs estimate from the previous 3 comparable Redmi Note base 4G (8 GB / 128 GB) Pakistan entries in our catalog.',
    confidence: 'medium',
    inputs: [
      {
        model: 'Redmi Note 13',
        variant: '4G · 8 GB / 128 GB',
        launchDate: 'January 2024',
        pricePkr: 'Rs. 46,499',
        numericPrice: 46499,
        sourceLabel: 'DialSpecs catalog — Redmi Note 13',
        sourceUrl: '/phones/redmi-note-13',
      },
      {
        model: 'Redmi Note 14',
        variant: '4G · 8 GB / 128 GB',
        launchDate: 'January 2025',
        pricePkr: 'Rs. 54,999',
        numericPrice: 54999,
        sourceLabel: 'DialSpecs catalog — Redmi Note 14',
        sourceUrl: '/phones/redmi-note-14',
      },
      {
        model: 'Redmi Note 15',
        variant: '4G · 8 GB / 128 GB',
        launchDate: 'March 2026',
        pricePkr: 'Rs. 75,999',
        numericPrice: 75999,
        sourceLabel: 'DialSpecs catalog — Redmi Note 15',
        sourceUrl: '/phones/redmi-note-15',
      },
    ],
  },
  'redmi-note-16-pro': {
    marketBasis:
      'Independent DialSpecs estimate from the previous 3 comparable Redmi Note Pro 4G (8 GB / 256 GB) Pakistan entries in our catalog.',
    confidence: 'medium',
    inputs: [
      {
        model: 'Redmi Note 13 Pro',
        variant: '4G · 8 GB / 256 GB',
        launchDate: 'January 2024',
        pricePkr: 'Rs. 74,999',
        numericPrice: 74999,
        sourceLabel: 'DialSpecs catalog — Redmi Note 13 Pro',
        sourceUrl: '/phones/xiaomi-redmi-note-13-pro',
      },
      {
        model: 'Redmi Note 14 Pro',
        variant: '4G · 8 GB / 256 GB',
        launchDate: 'January 2025',
        pricePkr: 'Rs. 79,999',
        numericPrice: 79999,
        sourceLabel: 'DialSpecs catalog — Redmi Note 14 Pro',
        sourceUrl: '/phones/redmi-note-14-pro',
      },
      {
        model: 'Redmi Note 15 Pro',
        variant: '4G · 8 GB / 256 GB',
        launchDate: 'March 2026',
        pricePkr: 'Rs. 100,999',
        numericPrice: 100999,
        sourceLabel: 'DialSpecs catalog — Redmi Note 15 Pro',
        sourceUrl: '/phones/redmi-note-15-pro',
      },
    ],
  },
  'redmi-note-16-pro-plus-5g': {
    marketBasis:
      'Independent DialSpecs estimate from the previous 3 comparable Redmi Note Pro+ 5G (12 GB / 512 GB) Pakistan entries in our catalog.',
    confidence: 'medium',
    inputs: [
      {
        model: 'Redmi Note 13 Pro+ 5G',
        variant: '5G · 12 GB / 512 GB',
        launchDate: 'January 2024',
        pricePkr: 'Rs. 126,499',
        numericPrice: 126499,
        sourceLabel: 'DialSpecs catalog — Redmi Note 13 Pro+ 5G',
        sourceUrl: '/phones/redmi-note-13-pro-plus-5g',
      },
      {
        model: 'Redmi Note 14 Pro+ 5G',
        variant: '5G · 12 GB / 512 GB',
        launchDate: 'January 2025',
        pricePkr: 'Rs. 134,999',
        numericPrice: 134999,
        sourceLabel: 'DialSpecs catalog — Redmi Note 14 Pro+ 5G',
        sourceUrl: '/phones/redmi-note-14-pro-plus-5g',
      },
      {
        model: 'Redmi Note 15 Pro+ 5G',
        variant: '5G · 12 GB / 512 GB',
        launchDate: 'July 2026',
        pricePkr: 'Rs. 184,999',
        numericPrice: 184999,
        sourceLabel: 'DialSpecs catalog — Redmi Note 15 Pro+ 5G',
        sourceUrl: '/phones/redmi-note-15-pro-plus-5g',
      },
    ],
  },
  'xiaomi-18': {
    marketBasis:
      'Independent DialSpecs estimate from the previous 3 comparable Xiaomi numbered flagship (5G · 12 GB / 512 GB) Pakistan entries in our catalog (Xiaomi 14, 15, and 17).',
    confidence: 'medium',
    inputs: [
      {
        model: 'Xiaomi 14',
        variant: '5G · 12 GB / 512 GB',
        launchDate: 'February 2024',
        pricePkr: 'Rs. 285,995',
        numericPrice: 285995,
        sourceLabel: 'DialSpecs catalog — Xiaomi 14',
        sourceUrl: '/phones/xiaomi-14',
      },
      {
        model: 'Xiaomi 15',
        variant: '5G · 12 GB / 512 GB',
        launchDate: 'March 2025',
        pricePkr: 'Rs. 269,999',
        numericPrice: 269999,
        sourceLabel: 'DialSpecs catalog — Xiaomi 15',
        sourceUrl: '/phones/xiaomi-15',
      },
      {
        model: 'Xiaomi 17',
        variant: '5G · 12 GB / 512 GB',
        launchDate: 'March 2026',
        pricePkr: 'Rs. 329,999',
        numericPrice: 329999,
        sourceLabel: 'DialSpecs catalog — Xiaomi 17',
        sourceUrl: '/phones/xiaomi-17',
      },
    ],
  },
  'xiaomi-18-ultra': {
    marketBasis:
      'Independent DialSpecs estimate from the previous 3 comparable Xiaomi Ultra flagship (5G · 16 GB / 512 GB) Pakistan entries in our catalog (Xiaomi 14 Ultra, 15 Ultra, and 17 Ultra).',
    confidence: 'medium',
    inputs: [
      {
        model: 'Xiaomi 14 Ultra',
        variant: '5G · 16 GB / 512 GB',
        launchDate: 'February 2024',
        pricePkr: 'Rs. 369,599',
        numericPrice: 369599,
        sourceLabel: 'DialSpecs catalog — Xiaomi 14 Ultra',
        sourceUrl: '/phones/xiaomi-14-ultra',
      },
      {
        model: 'Xiaomi 15 Ultra',
        variant: '5G · 16 GB / 512 GB',
        launchDate: 'February 2025',
        pricePkr: 'Rs. 399,999',
        numericPrice: 399999,
        sourceLabel: 'DialSpecs catalog — Xiaomi 15 Ultra',
        sourceUrl: '/phones/xiaomi-15-ultra',
      },
      {
        model: 'Xiaomi 17 Ultra',
        variant: '5G · 16 GB / 512 GB',
        launchDate: 'March 2026',
        pricePkr: 'Rs. 479,999',
        numericPrice: 479999,
        sourceLabel: 'DialSpecs catalog — Xiaomi 17 Ultra',
        sourceUrl: '/phones/xiaomi-17-ultra',
      },
    ],
  },
};

export function applyHistoricalPriceEstimates(phone: UpcomingPhone): UpcomingPhone {
  if (phone.trialDossier) return phone;
  const slug = phone.id.replace(/^upcoming-/, '').toLowerCase();
  const config = HISTORICAL_PRICE_CONFIGS[slug];
  if (!config) return phone;

  const priceCalculation = buildOutlookFromConfig(config);
  return {
    ...phone,
    pakistanPriceStatus: 'Estimated',
    expectedPriceRangePkr: priceCalculation.amountPkr,
    expectedNonPtaPriceRangePkr: undefined,
    expectedPriceLevel: 'Estimated',
    priceCalculation,
  };
}
