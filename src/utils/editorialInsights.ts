import { POPULAR_COMPARISONS } from '../data/popularComparisons';
import { Smartphone } from '../types/smartphone';
import { formatPkr, getPositivePrice, getPrimaryVariant } from './formatters';
import { getPhoneDisplayName, isPtaEligibleBrand } from './ptaPolicy';

export interface PhoneEditorialInsights {
  verdict: string;
  pros: string[];
  cons: string[];
}

export interface ComparisonPhoneProsCons {
  phoneId: string;
  displayName: string;
  pros: string[];
  cons: string[];
}

export interface ComparisonFaqItem {
  question: string;
  answer: string;
}

export interface ComparisonEditorialInsights {
  verdict: string;
  perPhone: ComparisonPhoneProsCons[];
  faqs: ComparisonFaqItem[];
}

function hashSlug(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash >>> 0);
}

function getEffectivePrice(phone: Smartphone): number {
  const variant = getPrimaryVariant(phone);
  return getPositivePrice(variant?.pricePkr ?? phone.pricePkr) ?? phone.pricePkr;
}

function getEffectiveRamGb(phone: Smartphone): number {
  const variant = getPrimaryVariant(phone);
  if (variant?.ramGb) return variant.ramGb;
  return Math.max(...(phone.specs.memory.ramOptionsGb.length ? phone.specs.memory.ramOptionsGb : [0]));
}

function getEffectiveStorageGb(phone: Smartphone): number {
  const variant = getPrimaryVariant(phone);
  if (variant?.storageGb) return variant.storageGb;
  return Math.max(
    ...(phone.specs.memory.storageOptionsGb.length ? phone.specs.memory.storageOptionsGb : [0])
  );
}

function isAmoledLike(displayType: string): boolean {
  return /(amoled|oled|ltpo)/i.test(displayType);
}

function isLcdLike(displayType: string): boolean {
  return /(lcd|ips|tft|pls)/i.test(displayType);
}

function hasStrongIpRating(ipRating: string): boolean {
  return /\bIP(?:67|68|69K?)\b/i.test(ipRating);
}

function hasBasicOrNoIpRating(ipRating: string): boolean {
  const clean = ipRating.trim().toLowerCase();
  if (!clean || clean === 'none' || clean === 'n/a' || clean === 'no' || clean === 'unspecified') {
    return true;
  }
  return !hasStrongIpRating(ipRating) && /\bIP(?:[0-4]\d|5[0-4]|X[0-9])\b/i.test(ipRating);
}

function shortChipset(chipset: string): string {
  return chipset
    .replace(/\b(Qualcomm|MediaTek|Samsung|Apple)\s+/gi, '')
    .replace(/\s*\([^)]*\)/g, '')
    .trim();
}

function getPriceTierLabel(pricePkr: number): string {
  if (pricePkr < 35000) return 'entry-level budget';
  if (pricePkr < 65000) return 'budget mid-range';
  if (pricePkr < 120000) return 'mid-range';
  if (pricePkr < 220000) return 'upper mid-range';
  return 'flagship';
}

function buildCuratedRivalMap(): Map<string, string[]> {
  const map = new Map<string, string[]>();
  for (const pair of POPULAR_COMPARISONS) {
    const [a, b] = pair.slugs;
    const listA = map.get(a) ?? [];
    listA.push(b);
    map.set(a, listA);
    const listB = map.get(b) ?? [];
    listB.push(a);
    map.set(b, listB);
  }
  return map;
}

const CURATED_RIVAL_MAP = buildCuratedRivalMap();

/**
 * Diversified, deterministic rival selector so phones in the same price band do not
 * all link to the exact same top-ranked device.
 */
