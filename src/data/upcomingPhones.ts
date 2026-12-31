import { BrandLandingSlug, UpcomingPhone } from '../types/smartphone';
import { getUpcomingPhoneImageMeta } from './upcomingPhoneImages';
import { UPCOMING_PHONES_GLOBAL } from './upcomingPhonesGlobal';
import { UPCOMING_PHONES_REGIONAL } from './upcomingPhonesRegional';
import { UPCOMING_PHONES_EXPANSION_2026 } from './upcomingPhonesExpansion2026';
import { UPCOMING_PHONES_PRIORITY_A } from './upcomingPhonesPriorityA';
import { EXTRA_DISTANT_TRIAL_PHONES, applyTrialDossier } from './upcomingTrial10';
import { applyHistoricalPriceEstimates } from './upcomingPriceEstimates';

/**
 * Upcoming / Coming Soon smartphone catalog entries across DialSpecs brands.
 * Strictly separated from the Current Market (`Smartphone[]`) catalog.
 * Every upcoming entry carries a dedicated model-specific concept image.
 */
export const UPCOMING_PHONES: UpcomingPhone[] = [
  ...UPCOMING_PHONES_EXPANSION_2026,
  ...UPCOMING_PHONES_PRIORITY_A,
  ...UPCOMING_PHONES_GLOBAL,
  ...UPCOMING_PHONES_REGIONAL,
  ...EXTRA_DISTANT_TRIAL_PHONES,
].map((rawPhone) => {
  const phone = applyHistoricalPriceEstimates(applyTrialDossier(rawPhone));
  const imageMeta = getUpcomingPhoneImageMeta(phone);
  return {
    ...phone,
    expectedImageUrl: imageMeta.url,
    expectedImageLabel: imageMeta.label,
  };
});

export function getUpcomingPhoneSlug(phone: Pick<UpcomingPhone, 'id'>): string {
  return phone.id.replace(/^upcoming-/, '').toLowerCase();
}

export function findUpcomingPhoneBySlug(slug: string): UpcomingPhone | undefined {
  const normalized = slug.trim().toLowerCase();
  return UPCOMING_PHONES.find((item) => getUpcomingPhoneSlug(item) === normalized);
}

export function buildUpcomingPhonePath(
  phone: Pick<UpcomingPhone, 'id'>,
  fromBrandLanding?: BrandLandingSlug
): string {
  const base = `/upcoming/${getUpcomingPhoneSlug(phone)}`;
  if (fromBrandLanding === 'samsung-flagships' || fromBrandLanding === 'iqoo') {
    return `${base}?from=${fromBrandLanding}`;
  }
  return base;
}

export function getUpcomingPhonesForBrand(brandLandingSlug: BrandLandingSlug): UpcomingPhone[] {
  if (brandLandingSlug === 'samsung-flagships') {
    return UPCOMING_PHONES.filter(
      (item) => item.brandSlug === 'samsung' && item.isSamsungFlagship === true
    );
  }
  if (brandLandingSlug === 'iqoo') {
    return UPCOMING_PHONES.filter(
      (item) => /\biqoo\b/i.test(item.model) || /\biqoo\b/i.test(item.id)
    );
  }
  return UPCOMING_PHONES.filter((item) => item.brandSlug === brandLandingSlug);
}

function shortenValue(raw: string, fallback = 'Not confirmed'): string {
  if (!raw || /not available yet/i.test(raw)) return fallback;
  return raw;
}

export function getUpcomingCardSummary(phone: UpcomingPhone): {
  display: string;
  camera: string;
  chipset: string;
  battery: string;
  launchShort: string;
  priceShort: string;
} {
  const ds = phone.detailedSpecs;

  const displayRaw = ds?.display.value ?? phone.highlightSpecs[0]?.value ?? '';
  const sizeMatch = displayRaw.match(/(\d+(?:\.\d+)?")\s*/);
  const hzMatch = displayRaw.match(/(\d+(?:–\d+)?Hz)/i);
  const display = sizeMatch
    ? `${sizeMatch[1]}${hzMatch ? ` ${hzMatch[1]}` : ''}`
    : shortenValue(displayRaw, 'Pending specs').slice(0, 22);

  const camRaw = ds?.mainCamera.value ?? '';
  const mpMatch = camRaw.match(/(\d+\s*MP(?:\s*\+\s*\d+\s*MP)?)/i);
  const camera = mpMatch
    ? mpMatch[1].replace(/\s+/g, '')
    : /dual/i.test(camRaw)
    ? 'Dual Camera'
    : 'Not confirmed';

  const chipRaw = ds?.chipset.value ?? '';
  const chipset = /not available yet/i.test(chipRaw) || !chipRaw
    ? 'Not confirmed'
    : chipRaw
        .replace(/Qualcomm\s+/gi, '')
        .replace(/MediaTek\s+/gi, '')
        .replace(/Samsung\s+/gi, '')
        .replace(/Google\s+/gi, '')
        .replace(/\s*\([^)]*\)/g, '')
        .split('/')[0]
        .trim();

  const batRaw = ds?.battery.value ?? '';
  const batMatch = batRaw.match(/([\d,]+(?:\s*[–-]\s*[\d,]+)?\s*mAh)/i);
  const chgMatch = ds?.charging.value.match(/(\d+(?:[–-]\d+)?W)/i);
  const battery = batMatch
    ? `${batMatch[1].replace(/\s+/g, '')}${chgMatch ? ` · ${chgMatch[1]}` : ''}`
    : /5,000\s*mAh/i.test(phone.highlightSpecs[2]?.value ?? '')
    ? '5,000 mAh class'
    : 'Not confirmed';

  const launchShort = /not available yet/i.test(phone.expectedLaunch)
    ? 'Launch TBD'
    : phone.expectedLaunch.replace(/\s*\([^)]*\)/g, '').trim();

  let priceShort = 'Not enough data yet';
  const calculatedPrice =
    phone.trialDossier?.priceOutlook.amountPkr ?? phone.priceCalculation?.amountPkr;
  if (calculatedPrice) {
    priceShort = `Expected (Not Official): ${calculatedPrice}`;
  } else if (phone.pakistanPriceStatus === 'Not Announced') {
    priceShort = phone.internationalPrice
      ? `${phone.internationalPrice.split('(')[0].trim()} (Intl)`
      : 'Not enough data yet';
  } else if (phone.expectedPriceRangePkr && !/not available yet/i.test(phone.expectedPriceRangePkr)) {
    const cleanPrice = phone.expectedPriceRangePkr
      .replace(/\s*\([^)]*\)/g, '')
      .replace(/\s*\/\s*.*$/, '')
      .trim();
    priceShort = `Expected (Not Official): ${cleanPrice}`;
  } else if (phone.internationalPrice) {
    priceShort = `${phone.internationalPrice.split('(')[0].trim()} (Intl)`;
  }

  return {
    display,
    camera,
    chipset,
    battery,
    launchShort,
    priceShort,
  };
}