export function selectRivalPhone(
  phone: Smartphone,
  allPhones: Smartphone[]
): Smartphone | undefined {
  if (allPhones.length <= 1) return undefined;
  const targetPrice = getEffectivePrice(phone);
  const priceBand = Math.max(35000, targetPrice * 0.3);

  // 1. Prefer a curated comparison partner when this phone is part of popularComparisons.ts
  const curatedPartners = CURATED_RIVAL_MAP.get(phone.slug);
  if (curatedPartners && curatedPartners.length > 0) {
    const matchedCurated = curatedPartners
      .map((slug) => allPhones.find((p) => p.slug === slug && p.id !== phone.id))
      .filter((p): p is Smartphone => Boolean(p));
    if (matchedCurated.length > 0) {
      return matchedCurated[hashSlug(phone.slug) % matchedCurated.length];
    }
  }

  // 2. Otherwise pick deterministically from up to the 8 closest cross-brand rivals in price
  const others = allPhones.filter((p) => p.id !== phone.id);
  const crossBrandInBand = others
    .filter(
      (p) =>
        p.brandSlug !== phone.brandSlug &&
        Math.abs(getEffectivePrice(p) - targetPrice) <= priceBand
    )
    .sort(
      (a, b) =>
        Math.abs(getEffectivePrice(a) - targetPrice) -
          Math.abs(getEffectivePrice(b) - targetPrice) || a.slug.localeCompare(b.slug)
    )
    .slice(0, 8);

  if (crossBrandInBand.length > 0) {
    return crossBrandInBand[hashSlug(phone.slug) % crossBrandInBand.length];
  }

  // 3. Fallback: closest same-brand phone in the price band
  const sameBrandInBand = others
    .filter((p) => Math.abs(getEffectivePrice(p) - targetPrice) <= priceBand)
    .sort(
      (a, b) =>
        Math.abs(getEffectivePrice(a) - targetPrice) -
          Math.abs(getEffectivePrice(b) - targetPrice) || a.slug.localeCompare(b.slug)
    )
    .slice(0, 6);

  if (sameBrandInBand.length > 0) {
    return sameBrandInBand[hashSlug(phone.slug) % sameBrandInBand.length];
  }

  // 4. Final fallback: closest phone overall by price
  const byPrice = [...others].sort(
    (a, b) =>
      Math.abs(getEffectivePrice(a) - targetPrice) -
        Math.abs(getEffectivePrice(b) - targetPrice) || a.slug.localeCompare(b.slug)
  );
  return byPrice[0];
}

/**
 * Generates a factual, deterministic verdict plus pros/cons strictly grounded in a phone's specs.
 */
export function buildPhoneInsights(phone: Smartphone): PhoneEditorialInsights {
  const displayName = getPhoneDisplayName(phone);
  const pricePkr = getEffectivePrice(phone);
  const tier = getPriceTierLabel(pricePkr);
  const ptaEligible = isPtaEligibleBrand(phone.brandSlug);
  const { display, performance, memory, camera, battery, connectivity, build } = phone.specs;
  const chip = shortChipset(performance.chipset);
  const ramGb = getEffectiveRamGb(phone);
  const storageGb = getEffectiveStorageGb(phone);
  const nonPtaPrice = ptaEligible ? getPositivePrice(phone.nonPtaPricePkr) : undefined;
  const numberFmt = new Intl.NumberFormat('en-PK');

  const pros: string[] = [];
  if (display.refreshRateHz >= 120 && isAmoledLike(display.type)) {
    pros.push(`${display.sizeInches}" ${display.refreshRateHz}Hz ${display.type} display with smooth scrolling and deep contrast`);
  } else if (isAmoledLike(display.type)) {
    pros.push(`${display.sizeInches}" ${display.type} screen suited for media and outdoor visibility`);
  } else if (display.refreshRateHz >= 120) {
    pros.push(`Fluid ${display.refreshRateHz}Hz refresh rate for responsive everyday navigation`);
  }

  if (camera.mainMp >= 108) {
    pros.push(`High-resolution ${camera.mainMp} MP main rear camera sensor`);
  } else if (camera.mainMp >= 50) {
    pros.push(`Capable ${camera.mainMp} MP primary rear camera with ${camera.video} video`);
  }

  if (battery.capacityMah >= 5500) {
    pros.push(`Large ${numberFmt.format(battery.capacityMah)} mAh battery built for extended multi-day use`);
  } else if (battery.capacityMah >= 5000) {
    pros.push(`Reliable ${numberFmt.format(battery.capacityMah)} mAh battery capacity`);
  }

  if (battery.wiredChargingW >= 67) {
    pros.push(`Very fast ${battery.wiredChargingW}W wired charging support`);
  } else if (battery.wiredChargingW >= 45) {
    pros.push(`Fast ${battery.wiredChargingW}W wired charging`);
  }

  if (battery.wirelessChargingW && battery.wirelessChargingW > 0) {
    pros.push(`Supports ${battery.wirelessChargingW}W wireless charging`);
  }

  if (connectivity.network === '5G') {
    pros.push('5G connectivity ready for high-speed mobile networks');
  }

  if (hasStrongIpRating(build.ipRating)) {
    pros.push(`Strong ${build.ipRating} dust and water resistance`);
  }

  if (performance.antutuScore && performance.antutuScore >= 1000000) {
    pros.push(`Flagship-class performance from ${chip} (${numberFmt.format(performance.antutuScore)} AnTuTu)`);
  } else if (ramGb >= 12 || storageGb >= 512) {
    pros.push(`Generous memory configuration up to ${ramGb}GB RAM / ${storageGb}GB storage`);
  }

  if (pros.length < 3 && memory.cardSlot && !/^(no|none|n\/a)/i.test(memory.cardSlot.trim())) {
    pros.push(`Expandable storage slot (${memory.cardSlot})`);
  }
  if (pros.length < 3 && connectivity.nfc) {
    pros.push('Includes NFC for tap-to-pay and quick pairing');
  }
  if (pros.length < 3) {
    pros.push(`Powered by ${chip} with ${ramGb}GB RAM and ${storageGb}GB storage`);
  }

  const cons: string[] = [];
  if (connectivity.network === '4G LTE') {
    cons.push('Limited to 4G LTE with no 5G support');
  }
  if (isLcdLike(display.type)) {
    cons.push(`Uses an ${display.type} panel instead of AMOLED`);
  } else if (display.refreshRateHz < 120) {
    cons.push(`${display.refreshRateHz}Hz refresh rate trails 120Hz rivals`);
  }
  if (battery.wiredChargingW > 0 && battery.wiredChargingW <= 25 && pricePkr >= 50000) {
    cons.push(`Modest ${battery.wiredChargingW}W wired charging compared with faster-charging alternatives`);
  } else if (!battery.wirelessChargingW && pricePkr >= 150000) {
    cons.push('No wireless charging support at this price point');
  }
  if (battery.capacityMah < 4800) {
    cons.push(`Smaller ${numberFmt.format(battery.capacityMah)} mAh battery than typical 5,000+ mAh competitors`);
  }
  if (build.weightG >= 210) {
    cons.push(`Relatively heavy build at ${build.weightG} g for one-handed use`);
  }
  if (hasBasicOrNoIpRating(build.ipRating) && pricePkr >= 70000) {
    cons.push(`Basic durability rating (${build.ipRating || 'unrated'}) versus IP67/IP68 rivals`);
  }
  if (!connectivity.nfc && pricePkr >= 45000) {
    cons.push('No NFC support listed');
  }
  if (/^(no|none|n\/a)/i.test(memory.cardSlot.trim()) && storageGb <= 256 && cons.length < 3) {
    cons.push('No microSD card slot for storage expansion');
  }
  if (ptaEligible && nonPtaPrice !== undefined && pricePkr > nonPtaPrice && cons.length < 3) {
    cons.push(`Significant ${formatPkr(pricePkr - nonPtaPrice)} PTA tax gap over Non-PTA units`);
  }
  if (cons.length < 2) {
    cons.push(
      ptaEligible
        ? 'Market prices fluctuate across variants and approval status — verify IMEI via DIRBS before buying'
        : 'Actual retail price and stock can vary by city and retailer in Pakistan'
    );
  }

  const standoutStrength =
    performance.antutuScore && performance.antutuScore >= 1000000
      ? `strong ${chip} performance`
      : battery.capacityMah >= 5500
      ? `long-lasting ${numberFmt.format(battery.capacityMah)} mAh battery`
      : isAmoledLike(display.type) && display.refreshRateHz >= 120
      ? `smooth ${display.refreshRateHz}Hz ${display.type} screen`
      : `${camera.mainMp} MP camera and ${chip} platform`;

  const caveatPhrase =
    connectivity.network === '4G LTE'
      ? 'though buyers wanting 5G should consider alternatives'
      : battery.wiredChargingW > 0 && battery.wiredChargingW <= 25
      ? 'though faster-charging rivals exist'
      : ptaEligible && nonPtaPrice !== undefined && pricePkr > nonPtaPrice
      ? 'with buyers able to weigh PTA Approved against lower-cost Non-PTA units'
      : 'making variant and local warranty comparison worthwhile before purchasing';

  const verdict = `At ${formatPkr(pricePkr)}, the ${displayName} competes in Pakistan's ${tier} segment with ${standoutStrength} and a ${numberFmt.format(battery.capacityMah)} mAh battery. It suits buyers prioritizing ${display.type} visuals and ${ramGb}GB/${storageGb}GB storage, ${caveatPhrase}.`;

  return {
    verdict,
    pros: pros.slice(0, 4),
    cons: cons.slice(0, 3),
  };
}

/**
 * Generates a concise verdict, per-phone relative pros/cons, and 3 short FAQs
 * for 2–3 smartphone comparisons.
 */
export function buildComparisonInsights(phones: Smartphone[]): ComparisonEditorialInsights {
  if (phones.length < 2) {
    return { verdict: '', perPhone: [], faqs: [] };
  }

  const numberFmt = new Intl.NumberFormat('en-PK');
  const names = phones.map((p) => getPhoneDisplayName(p));
  const prices = phones.map((p) => getEffectivePrice(p));
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceDiff = maxPrice - minPrice;

  const cheapestIdx = prices.indexOf(minPrice);
  const batteryLeaderIdx = phones.reduce(
    (best, p, idx) =>
      p.specs.battery.capacityMah > phones[best].specs.battery.capacityMah ? idx : best,
    0
  );
  const chargeLeaderIdx = phones.reduce(
    (best, p, idx) =>
      p.specs.battery.wiredChargingW > phones[best].specs.battery.wiredChargingW ? idx : best,
    0
  );
  const cameraLeaderIdx = phones.reduce(
    (best, p, idx) => (p.specs.camera.mainMp > phones[best].specs.camera.mainMp ? idx : best),
    0
  );
  const refreshLeaderIdx = phones.reduce(
    (best, p, idx) =>
      p.specs.display.refreshRateHz > phones[best].specs.display.refreshRateHz ? idx : best,
    0
  );
  const brightnessLeaderIdx = phones.reduce(
    (best, p, idx) =>
      p.specs.display.peakBrightnessNits > phones[best].specs.display.peakBrightnessNits
        ? idx
        : best,
    0
  );
  const lightestIdx = phones.reduce(
    (best, p, idx) => (p.specs.build.weightG < phones[best].specs.build.weightG ? idx : best),
    0
  );
  const antutuCandidates = phones
    .map((p, idx) => ({ idx, score: p.specs.performance.antutuScore ?? 0 }))
    .filter((entry) => entry.score > 0);
  const antutuLeaderIdx =
    antutuCandidates.length >= 2 &&
    new Set(antutuCandidates.map((e) => e.score)).size > 1
      ? antutuCandidates.reduce((best, curr) => (curr.score > best.score ? curr : best)).idx
      : -1;

  const perPhone: ComparisonPhoneProsCons[] = phones.map((phone, idx) => {
    const pros: string[] = [];
    const cons: string[] = [];

    if (priceDiff > 0 && idx === cheapestIdx) {
      pros.push(`Lower price by ${formatPkr(priceDiff)} (${formatPkr(prices[idx])})`);
    } else if (priceDiff > 0 && prices[idx] === maxPrice) {
      cons.push(`Costs ${formatPkr(priceDiff)} more than ${names[cheapestIdx]}`);
    }

    if (
      phone.specs.battery.capacityMah === phones[batteryLeaderIdx].specs.battery.capacityMah &&
      new Set(phones.map((p) => p.specs.battery.capacityMah)).size > 1
    ) {
      pros.push(`Larger ${numberFmt.format(phone.specs.battery.capacityMah)} mAh battery`);
    } else if (new Set(phones.map((p) => p.specs.battery.capacityMah)).size > 1) {
      cons.push(`Smaller ${numberFmt.format(phone.specs.battery.capacityMah)} mAh battery`);
    }

    if (
      phone.specs.battery.wiredChargingW === phones[chargeLeaderIdx].specs.battery.wiredChargingW &&
      new Set(phones.map((p) => p.specs.battery.wiredChargingW)).size > 1
    ) {
      pros.push(`Faster ${phone.specs.battery.wiredChargingW}W wired charging`);
    } else if (new Set(phones.map((p) => p.specs.battery.wiredChargingW)).size > 1) {
      cons.push(`Slower ${phone.specs.battery.wiredChargingW}W wired charging`);
    }

    if (
      phone.specs.camera.mainMp === phones[cameraLeaderIdx].specs.camera.mainMp &&
      new Set(phones.map((p) => p.specs.camera.mainMp)).size > 1
    ) {
      pros.push(`Higher-resolution ${phone.specs.camera.mainMp} MP main camera`);
    }

    if (idx === antutuLeaderIdx) {
      pros.push(
        `Higher AnTuTu score (${numberFmt.format(phone.specs.performance.antutuScore ?? 0)}) with ${shortChipset(phone.specs.performance.chipset)}`
      );
    }

    if (
      phone.specs.display.peakBrightnessNits ===
        phones[brightnessLeaderIdx].specs.display.peakBrightnessNits &&
      new Set(phones.map((p) => p.specs.display.peakBrightnessNits)).size > 1 &&
      pros.length < 3
    ) {
      pros.push(
        `Brighter panel (${numberFmt.format(phone.specs.display.peakBrightnessNits)} nits)`
      );
    }

    if (
      phone.specs.build.weightG === phones[lightestIdx].specs.build.weightG &&
      new Set(phones.map((p) => p.specs.build.weightG)).size > 1 &&
      pros.length < 3
    ) {
      pros.push(`Lighter build (${phone.specs.build.weightG} g)`);
    } else if (
      new Set(phones.map((p) => p.specs.build.weightG)).size > 1 &&
      phone.specs.build.weightG - phones[lightestIdx].specs.build.weightG >= 15 &&
      cons.length < 2
    ) {
      cons.push(`Heavier design at ${phone.specs.build.weightG} g`);
    }

    if (pros.length === 0) {
      pros.push(`${shortChipset(phone.specs.performance.chipset)} with ${phone.specs.display.refreshRateHz}Hz ${phone.specs.display.type}`);
    }
    if (cons.length === 0) {
      cons.push(
        phone.specs.connectivity.network === '4G LTE'
          ? 'Limited to 4G LTE connectivity'
          : `Priced at ${formatPkr(prices[idx])} with fewer clear hardware gaps`
      );
    }

    return {
      phoneId: phone.id,
      displayName: names[idx],
      pros: pros.slice(0, 3),
      cons: cons.slice(0, 2),
    };
  });

  const joinedNames = names.join(' vs ');
  const priceVerdict =
    priceDiff > 0
      ? `The ${names[cheapestIdx]} undercuts ${names[prices.indexOf(maxPrice)]} by ${formatPkr(priceDiff)}`
      : `Both models sit at the same ${formatPkr(minPrice)} price point`;

  const hwHighlights: string[] = [];
  if (new Set(phones.map((p) => p.specs.battery.capacityMah)).size > 1) {
    hwHighlights.push(
      `${names[batteryLeaderIdx]} leads on battery (${numberFmt.format(phones[batteryLeaderIdx].specs.battery.capacityMah)} mAh)`
    );
  }
  if (new Set(phones.map((p) => p.specs.battery.wiredChargingW)).size > 1) {
    hwHighlights.push(
      `${names[chargeLeaderIdx]} charges faster (${phones[chargeLeaderIdx].specs.battery.wiredChargingW}W)`
    );
  }
  if (antutuLeaderIdx >= 0) {
    hwHighlights.push(
      `${names[antutuLeaderIdx]} holds the benchmark edge with ${shortChipset(phones[antutuLeaderIdx].specs.performance.chipset)}`
    );
  } else if (new Set(phones.map((p) => p.specs.camera.mainMp)).size > 1) {
    hwHighlights.push(
      `${names[cameraLeaderIdx]} offers the higher-MP main camera (${phones[cameraLeaderIdx].specs.camera.mainMp} MP)`
    );
  }

  const verdict = `${priceVerdict} in Pakistan. ${
    hwHighlights.length > 0 ? `${hwHighlights.join(', ')}. ` : ''
  }Choose based on whether lower cost, battery endurance, or camera and chipset priorities matter most for your daily use.`;

  const anyPtaEligible = phones.some((p) => isPtaEligibleBrand(p.brandSlug));
  const faqs: ComparisonFaqItem[] = [
    {
      question: `Which is better value: ${joinedNames} in Pakistan?`,
      answer: `${priceVerdict}. ${phones
        .map((p, i) => `${names[i]} is listed at ${formatPkr(prices[i])}`)
        .join(' while ')}, with ${names[cheapestIdx]} offering the lower upfront entry price.`,
    },
    {
      question: `Which has the better display and camera between ${joinedNames}?`,
      answer: `${phones
        .map(
          (p, i) =>
            `${names[i]} packs a ${p.specs.display.sizeInches}" ${p.specs.display.refreshRateHz}Hz ${p.specs.display.type} screen and ${p.specs.camera.mainMp} MP main / ${p.specs.camera.frontMp} MP selfie cameras`
        )
        .join('; ')}.${
        new Set(phones.map((p) => p.specs.display.refreshRateHz)).size > 1
          ? ` ${names[refreshLeaderIdx]} has the faster refresh rate.`
          : ''
      }`,
    },
    {
      question: `How do battery life and charging compare for ${joinedNames}?`,
      answer: `${phones
        .map(
          (p, i) =>
            `${names[i]} offers ${numberFmt.format(p.specs.battery.capacityMah)} mAh with ${p.specs.battery.wiredChargingW}W wired charging${
              p.specs.battery.wirelessChargingW ? ` and ${p.specs.battery.wirelessChargingW}W wireless` : ''
            }`
        )
        .join('; ')}.${
        anyPtaEligible
          ? ' Verify PTA approval status and local warranty terms before purchasing in Pakistan.'
          : ' Retail prices can vary across variants and Pakistani cities.'
      }`,
    },
  ];

  return { verdict, perPhone, faqs };
}
