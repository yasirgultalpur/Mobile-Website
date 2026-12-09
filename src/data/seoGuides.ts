import { MarketApprovalCategory, MarketPriceRangeEntry } from '../types/marketPrice';
import { BrandSlug, Smartphone } from '../types/smartphone';
import { formatPkr, formatPriceRangePkr, getPositivePrice, getPrimaryVariant } from '../utils/formatters';
import { computeCameraGamingScore, getReleaseSortKey } from '../utils/curatedHome';
import { PhoneFaqItem, getPhoneDisplayName, isPtaEligibleBrand } from '../utils/ptaPolicy';

export type SeoGuideSlug =
  | 'best-battery-phones'
  | 'best-camera-phones'
  | 'best-gaming-phones'
  | 'best-amoled-phones'
  | 'best-budget-phones'
  | 'best-5g-phones'
  | 'best-12gb-ram-phones'
  | 'best-256gb-phones'
  | 'phones-under-20000'
  | 'phones-under-30000'
  | 'phones-under-50000'
  | 'phones-under-70000'
  | 'phones-under-100000'
  | 'phones-under-150000'
  | 'phones-under-200000'
  | 'best-pta-approved-phones'
  | 'best-non-pta-phones'
  | 'best-non-pta-phones-under-50000'
  | 'pta-vs-non-pta'
  | 'best-used-flagship-phones';

export type SeoGuideCategory =
  | 'Best Smartphone Guides'
  | 'Budget-Based Guides'
  | 'PTA & Imported Guides';

export interface GuidePhoneMatch {
  phone: Smartphone;
  eligibilityLabel: string;
  priceHeadline: string;
  secondaryPriceNote?: string;
  conditionLabel?: string;
  highlightSpecs: string[];
}

export interface SeoGuideConfig {
  slug: SeoGuideSlug;
  category: SeoGuideCategory;
  shortTitle: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  intro: string;
  eligibilityNote: string;
  isPtaGuide: boolean;
  isComparisonGuide?: boolean;
  buyingAdvice: string[];
  pros: string[];
  considerations: string[];
  faqs: PhoneFaqItem[];
  relatedSlugs: SeoGuideSlug[];
  selectPhones: (
    phones: Smartphone[],
    rangesByPhoneId: Map<string, MarketPriceRangeEntry[]>
  ) => GuidePhoneMatch[];
}

const PTA_CATEGORIES = new Set<MarketApprovalCategory>([
  'Official PTA / Tax Paid',
  'PTA Approved',
  'Server Approved / CPID',
]);

const NON_PTA_CATEGORIES = new Set<MarketApprovalCategory>([
  'Non-PTA',
  'Factory Unlocked Non-PTA',
  'JV / Factory Locked / SIM Locked',
]);

function getPrimaryPrice(phone: Smartphone): number {
  return getPositivePrice(getPrimaryVariant(phone)?.pricePkr ?? phone.pricePkr) ?? phone.pricePkr;
}

function getMaxRam(phone: Smartphone): number {
  return Math.max(
    ...phone.specs.memory.ramOptionsGb,
    ...phone.variants.map((v) => v.ramGb),
    0
  );
}

function getMaxStorage(phone: Smartphone): number {
  return Math.max(
    ...phone.specs.memory.storageOptionsGb,
    ...phone.variants.map((v) => v.storageGb),
    0
  );
}

function buildStandardPriceView(
  phone: Smartphone,
  ranges: MarketPriceRangeEntry[]
): Pick<GuidePhoneMatch, 'eligibilityLabel' | 'priceHeadline' | 'secondaryPriceNote'> {
  const ptaEligible = isPtaEligibleBrand(phone.brandSlug);
  const primaryPrice = getPrimaryPrice(phone);
  const primaryVariant = getPrimaryVariant(phone);

  if (!ptaEligible) {
    return {
      eligibilityLabel: primaryVariant ? primaryVariant.label : 'Official Retail',
      priceHeadline: formatPkr(primaryPrice),
    };
  }

  const ptaRanges = ranges.filter((r) => PTA_CATEGORIES.has(r.approvalCategory));
  const nonPtaRanges = ranges.filter((r) => NON_PTA_CATEGORIES.has(r.approvalCategory));

  if (ptaRanges.length > 0) {
    const minPta = Math.min(...ptaRanges.map((r) => r.minPricePkr));
    const maxPta = Math.max(...ptaRanges.map((r) => r.maxPricePkr));
    const topCategory = ptaRanges[0].approvalCategory;
    let secondary: string | undefined;
    if (nonPtaRanges.length > 0) {
      const minNon = Math.min(...nonPtaRanges.map((r) => r.minPricePkr));
      const maxNon = Math.max(...nonPtaRanges.map((r) => r.maxPricePkr));
      secondary = `${nonPtaRanges[0].approvalCategory}: ${formatPriceRangePkr(minNon, maxNon)}`;
    }
    return {
      eligibilityLabel: topCategory,
      priceHeadline: formatPriceRangePkr(minPta, maxPta),
      secondaryPriceNote: secondary,
    };
  }

  if (nonPtaRanges.length > 0) {
    const minNon = Math.min(...nonPtaRanges.map((r) => r.minPricePkr));
    const maxNon = Math.max(...nonPtaRanges.map((r) => r.maxPricePkr));
    return {
      eligibilityLabel: nonPtaRanges[0].approvalCategory,
      priceHeadline: formatPriceRangePkr(minNon, maxNon),
    };
  }

  const nonPtaProp = getPositivePrice(primaryVariant?.nonPtaPricePkr ?? phone.nonPtaPricePkr);
  return {
    eligibilityLabel: phone.ptaStatus,
    priceHeadline: formatPkr(primaryPrice),
    secondaryPriceNote: nonPtaProp !== undefined ? `Non-PTA: ${formatPkr(nonPtaProp)}` : undefined,
  };
}

function buildCoreHighlightSpecs(phone: Smartphone): string[] {
  const ramMax = getMaxRam(phone);
  const storageMax = getMaxStorage(phone);
  return [
    `${phone.specs.display.sizeInches}" ${phone.specs.display.type.split(',')[0]} (${phone.specs.display.refreshRateHz}Hz)`,
    `${ramMax}GB RAM · Up to ${storageMax}GB`,
    `${phone.specs.camera.mainMp}MP Main · ${phone.specs.battery.capacityMah} mAh`,
    phone.specs.performance.chipset,
  ];
}

function buildBudgetGuide(params: {
  slug: SeoGuideSlug;
  maxPkr: number;
  titleLabel: string;
  shortTitle: string;
  intro: string;
  buyingAdvice: string[];
  pros: string[];
  considerations: string[];
  relatedSlugs: SeoGuideSlug[];
}): SeoGuideConfig {
  return {
    slug: params.slug,
    category: 'Budget-Based Guides',
    shortTitle: params.shortTitle,
    h1: `Best Mobile Phones Under Rs. ${params.titleLabel} in Pakistan (2026)`,
    seoTitle: `Best Mobile Phones Under ${params.titleLabel} in Pakistan 2026 – Prices & Specs | DialSpecs`,
    metaDescription: `Compare the best smartphones under Rs. ${params.titleLabel} in Pakistan in 2026 with verified PKR prices, RAM/storage variants, displays, cameras, and battery specs on DialSpecs.`,
    intro: params.intro,
    eligibilityNote: `Budget eligibility on this page uses each phone's official retail PKR price (or verified Official PTA / PTA Approved / CPID market range for Samsung, Apple, Google Pixel, Motorola, and OnePlus). Non-PTA-only devices are excluded here and covered separately in our Non-PTA guides.`,
    isPtaGuide: false,
    buyingAdvice: params.buyingAdvice,
    pros: params.pros,
    considerations: params.considerations,
    faqs: [
      {
        question: `Which price tier is used to rank phones under Rs. ${params.titleLabel} on DialSpecs?`,
        answer: `Phones qualify based on their official Pakistani retail PKR price or verified Official PTA / PTA Approved / CPID market price up to Rs. ${params.titleLabel}. Non-PTA devices under Rs. 50,000 are listed separately on our dedicated Non-PTA guide so tax-paid and Non-PTA figures are never mixed.`,
      },
      {
        question: `What RAM and storage should I expect under Rs. ${params.titleLabel} in 2026?`,
        answer:
          params.maxPkr <= 30000
            ? 'In this entry segment, expect 4GB to 6GB physical RAM and 64GB to 128GB internal storage with 5,000mAh batteries.'
            : params.maxPkr <= 70000
            ? 'Most competitive mid-budget models offer 8GB RAM, 128GB to 256GB storage, 90Hz–120Hz AMOLED panels, and 33W–67W fast charging.'
            : 'Buyers in this tier regularly get 8GB–12GB RAM, 256GB UFS storage, 120Hz AMOLED displays, OIS cameras, and 5G chipsets.',
      },
      {
        question: `Are prices in Pakistan fixed across every city?`,
        answer:
          'Retail and market asking prices can shift slightly between Lahore, Karachi, Islamabad, and online stores depending on stock availability and distributor promotions.',
      },
    ],
    relatedSlugs: params.relatedSlugs,
    selectPhones: (phones, rangesByPhoneId) => {
      const matches: { match: GuidePhoneMatch; sortScore: number }[] = [];

      for (const phone of phones) {
        const ranges = rangesByPhoneId.get(phone.id) ?? [];
        const ptaEligible = isPtaEligibleBrand(phone.brandSlug);
        const primaryPrice = getPrimaryPrice(phone);

        if (!ptaEligible) {
          if (primaryPrice <= params.maxPkr) {
            matches.push({
              sortScore: phone.popularityRank,
              match: {
                phone,
                eligibilityLabel: getPrimaryVariant(phone)?.label ?? 'Official Retail',
                priceHeadline: formatPkr(primaryPrice),
                highlightSpecs: buildCoreHighlightSpecs(phone),
              },
            });
          }
          continue;
        }

        // For the 5 imported brands, only use verified PTA-approved/Official/CPID pricing for general budget eligibility
        const ptaRanges = ranges.filter((r) => PTA_CATEGORIES.has(r.approvalCategory));
        const qualifyingRanges = ptaRanges.filter((r) => r.minPricePkr <= params.maxPkr);
        if (qualifyingRanges.length > 0) {
          const bestRange = [...qualifyingRanges].sort((a, b) => a.minPricePkr - b.minPricePkr)[0];
          matches.push({
            sortScore: phone.popularityRank,
            match: {
              phone,
              eligibilityLabel: bestRange.approvalCategory,
              priceHeadline: formatPriceRangePkr(bestRange.minPricePkr, bestRange.maxPricePkr),
              secondaryPriceNote: `${bestRange.variantLabel} · ${bestRange.condition}`,
              highlightSpecs: buildCoreHighlightSpecs(phone),
            },
          });
        } else if (
          ptaRanges.length === 0 &&
          phone.ptaStatus !== 'Non-PTA (Factory Unlocked)' &&
          primaryPrice <= params.maxPkr
        ) {
          matches.push({
            sortScore: phone.popularityRank,
            match: {
              phone,
              eligibilityLabel: phone.ptaStatus,
              priceHeadline: formatPkr(primaryPrice),
              highlightSpecs: buildCoreHighlightSpecs(phone),
            },
          });
        }
      }

      return matches
        .sort((a, b) => a.sortScore - b.sortScore)
        .slice(0, 24)
        .map((item) => item.match);
    },
  };
}

export const SEO_GUIDES: SeoGuideConfig[] = [
  // A. Best Smartphone Guides (1–8)
  {
    slug: 'best-battery-phones',
    category: 'Best Smartphone Guides',
    shortTitle: 'Best Battery Phones',
    h1: 'Best Battery Mobile Phones in Pakistan (2026) – 5,000mAh to 6,500mAh+',
    seoTitle: 'Best Battery Mobile Phones in Pakistan 2026 – Long Backup & Fast Charging | DialSpecs',
    metaDescription:
      'Discover the best long-battery smartphones in Pakistan for 2026 with 5,500mAh–6,500mAh+ cells, fast wired charging, and verified PKR prices on DialSpecs.',
    intro:
      'Power cuts, long commutes, and heavy 4G/5G usage make battery endurance a top priority in Pakistan. This guide ranks verified phones with high-capacity 5,500mAh+ and 6,000mAh+ batteries paired with efficient chipsets and rapid charging.',
    eligibilityNote:
      'Ranked by verified battery capacity (mAh) and charging wattage from the DialSpecs hardware database.',
    isPtaGuide: false,
    buyingAdvice: [
      'Prioritize silicon-carbon 5,500mAh–6,500mAh cells paired with 4nm or 6nm processors for reliable two-day endurance.',
      'Check bundled fast-charging wattage (45W to 100W+)—a large battery charges slowly on 10W–18W entry adapters.',
      'AMOLED displays with adaptive 120Hz refresh rates draw noticeably less power on dark themes than older IPS panels.',
    ],
    pros: [
      'Comfortably lasts 1.5 to 2 days on mixed 4G/5G and social media usage',
      'Higher charging wattage (45W–120W) tops up large batteries in under 45 minutes',
      'Strong options available from budget entry phones up to flagship devices',
    ],
    considerations: [
      'Phones over 6,000mAh can feel thicker and heavier (above 200g)',
      'Fast chargers are included with most Asian brands, while flagship Apple, Samsung, and Pixel boxes omit adapters',
    ],
    faqs: [
      {
        question: 'Which battery capacity is ideal for daily heavy use in Pakistan?',
        answer:
          'At least 5,000mAh is the baseline for full-day reliability, while 5,500mAh to 6,500mAh silicon-carbon phones provide extra margin for gaming, hotspots, and outdoor brightness.',
      },
      {
        question: 'Does fast charging damage smartphone battery health quickly?',
        answer:
          'Modern 45W–100W smartphones use dual-cell designs and thermal charging controllers that manage heat safely when used with original adapters and cables.',
      },
    ],
    relatedSlugs: ['best-gaming-phones', 'best-budget-phones', 'phones-under-50000', 'best-amoled-phones'],
    selectPhones: (phones, rangesByPhoneId) =>
      [...phones]
        .filter((p) => p.specs.battery.capacityMah >= 5500)
        .sort(
          (a, b) =>
            b.specs.battery.capacityMah - a.specs.battery.capacityMah ||
            b.specs.battery.wiredChargingW - a.specs.battery.wiredChargingW ||
            a.popularityRank - b.popularityRank
        )
        .slice(0, 24)
        .map((phone) => ({
          phone,
          ...buildStandardPriceView(phone, rangesByPhoneId.get(phone.id) ?? []),
          highlightSpecs: [
            `${new Intl.NumberFormat('en-PK').format(phone.specs.battery.capacityMah)} mAh Battery`,
            `${phone.specs.battery.wiredChargingW}W Wired Charging`,
            `${phone.specs.display.sizeInches}" ${phone.specs.display.refreshRateHz}Hz Display`,
            phone.specs.performance.chipset,
          ],
        })),
  },
  {
    slug: 'best-camera-phones',
    category: 'Best Smartphone Guides',
    shortTitle: 'Best Camera Phones',
    h1: 'Best Camera Phones in Pakistan (2026) – OIS, Telephoto & 4K Video',
    seoTitle: 'Best Camera Phones in Pakistan 2026 – Flagship & Mid-Range Optics | DialSpecs',
    metaDescription:
      'Compare the best camera smartphones in Pakistan in 2026 featuring OIS main sensors, periscope telephoto zoom, Leica/ZEISS tuning, and verified PKR prices.',
    intro:
      'A high megapixel count alone does not guarantee sharp night photos or stable video. This guide highlights smartphones with Optical Image Stabilization (OIS), periscope telephoto lenses, large sensors, and strong ISP processing available in Pakistan.',
    eligibilityNote:
      'Ranked using optical stabilization (OIS), periscope/telephoto hardware, flagship camera tuning, sensor size, and video recording capabilities.',
    isPtaGuide: false,
    buyingAdvice: [
      'Look for OIS on the primary sensor for clean low-light shots and shake-free 4K video.',
      'Dedicated 2x–5x telephoto or periscope lenses capture far cleaner portraits and zoom shots than 200MP digital cropping.',
      'For social video creators, check front camera 4K recording and stabilization support.',
    ],
    pros: [
      'True optical zoom and OIS deliver sharp portraits and night photography',
      'Flagship ISPs preserve natural skin tones and dynamic range in harsh sunlight',
      'Wide PKR coverage spanning mid-range portrait phones to pro camera flagships',
    ],
    considerations: [
      '200MP budget sensors without OIS often trail 50MP OIS sensors in indoor lighting',
      'Imported camera flagships (Pixel, iPhone, Samsung Ultra) carry separate Official PTA and Non-PTA pricing',
    ],
    faqs: [
      {
        question: 'Is a 50MP OIS camera better than a 108MP or 200MP camera without OIS?',
        answer:
          'Yes in most real-world conditions. Optical Image Stabilization allows longer shutter speeds in low light and stabilizes video, whereas unstabilized high-megapixel sensors blur easily indoors.',
      },
      {
        question: 'Which brands lead smartphone photography in Pakistan in 2026?',
        answer:
          'Apple iPhone Pro models, Samsung Galaxy S Ultra, Google Pixel Pro, Xiaomi Leica series, and Vivo ZEISS V/X series lead different price brackets.',
      },
    ],
    relatedSlugs: ['best-amoled-phones', 'best-used-flagship-phones', 'phones-under-100000', 'best-5g-phones'],
    selectPhones: (phones, rangesByPhoneId) =>
      [...phones]
        .filter((p) => {
          const rear = p.specs.camera.rearSetup.toLowerCase();
          const feat = p.specs.camera.rearFeatures.toLowerCase();
          return (
            p.specs.camera.mainMp >= 48 &&
            (rear.includes('ois') ||
              feat.includes('ois') ||
              rear.includes('telephoto') ||
              rear.includes('periscope') ||
              p.specs.camera.mainMp >= 108)
          );
        })
        .sort(
          (a, b) =>
            computeCameraGamingScore(b) - computeCameraGamingScore(a) ||
            b.specs.camera.mainMp - a.specs.camera.mainMp
        )
        .slice(0, 24)
        .map((phone) => ({
          phone,
          ...buildStandardPriceView(phone, rangesByPhoneId.get(phone.id) ?? []),
          highlightSpecs: [
            phone.specs.camera.rearSetup,
            `${phone.specs.camera.frontMp}MP Front · ${phone.specs.camera.video.split(',')[0]}`,
            phone.specs.performance.chipset,
            `${phone.specs.battery.capacityMah} mAh · ${phone.specs.battery.wiredChargingW}W`,
          ],
        })),
  },
  {
    slug: 'best-gaming-phones',
    category: 'Best Smartphone Guides',
    shortTitle: 'Best Gaming Phones',
    h1: 'Best Gaming Phones in Pakistan (2026) – High FPS, Snapdragon & Dimensity',
    seoTitle: 'Best Gaming Phones in Pakistan 2026 – 120Hz PUBG & Heavy Gaming Specs | DialSpecs',
    metaDescription:
      'Find the best gaming smartphones in Pakistan in 2026 with flagship Snapdragon & Dimensity processors, 120Hz–144Hz AMOLED displays, and UFS 4.0 storage.',
    intro:
      'Smooth 90fps/120fps gameplay in PUBG Mobile, COD Mobile, and Genshin Impact depends on sustained CPU/GPU performance, thermal headroom, fast UFS storage, and responsive touch sampling. Here are the strongest gaming-capable phones across Pakistani price tiers.',
    eligibilityNote:
      'Filtered for high-refresh displays (120Hz+), minimum 8GB RAM, and top-performing Snapdragon, Dimensity, Apple A-series, or gaming chipsets.',
    isPtaGuide: false,
    buyingAdvice: [
      'Choose Snapdragon 7/8 series, MediaTek Dimensity 8300/8400/9300/9400, or Apple A17/A18/A19 Pro for consistent high frame rates.',
      'Look for UFS 3.1 or UFS 4.0 storage and 8GB–12GB LPDDR5X RAM to eliminate texture loading stutters.',
      'Phones with bypass charging and 5,500mAh+ batteries protect battery longevity during long sessions.',
    ],
    pros: [
      '120Hz to 144Hz AMOLED panels provide crisp motion clarity and fast touch response',
      'Strong AnTuTu scores and sustained GPU clocks handle heavy 3D titles smoothly',
      'Fast wired charging minimizes downtime between gaming sessions',
    ],
    considerations: [
      'Budget 120Hz phones running entry Helio G-series chips cannot sustain 90fps gaming',
      'Thin metal-glass flagships may warm up without a cooling clip in summer weather',
    ],
    faqs: [
      {
        question: 'Which chipset gives reliable 90fps or 120fps gaming in Pakistan?',
        answer:
          'Snapdragon 8 Gen 2, 8 Gen 3, 8 Elite, 8s Gen 3, Dimensity 8300/8400/9300/9400, and Apple A17 Pro/A18 Pro/A19 Pro deliver sustained high-frame-rate gaming.',
      },
      {
        question: 'Is 12GB RAM noticeably better than 8GB RAM for mobile gaming?',
        answer:
          '8GB RAM runs most titles smoothly today, while 12GB RAM keeps heavy games plus voice chat, screen recording, and background apps resident without reloads.',
      },
    ],
    relatedSlugs: ['best-12gb-ram-phones', 'best-battery-phones', 'best-amoled-phones', 'phones-under-100000'],
    selectPhones: (phones, rangesByPhoneId) =>
      [...phones]
        .filter((p) => p.specs.display.refreshRateHz >= 120 && getMaxRam(p) >= 8)
        .sort(
          (a, b) =>
            (b.specs.performance.antutuScore ?? computeCameraGamingScore(b) * 20000) -
              (a.specs.performance.antutuScore ?? computeCameraGamingScore(a) * 20000) ||
            a.popularityRank - b.popularityRank
        )
        .slice(0, 24)
        .map((phone) => ({
          phone,
          ...buildStandardPriceView(phone, rangesByPhoneId.get(phone.id) ?? []),
          highlightSpecs: [
            phone.specs.performance.chipset,
            `${phone.specs.display.refreshRateHz}Hz ${phone.specs.display.type.split(',')[0]}`,
            `${getMaxRam(phone)}GB RAM · ${phone.specs.memory.storageType}`,
            phone.specs.performance.antutuScore
              ? `AnTuTu ~${new Intl.NumberFormat('en-PK').format(phone.specs.performance.antutuScore)}`
              : `${phone.specs.battery.capacityMah} mAh · ${phone.specs.battery.wiredChargingW}W`,
          ],
        })),
  },
  {
    slug: 'best-amoled-phones',
    category: 'Best Smartphone Guides',
    shortTitle: 'Best AMOLED Phones',
    h1: 'Best AMOLED & OLED Display Phones in Pakistan (2026)',
    seoTitle: 'Best AMOLED Display Phones in Pakistan 2026 – 120Hz OLED Specs | DialSpecs',
    metaDescription:
      'Browse the best AMOLED and OLED smartphones in Pakistan in 2026 with 120Hz refresh rates, high peak brightness for outdoor sunlight, and verified PKR prices.',
    intro:
      'AMOLED and LTPO OLED displays offer deep blacks, vibrant HDR contrast, higher peak brightness under Pakistani sunlight, and thinner bezels than traditional LCD panels. Compare top AMOLED phones from budget models to flagship screens.',
    eligibilityNote:
      'Includes smartphones equipped with AMOLED, Super AMOLED, pOLED, LTPO OLED, or Super Retina XDR OLED screens, sorted by display brightness and refresh rate.',
    isPtaGuide: false,
    buyingAdvice: [
      'Check peak brightness ratings (1,200 nits or higher) if you frequently use your phone outdoors.',
      'LTPO AMOLED screens dynamically drop down to 1Hz–10Hz to save battery on static content.',
      'Gorilla Glass Victus / Ceramic Shield protection helps resist drops and pocket scratches.',
    ],
    pros: [
      'True per-pixel blacks and superior contrast for YouTube, Netflix, and HDR media',
      'Slimmer bezels and in-display fingerprint sensors',
      'High-brightness panels remain legible in bright outdoor daylight',
    ],
    considerations: [
      'Screen replacement costs for curved AMOLED/OLED panels are higher than flat LCD screens',
      'PWM dimming sensitivity varies by panel—look for high-frequency PWM dimming if sensitive to flicker',
    ],
    faqs: [
      {
        question: 'What is the cheapest price tier for a 120Hz AMOLED phone in Pakistan?',
        answer:
          'Several mid-budget models under Rs. 40,000–50,000 now feature 120Hz FHD+ AMOLED screens with in-display fingerprint readers.',
      },
      {
        question: 'Is LTPO AMOLED better than standard AMOLED?',
        answer:
          'Yes. LTPO panels vary refresh rate dynamically from 1Hz to 120Hz, lowering standby and reading battery drain compared to fixed 60Hz/120Hz screens.',
      },
    ],
    relatedSlugs: ['best-camera-phones', 'best-gaming-phones', 'phones-under-50000', 'best-5g-phones'],
    selectPhones: (phones, rangesByPhoneId) =>
      [...phones]
        .filter((p) => {
          const panel = p.specs.display.type.toLowerCase();
          return panel.includes('amoled') || panel.includes('oled');
        })
        .sort(
          (a, b) =>
            b.specs.display.peakBrightnessNits - a.specs.display.peakBrightnessNits ||
            b.specs.display.refreshRateHz - a.specs.display.refreshRateHz ||
            a.popularityRank - b.popularityRank
        )
        .slice(0, 24)
        .map((phone) => ({
          phone,
          ...buildStandardPriceView(phone, rangesByPhoneId.get(phone.id) ?? []),
          highlightSpecs: [
            `${phone.specs.display.sizeInches}" ${phone.specs.display.type}`,
            `${phone.specs.display.refreshRateHz}Hz · ${new Intl.NumberFormat('en-PK').format(phone.specs.display.peakBrightnessNits)} nits`,
            phone.specs.display.protection,
            `${phone.specs.memory.ramOptionsGb.join('/')}GB RAM · ${phone.specs.battery.capacityMah} mAh`,
          ],
        })),
  },
  {
    slug: 'best-budget-phones',
    category: 'Best Smartphone Guides',
    shortTitle: 'Best Budget Phones',
    h1: 'Best Budget Smartphones in Pakistan (2026) – Top Value Picks',
    seoTitle: 'Best Budget Phones in Pakistan 2026 – Best Value Smartphones Under 50k | DialSpecs',
    metaDescription:
      'Compare the best value budget smartphones in Pakistan for 2026 with official retail PKR prices, 90Hz–120Hz displays, 5,000mAh batteries, and reliable storage.',
    intro:
      'Finding a dependable daily smartphone under Rs. 50,000 in Pakistan requires balancing display quality, physical RAM, storage speed, and local warranty support. These verified models deliver the highest hardware value per rupee.',
    eligibilityNote:
      'Includes officially priced budget models up to Rs. 50,000 PKR (excluding Non-PTA-only imports, which are covered in our dedicated Non-PTA under 50k guide).',
    isPtaGuide: false,
    buyingAdvice: [
      'Avoid 64GB eMMC storage if you install heavy apps—aim for at least 128GB UFS storage where possible.',
      'Check physical RAM specs (6GB or 8GB physical RAM) rather than relying solely on virtual RAM expansion.',
      'Look for 18W to 45W Type-C charging and a 5,000mAh+ battery for reliable everyday use.',
    ],
    pros: [
      'Official local retail units include local brand warranty support nationwide',
      'Strong screen sizes (6.6"–6.78") and 5,000mAh–6,000mAh batteries across the bracket',
      'AMOLED and Helio G99/G100 processors available near Rs. 35,000–50,000',
    ],
    considerations: [
      'Entry phones under Rs. 25,000 mostly use HD+ LCD panels and slower eMMC storage',
      '5G support is rare in official retail phones under Rs. 50,000',
    ],
    faqs: [
      {
        question: 'Which budget phones offer the best overall value in Pakistan in 2026?',
        answer:
          'Models pairing Helio G99/G100 or Snapdragon 685, 8GB RAM, 128GB–256GB storage, and 90Hz–120Hz AMOLED displays between Rs. 35,000 and Rs. 50,000 offer the strongest everyday value.',
      },
      {
        question: 'Are local Pakistani brands good for budget smartphones?',
        answer:
          'Yes, local brands such as Sparx, VGO TEL, and Dcode compete aggressively under Rs. 45,000 with high-refresh AMOLED panels, generous storage, and local warranty support.',
      },
    ],
    relatedSlugs: ['phones-under-20000', 'phones-under-30000', 'phones-under-50000', 'best-battery-phones'],
    selectPhones: (phones, rangesByPhoneId) =>
      [...phones]
        .filter((p) => {
          const price = getPrimaryPrice(p);
          return price <= 50000 && p.ptaStatus !== 'Non-PTA (Factory Unlocked)';
        })
        .sort((a, b) => {
          const aAmoled = a.specs.display.type.toLowerCase().includes('amoled') ? 1 : 0;
          const bAmoled = b.specs.display.type.toLowerCase().includes('amoled') ? 1 : 0;
          if (aAmoled !== bAmoled) return bAmoled - aAmoled;
          return a.popularityRank - b.popularityRank;
        })
        .slice(0, 24)
        .map((phone) => ({
          phone,
          ...buildStandardPriceView(phone, rangesByPhoneId.get(phone.id) ?? []),
          highlightSpecs: buildCoreHighlightSpecs(phone),
        })),
  },
  {
    slug: 'best-5g-phones',
    category: 'Best Smartphone Guides',
    shortTitle: 'Best 5G Phones',
    h1: 'Best 5G Smartphones in Pakistan (2026) – Future-Ready Devices',
    seoTitle: 'Best 5G Mobile Phones in Pakistan 2026 – Prices & Full Specs | DialSpecs',
    metaDescription:
      'Compare the best 5G smartphones available in Pakistan in 2026 across Snapdragon, Dimensity, Tensor, and Apple A-series models with verified PKR prices.',
    intro:
      '5G smartphones bring modern 4nm/3nm processors, faster Wi-Fi 6/7 radios, longer software support windows, and future carrier readiness across Pakistani networks. Browse verified 5G-capable devices from upper mid-range models to Ultra flagships.',
    eligibilityNote:
      'Includes verified 5G-capable models across all supported brands, sorted by popularity and hardware tier.',
    isPtaGuide: false,
    buyingAdvice: [
      'Even before full nationwide 5G rollout, 5G chipsets deliver noticeably stronger LTE carrier aggregation and better battery efficiency.',
      'Check whether the device supports Wi-Fi 6 / 6E and eSIM if you travel internationally.',
      'For imported 5G phones (Samsung, Apple, Pixel, Motorola, OnePlus), review separate Official PTA and Non-PTA pricing before deciding.',
    ],
    pros: [
      'Modern 5G SoCs offer superior ISP image processing and faster UFS 3.1/4.0 storage',
      'Longer Android and iOS security update lifecycles (4 to 7 years on flagships)',
      'Better 4G+ carrier aggregation speeds on Pakistani networks today',
    ],
    considerations: [
      'Official 5G phones generally start higher in PKR than 4G LTE budget alternatives',
      '5G bands vary by regional variant on imported kit/used models',
    ],
    faqs: [
      {
        question: 'Is it worth buying a 5G phone in Pakistan in 2026?',
        answer:
          'Yes. Aside from future 5G network readiness, 5G phones use newer chipsets that provide better camera processing, faster 4G+ LTE speeds, and longer OS updates.',
      },
      {
        question: 'Do 5G phones work normally on 4G SIMs in Pakistan?',
        answer:
          'Yes, all 5G smartphones are backward compatible with Pakistani 4G LTE, 3G, and 2G networks.',
      },
    ],
    relatedSlugs: ['best-gaming-phones', 'best-12gb-ram-phones', 'phones-under-100000', 'phones-under-150000'],
    selectPhones: (phones, rangesByPhoneId) =>
      [...phones]
        .filter((p) => p.specs.connectivity.network === '5G')
        .sort(
          (a, b) =>
            a.popularityRank - b.popularityRank ||
            getReleaseSortKey(b).localeCompare(getReleaseSortKey(a))
        )
        .slice(0, 24)
        .map((phone) => ({
          phone,
          ...buildStandardPriceView(phone, rangesByPhoneId.get(phone.id) ?? []),
          highlightSpecs: buildCoreHighlightSpecs(phone),
        })),
  },
  {
    slug: 'best-12gb-ram-phones',
    category: 'Best Smartphone Guides',
    shortTitle: 'Best 12GB RAM Phones',
    h1: 'Best 12GB RAM Mobile Phones in Pakistan (2026) – Heavy Multitasking',
    seoTitle: 'Best 12GB RAM Phones in Pakistan 2026 – Prices & Specifications | DialSpecs',
    metaDescription:
      'Compare smartphones with 12GB and 16GB physical RAM in Pakistan in 2026 for smooth multitasking, heavy gaming, and AI features with verified PKR prices.',
    intro:
      'Physical 12GB and 16GB RAM keep demanding games, 4K video editors, dozens of browser tabs, and on-device AI models loaded in memory without aggressive background app kills. Explore verified 12GB+ RAM smartphones in Pakistan.',
    eligibilityNote:
      'Includes only models with 12GB or 16GB verified physical RAM options—never counting virtual RAM expansion.',
    isPtaGuide: false,
    buyingAdvice: [
      'Confirm physical LPDDR5/LPDDR5X 12GB RAM rather than "6GB + 6GB extended RAM" marketing labels.',
      'Pair 12GB RAM with at least 256GB UFS 3.1/4.0 storage to avoid bottlenecks.',
      'Check variant pricing carefully, as 12GB/256GB or 12GB/512GB trims often cost more than base 8GB configurations.',
    ],
    pros: [
      'Eliminates app reloads when switching between games, WhatsApp, camera, and Chrome',
      'Supports on-device Gemini / Galaxy AI / computational photography workflows smoothly',
      'Future-proofs smartphone longevity across 4–7 years of OS updates',
    ],
    considerations: [
      'Some models reserve 12GB RAM exclusively for their higher 256GB or 512GB storage variants',
      'Battery life depends more on processor efficiency than RAM capacity alone',
    ],
    faqs: [
      {
        question: 'Does DialSpecs count virtual/extended RAM as 12GB RAM?',
        answer:
          'No. This page strictly lists smartphones with verified 12GB or 16GB physical LPDDR memory.',
      },
      {
        question: 'Who benefits most from 12GB RAM in 2026?',
        answer:
          'Mobile gamers, content creators shooting 4K video, heavy multitaskers, and buyers planning to keep their phone for 3+ years benefit noticeably from 12GB physical RAM.',
      },
    ],
    relatedSlugs: ['best-256gb-phones', 'best-gaming-phones', 'phones-under-100000', 'phones-under-150000'],
    selectPhones: (phones, rangesByPhoneId) =>
      [...phones]
        .filter((p) => getMaxRam(p) >= 12)
        .sort((a, b) => getMaxRam(b) - getMaxRam(a) || a.popularityRank - b.popularityRank)
        .slice(0, 24)
        .map((phone) => ({
          phone,
          ...buildStandardPriceView(phone, rangesByPhoneId.get(phone.id) ?? []),
          highlightSpecs: buildCoreHighlightSpecs(phone),
        })),
  },
  {
    slug: 'best-256gb-phones',
    category: 'Best Smartphone Guides',
    shortTitle: 'Best 256GB Storage Phones',
    h1: 'Best 256GB Storage Mobile Phones in Pakistan (2026)',
    seoTitle: 'Best 256GB Storage Phones in Pakistan 2026 – PKR Prices & Specs | DialSpecs',
    metaDescription:
      'Find smartphones with 256GB and 512GB internal storage in Pakistan in 2026 across budget, mid-range, and flagship tiers with verified PKR prices on DialSpecs.',
    intro:
      'With 4K videos, high-megapixel RAW photos, WhatsApp media backups, and 15GB+ games, 128GB fills up quickly—especially on phones without microSD slots. Compare verified 256GB+ storage smartphones across every PKR budget.',
    eligibilityNote:
      'Includes smartphones offered in verified 256GB or higher internal storage variants.',
    isPtaGuide: false,
    buyingAdvice: [
      'Check UFS storage standard (UFS 2.2 vs UFS 3.1 vs UFS 4.0)—faster UFS 3.1/4.0 noticeably speeds up app installs and 4K transfers.',
      'Most modern flagships omit microSD slots, making 256GB the practical minimum if you keep photos offline.',
      'Compare 128GB vs 256GB price gaps on each phone detail page before buying.',
    ],
    pros: [
      'Ample room for years of WhatsApp backups, photos, 4K clips, and large games',
      '256GB+ trims frequently run faster NAND flash speeds than 128GB base tiers',
      'Better resale value in the Pakistani used market compared to 128GB variants',
    ],
    considerations: [
      'Verify whether your chosen seller listing is specifically the 256GB variant, not 128GB',
      'Some budget phones offer 256GB storage with UFS 2.2 or eMMC—check storage type specs',
    ],
    faqs: [
      {
        question: 'Is 256GB storage worth paying extra over 128GB in 2026?',
        answer:
          'Yes, especially on phones without a microSD slot. System files, large games, and messaging media easily consume 80–100GB within the first year.',
      },
      {
        question: 'Which phones offer 256GB storage at the lowest PKR prices?',
        answer:
          'Several mid-budget models under Rs. 35,000–50,000 now ship with 256GB internal storage alongside 8GB physical RAM.',
      },
    ],
    relatedSlugs: ['best-12gb-ram-phones', 'phones-under-50000', 'best-camera-phones', 'best-5g-phones'],
    selectPhones: (phones, rangesByPhoneId) =>
      [...phones]
        .filter((p) => getMaxStorage(p) >= 256)
        .sort((a, b) => a.popularityRank - b.popularityRank)
        .slice(0, 24)
        .map((phone) => ({
          phone,
          ...buildStandardPriceView(phone, rangesByPhoneId.get(phone.id) ?? []),
          highlightSpecs: buildCoreHighlightSpecs(phone),
        })),
  },

  // B. Budget-Based Smartphone Pages (9–15)
  buildBudgetGuide({
    slug: 'phones-under-20000',
    maxPkr: 20000,
    titleLabel: '20,000',
    shortTitle: 'Under Rs. 20,000',
    intro:
      'Shopping under Rs. 20,000 in Pakistan focuses on reliable calling, WhatsApp, YouTube, 5,000mAh battery backup, and local manufacturer warranty support. Browse verified entry-level smartphones priced at Rs. 20,000 or below.',
    buyingAdvice: [
      'Aim for 4GB physical RAM and at least 64GB storage (avoid 2GB/32GB devices if possible).',
      'Check for USB Type-C charging and a fingerprint sensor for everyday convenience.',
      'Local brands like VGO TEL, Sparx, Dcode, and itel provide strong entry specs in this tier.',
    ],
    pros: [
      'Accessible entry pricing with full local warranty and official box accessories',
      '5,000mAh batteries deliver reliable day-long backup on HD+ screens',
    ],
    considerations: [
      'Entry processors (Android Go / Helio G25 / Unisoc SC9863A) are suited for light apps, not 3D gaming',
      'Charging speeds are typically 10W to 18W',
    ],
    relatedSlugs: ['phones-under-30000', 'best-budget-phones', 'best-battery-phones'],
  }),
  buildBudgetGuide({
    slug: 'phones-under-30000',
    maxPkr: 30000,
    titleLabel: '30,000',
    shortTitle: 'Under Rs. 30,000',
    intro:
      'Under Rs. 30,000 PKR, Pakistani smartphone buyers gain 90Hz displays, 128GB storage, 50MP main cameras, and stronger entry-mid chipsets like Helio G36/G85 and Unisoc T606/T616.',
    buyingAdvice: [
      'Look for 128GB storage and 4GB–6GB physical RAM as the sweet spot under Rs. 30,000.',
      'A 90Hz IPS display with 18W–33W charging offers noticeably smoother scrolling than sub-20k models.',
    ],
    pros: [
      'Smooth 90Hz screens and 128GB–256GB storage options enter this bracket',
      'Large 5,000mAh–6,000mAh batteries with USB-C fast charging',
    ],
    considerations: [
      'Most phones in this price range still feature HD+ LCD screens rather than FHD+ AMOLED',
      'Night camera performance and video stabilization remain basic',
    ],
    relatedSlugs: ['phones-under-20000', 'phones-under-50000', 'best-budget-phones', 'best-battery-phones'],
  }),
  buildBudgetGuide({
    slug: 'phones-under-50000',
    maxPkr: 50000,
    titleLabel: '50,000',
    shortTitle: 'Under Rs. 50,000',
    intro:
      'The under Rs. 50,000 bracket is Pakistan’s most competitive smartphone segment, bringing 120Hz AMOLED displays, Helio G99/G100 processors, 8GB RAM, 256GB storage, and 33W–67W fast charging.',
    buyingAdvice: [
      'Prioritize 120Hz FHD+ AMOLED displays and Helio G99 / Snapdragon 685 chipsets in this range.',
      'Check if you prefer a local official retail phone or want to compare Non-PTA imported flagships separately under Rs. 50,000.',
    ],
    pros: [
      'FHD+ 120Hz AMOLED panels and in-display fingerprint sensors become widely available',
      '8GB RAM + 128GB/256GB storage handles multitasking and casual gaming cleanly',
    ],
    considerations: [
      'Official retail phones under Rs. 50k are mostly 4G LTE rather than 5G',
      'Check our separate Non-PTA Under 50,000 guide if considering imported kit/used models',
    ],
    relatedSlugs: ['phones-under-30000', 'phones-under-70000', 'best-non-pta-phones-under-50000', 'best-amoled-phones'],
  }),
  buildBudgetGuide({
    slug: 'phones-under-70000',
    maxPkr: 70000,
    titleLabel: '70,000',
    shortTitle: 'Under Rs. 70,000',
    intro:
      'Between Rs. 50,000 and Rs. 70,000 in Pakistan, smartphones add faster 45W–80W charging, curved AMOLED screens, OIS main cameras, stronger IP54/IP64 durability, and higher-tier processors.',
    buyingAdvice: [
      'Compare OIS-equipped 50MP/108MP cameras and stereo speakers when stepping up past Rs. 55,000.',
      'For imported 5-brand models, compare Official PTA and CPID options carefully against new local mid-rangers.',
    ],
    pros: [
      'Curved 120Hz AMOLED displays, OIS stabilization, and 45W–67W turbo charging',
      'Strong mix of brand-new official mid-rangers and PTA-approved imported models',
    ],
    considerations: [
      'Verify whether a model offers 5G or 4G LTE if long-term connectivity matters',
      'Watch out for storage differences between 128GB and 256GB variants near Rs. 70k',
    ],
    relatedSlugs: ['phones-under-50000', 'phones-under-100000', 'best-camera-phones', 'best-amoled-phones'],
  }),
  buildBudgetGuide({
    slug: 'phones-under-100000',
    maxPkr: 100000,
    titleLabel: '100,000',
    shortTitle: 'Under Rs. 100,000',
    intro:
      'Under Rs. 100,000 PKR, buyers unlock official 5G chipsets, Dimensity 8300/Snapdragon 7-series performance, IP67/IP68 water resistance, 12GB RAM options, and PTA-approved former flagships.',
    buyingAdvice: [
      'Look for 5G support, OIS cameras, and IP67/IP68 ratings in this upper mid-range bracket.',
      'Compare Samsung Galaxy A-series, Xiaomi/Redmi/POCO performance models, Vivo V-series, and PTA-approved Pixel/Samsung flagships.',
    ],
    pros: [
      'Official 5G performance, 12GB RAM, and UFS 3.1/4.0 storage enter this tier',
      'IP67/IP68 water resistance and wireless charging appear on select models',
    ],
    considerations: [
      'Some older PTA-approved flagships offer stronger cameras but shorter remaining battery life than new box-pack phones',
      'Always check battery health and approval method on used/imported devices',
    ],
    relatedSlugs: ['phones-under-70000', 'phones-under-150000', 'best-5g-phones', 'best-pta-approved-phones'],
  }),
  buildBudgetGuide({
    slug: 'phones-under-150000',
    maxPkr: 150000,
    titleLabel: '150,000',
    shortTitle: 'Under Rs. 150,000',
    intro:
      'The Rs. 100,000 to Rs. 150,000 bracket brings flagship-grade Snapdragon and Dimensity SoCs, Leica/ZEISS telephoto portraits, LTPO AMOLED displays, and Official PTA-approved flagship options in Pakistan.',
    buyingAdvice: [
      'Prioritize telephoto zoom cameras, UFS 4.0 storage, and 4+ years of OS updates in this premium tier.',
      'When shopping imported brands, verify Official PTA tax-paid status versus CPID or Non-PTA alternatives.',
    ],
    pros: [
      'Sub-flagship and flagship performance suitable for 4K60 video and max-settings gaming',
      'Official PTA Samsung S-series, Google Pixel 8/9 series, and Xiaomi T-series fit here',
    ],
    considerations: [
      'Price gaps between 128GB and 256GB/512GB configurations can be Rs. 15,000–25,000',
      'Compare official box-pack warranty terms against like-new imported options',
    ],
    relatedSlugs: ['phones-under-100000', 'phones-under-200000', 'best-camera-phones', 'best-pta-approved-phones'],
  }),
  buildBudgetGuide({
    slug: 'phones-under-200000',
    maxPkr: 200000,
    titleLabel: '200,000',
    shortTitle: 'Under Rs. 200,000',
    intro:
      'Under Rs. 200,000 PKR, Pakistani buyers can choose between new flagship-killer smartphones with official warranty and Official PTA-approved Samsung Galaxy Ultra, iPhone Pro, or Google Pixel Pro models.',
    buyingAdvice: [
      'Check Official PTA vs Non-PTA price differences before choosing older PTA-approved Pro flagships vs new mid-flagships.',
      'Ensure at least 256GB storage for long-term 4K photography and video use.',
    ],
    pros: [
      'Top-tier OLED displays, telephoto zoom optics, wireless charging, and IP68 sealing',
      'Access to both official local warranty flagships and PTA-approved Pro imports',
    ],
    considerations: [
      'Used or fresh like-new flagships require physical inspection (water-seal, battery health, Face ID/biometrics)',
      'Verify DIRBS tax-paid status before paying Official PTA prices',
    ],
    relatedSlugs: ['phones-under-150000', 'best-used-flagship-phones', 'best-pta-approved-phones', 'pta-vs-non-pta'],
  }),

  // C. PTA and Imported Phone Guides (16–20) — STRICTLY 5 IMPORTED BRANDS FOR PTA GUIDES
  {
    slug: 'best-pta-approved-phones',
    category: 'PTA & Imported Guides',
    shortTitle: 'Best PTA Approved Phones',
    h1: 'Best PTA Approved Phones in Pakistan (2026) – Samsung, iPhone, Pixel, Motorola & OnePlus',
    seoTitle: 'Best PTA Approved Phones in Pakistan 2026 – Official PTA & Approved Prices | DialSpecs',
    metaDescription:
      'Compare verified PTA Approved and Official PTA phones in Pakistan across Samsung, Apple iPhone, Google Pixel, Motorola, and OnePlus with 2026 PKR ranges on DialSpecs.',
    intro:
      'For hassle-free dual/eSIM calling, banking OTPs, and Jazz/Zong/Telenor/Ufone 4G/5G connectivity in Pakistan, a PTA-approved IMEI is essential. This guide exclusively tracks Samsung, Apple, Google Pixel, Motorola, and OnePlus models with verified Official PTA, PTA Approved, or CPID market options.',
    eligibilityNote:
      'Strictly limited to the 5 imported-phone brands covered on DialSpecs (Samsung, Apple, Google Pixel, Motorola, OnePlus) with verified Official PTA / Tax Paid, PTA Approved, or Server Approved / CPID pricing. Local Pakistani brands are excluded.',
    isPtaGuide: true,
    buyingAdvice: [
      'Verify the 15-digit IMEI via the official PTA DIRBS portal (8484 SMS or dirbs.pta.gov.pk) for both Physical SIM and eSIM slots.',
      'Distinguish Official PTA / Tax Paid units (full FBR duty paid) from Server Approved / CPID listings before paying top-tier prices.',
      'Keep RAM/storage variant prices separate—256GB and 512GB PTA-approved flagships carry noticeable premiums over 128GB.',
    ],
    pros: [
      'Uninterrupted cellular calls, mobile data, and banking SMS across all Pakistani networks',
      'Stronger resale liquidity compared to Non-PTA or SIM-locked units',
      'Clear separation between Official PTA / Tax Paid, PTA Approved, and CPID pricing',
    ],
    considerations: [
      'FBR PTA taxes on flagship iPhones and Galaxy Ultra models significantly raise approved prices over Non-PTA units',
      'Always confirm whether a "PTA Approved" listing means official tax-paid or CPID before purchase',
    ],
    faqs: [
      {
        question: 'Which brands are included in DialSpecs PTA-approved guides?',
        answer:
          'DialSpecs PTA and Non-PTA market guides strictly cover the five imported-phone brands: Samsung, Apple (iPhone), Google Pixel, Motorola, and OnePlus.',
      },
      {
        question: 'What is the difference between Official PTA and PTA Approved / CPID?',
        answer:
          'Official PTA / Tax Paid means the device carries factory registration or full FBR custom duty payment against its original IMEI. Server Approved / CPID uses server-level approval methods and carries a lower market asking price.',
      },
    ],
    relatedSlugs: ['pta-vs-non-pta', 'best-non-pta-phones', 'best-used-flagship-phones', 'phones-under-150000'],
    selectPhones: (phones, rangesByPhoneId) => {
      const results: GuidePhoneMatch[] = [];
      for (const phone of phones) {
        if (!isPtaEligibleBrand(phone.brandSlug)) continue;
        const ranges = rangesByPhoneId.get(phone.id) ?? [];
        const ptaRanges = ranges.filter((r) => PTA_CATEGORIES.has(r.approvalCategory));

        if (ptaRanges.length > 0) {
          const officialFirst =
            ptaRanges.find((r) => r.approvalCategory === 'Official PTA / Tax Paid') ?? ptaRanges[0];
          const minPta = Math.min(...ptaRanges.map((r) => r.minPricePkr));
          const maxPta = Math.max(...ptaRanges.map((r) => r.maxPricePkr));
          const categoriesPresent = Array.from(new Set(ptaRanges.map((r) => r.approvalCategory)));
          results.push({
            phone,
            eligibilityLabel: officialFirst.approvalCategory,
            priceHeadline: formatPriceRangePkr(minPta, maxPta),
            secondaryPriceNote:
              categoriesPresent.length > 1
                ? `Also listed: ${categoriesPresent.slice(1).join(', ')}`
                : `${officialFirst.variantLabel} · ${officialFirst.condition}`,
            highlightSpecs: buildCoreHighlightSpecs(phone),
          });
        } else if (phone.ptaStatus === 'Official PTA' || phone.ptaStatus === 'PTA Approved') {
          results.push({
            phone,
            eligibilityLabel: phone.ptaStatus,
            priceHeadline: formatPkr(getPrimaryPrice(phone)),
            highlightSpecs: buildCoreHighlightSpecs(phone),
          });
        }
      }
      return results.sort((a, b) => a.phone.popularityRank - b.phone.popularityRank).slice(0, 24);
    },
  },
  {
    slug: 'best-non-pta-phones',
    category: 'PTA & Imported Guides',
    shortTitle: 'Best Non-PTA Phones',
    h1: 'Best Non-PTA Phones in Pakistan (2026) – Flagship Value on Wi-Fi & Dual Devices',
    seoTitle: 'Best Non-PTA Phones in Pakistan 2026 – Factory Unlocked & JV Prices | DialSpecs',
    metaDescription:
      'Compare Non-PTA, Factory Unlocked Non-PTA, and JV smartphone prices in Pakistan in 2026 across Apple iPhone, Samsung, Google Pixel, Motorola, and OnePlus.',
    intro:
      'Many Pakistani buyers pair a compact backup PTA phone with a Non-PTA flagship for photography, gaming, and social media over Wi-Fi—saving Rs. 60,000 to Rs. 170,000+ in PTA tax. This guide tracks verified Non-PTA, Factory Unlocked Non-PTA, and JV listings strictly separately.',
    eligibilityNote:
      'Strictly covers Samsung, Apple, Google Pixel, Motorola, and OnePlus models with verified Non-PTA, Factory Unlocked Non-PTA, or JV / Factory Locked market prices. Never mixes Factory Unlocked Non-PTA with Official PTA.',
    isPtaGuide: true,
    buyingAdvice: [
      'Factory Unlocked Non-PTA phones accept physical/eSIM abroad and can be PTA-tax-paid later; JV / SIM-locked phones remain carrier-locked unless officially unlocked.',
      'Check remaining 60-day temporary SIM trial status if you plan short-term cellular use.',
      'Inspect Face ID, True Tone, camera lenses, and battery health before purchasing Non-PTA iPhones or Pixels.',
    ],
    pros: [
      'Substantially lower PKR entry cost for flagship OLED screens, 4K60 video, and gaming SoCs',
      'Factory Unlocked Non-PTA units retain clean carrier freedom overseas and remain eligible for future PTA tax payment',
    ],
    considerations: [
      'Pakistani SIM signals are blocked after the 60-day grace period until PTA tax is paid',
      'JV / Factory Locked iPhones cost less than Factory Unlocked Non-PTA and cannot use carrier SIMs directly without turbo-SIM workarounds',
    ],
    faqs: [
      {
        question: 'Does Factory Unlocked mean a phone is PTA Approved?',
        answer:
          'No. Factory Unlocked only means the phone is not carrier/SIM locked (unlike JV units). A Factory Unlocked Non-PTA phone still requires PTA tax payment to use Pakistani SIMs beyond 60 days.',
      },
      {
        question: 'What is the difference between Non-PTA and JV iPhones?',
        answer:
          'Factory Unlocked Non-PTA iPhones work with any carrier SIM internationally and can be PTA-approved via FBR tax payment. JV (Factory Locked / SIM Locked) iPhones are restricted to an overseas carrier and trade lower in PKR.',
      },
    ],
    relatedSlugs: ['best-non-pta-phones-under-50000', 'pta-vs-non-pta', 'best-pta-approved-phones', 'best-used-flagship-phones'],
    selectPhones: (phones, rangesByPhoneId) => {
      const results: GuidePhoneMatch[] = [];
      for (const phone of phones) {
        if (!isPtaEligibleBrand(phone.brandSlug)) continue;
        const ranges = rangesByPhoneId.get(phone.id) ?? [];
        const nonPtaRanges = ranges.filter((r) => NON_PTA_CATEGORIES.has(r.approvalCategory));

        if (nonPtaRanges.length > 0) {
          const preferred =
            nonPtaRanges.find((r) => r.approvalCategory === 'Factory Unlocked Non-PTA') ??
            nonPtaRanges.find((r) => r.approvalCategory === 'Non-PTA') ??
            nonPtaRanges[0];
          const minNon = Math.min(...nonPtaRanges.map((r) => r.minPricePkr));
          const maxNon = Math.max(...nonPtaRanges.map((r) => r.maxPricePkr));
          const jvRange = nonPtaRanges.find(
            (r) => r.approvalCategory === 'JV / Factory Locked / SIM Locked'
          );
          results.push({
            phone,
            eligibilityLabel: preferred.approvalCategory,
            priceHeadline: formatPriceRangePkr(minNon, maxNon),
            secondaryPriceNote:
              jvRange && preferred.approvalCategory !== jvRange.approvalCategory
                ? `JV / SIM Locked: ${formatPriceRangePkr(jvRange.minPricePkr, jvRange.maxPricePkr)}`
                : `${preferred.variantLabel} · ${preferred.condition}`,
            highlightSpecs: buildCoreHighlightSpecs(phone),
          });
        } else {
          const primaryVariant = getPrimaryVariant(phone);
          const nonPtaProp = getPositivePrice(
            primaryVariant?.nonPtaPricePkr ?? phone.nonPtaPricePkr
          );
          if (phone.ptaStatus === 'Non-PTA (Factory Unlocked)' || nonPtaProp !== undefined) {
            results.push({
              phone,
              eligibilityLabel: 'Non-PTA (Factory Unlocked)',
              priceHeadline: formatPkr(nonPtaProp ?? getPrimaryPrice(phone)),
              highlightSpecs: buildCoreHighlightSpecs(phone),
            });
          }
        }
      }
      return results.sort((a, b) => a.phone.popularityRank - b.phone.popularityRank).slice(0, 24);
    },
  },
  {
    slug: 'best-non-pta-phones-under-50000',
    category: 'PTA & Imported Guides',
    shortTitle: 'Non-PTA Under Rs. 50,000',
    h1: 'Best Non-PTA Phones Under Rs. 50,000 in Pakistan (2026)',
    seoTitle: 'Best Non-PTA Phones Under 50,000 in Pakistan 2026 – Pixel, iPhone & OnePlus | DialSpecs',
    metaDescription:
      'Discover verified Non-PTA and Factory Unlocked smartphones under Rs. 50,000 in Pakistan in 2026 including Google Pixel, OnePlus, Motorola, and iPhone models.',
    intro:
      'Under Rs. 50,000, Non-PTA imported smartphones deliver flagship OLED screens, OIS cameras, Tensor/Snapdragon processors, and aluminum/glass builds that outperform brand-new entry phones for Wi-Fi photography, gaming, and media consumption.',
    eligibilityNote:
      'Includes ONLY verified Samsung, Apple, Google Pixel, Motorola, and OnePlus devices whose Non-PTA, Factory Unlocked Non-PTA, or JV market range starts at or below Rs. 50,000 PKR.',
    isPtaGuide: true,
    buyingAdvice: [
      'Google Pixel 6/6a/7/7a and OnePlus 8 Pro/9/9 Pro kits lead camera and display quality under Rs. 50,000 Non-PTA.',
      'Check if the unit is Factory Unlocked Non-PTA or Kit Only, and inspect screen burn-in or water-seal integrity carefully.',
      'Pair with a basic PTA keypad or secondary phone if you rely on mobile cellular calls.',
    ],
    pros: [
      'Access to Tensor, Snapdragon 8-series, and Apple A14/A15 performance under Rs. 50,000',
      'Far superior camera sensors, 4K60 video, and OLED panels compared to new sub-50k phones',
    ],
    considerations: [
      'Non-PTA devices will not hold Pakistani SIM signals after the 60-day grace window',
      'Kit-only units usually come without original box or charger—budget extra for a quality PD adapter',
    ],
    faqs: [
      {
        question: 'Which Non-PTA phones are best under Rs. 50,000 in Pakistan?',
        answer:
          'Verified Non-PTA / Factory Unlocked options under Rs. 50,000 include Google Pixel 6, Pixel 6a, Pixel 7, Pixel 7a, Motorola Edge 40 / Moto G 5G series, OnePlus 9 / 9 Pro / 10T, and iPhone 12/13 Non-PTA variants depending on condition and storage.',
      },
      {
        question: 'Can a Non-PTA phone under Rs. 50,000 use Jazz or Zong on Wi-Fi?',
        answer:
          'Wi-Fi and WhatsApp calling work normally indefinitely. Only cellular SIM registration is blocked once the 60-day grace window expires unless PTA duty is paid.',
      },
    ],
    relatedSlugs: ['best-non-pta-phones', 'pta-vs-non-pta', 'phones-under-50000', 'best-used-flagship-phones'],
    selectPhones: (phones, rangesByPhoneId) => {
      const matches: { match: GuidePhoneMatch; minPrice: number }[] = [];
      for (const phone of phones) {
        if (!isPtaEligibleBrand(phone.brandSlug)) continue;
        const ranges = rangesByPhoneId.get(phone.id) ?? [];
        const qualifyingRanges = ranges.filter(
          (r) => NON_PTA_CATEGORIES.has(r.approvalCategory) && r.minPricePkr <= 50000
        );
        if (qualifyingRanges.length > 0) {
          const sorted = [...qualifyingRanges].sort((a, b) => a.minPricePkr - b.minPricePkr);
          const pick = sorted[0];
          matches.push({
            minPrice: pick.minPricePkr,
            match: {
              phone,
              eligibilityLabel: pick.approvalCategory,
              priceHeadline: formatPriceRangePkr(pick.minPricePkr, pick.maxPricePkr),
              secondaryPriceNote: `${pick.variantLabel} · ${pick.condition}`,
              highlightSpecs: buildCoreHighlightSpecs(phone),
            },
          });
          continue;
        }
        const primaryVariant = getPrimaryVariant(phone);
        const nonPtaProp = getPositivePrice(primaryVariant?.nonPtaPricePkr ?? phone.nonPtaPricePkr);
        const fallbackPrice =
          nonPtaProp ?? (phone.ptaStatus === 'Non-PTA (Factory Unlocked)' ? getPrimaryPrice(phone) : undefined);
        if (fallbackPrice !== undefined && fallbackPrice <= 50000) {
          matches.push({
            minPrice: fallbackPrice,
            match: {
              phone,
              eligibilityLabel: 'Non-PTA (Factory Unlocked)',
              priceHeadline: formatPkr(fallbackPrice),
              highlightSpecs: buildCoreHighlightSpecs(phone),
            },
          });
        }
      }
      return matches
        .sort(
          (a, b) =>
            a.match.phone.popularityRank - b.match.phone.popularityRank ||
            a.minPrice - b.minPrice
        )
        .slice(0, 24)
        .map((m) => m.match);
    },
  },
  {
    slug: 'pta-vs-non-pta',
    category: 'PTA & Imported Guides',
    shortTitle: 'PTA vs Non-PTA Guide',
    h1: 'Official PTA vs CPID vs Non-PTA vs JV Phones in Pakistan (2026 Guide)',
    seoTitle: 'Official PTA vs Non-PTA vs CPID vs JV Price Guide Pakistan 2026 | DialSpecs',
    metaDescription:
      'Understand the exact difference between Official PTA, PTA Approved, CPID, Factory Unlocked Non-PTA, and JV phones in Pakistan with real PKR price comparisons.',
    intro:
      'When shopping Samsung, Apple iPhone, Google Pixel, Motorola, or OnePlus in Pakistan, understanding the 7 approval categories saves you from overpaying or buying a carrier-locked unit by mistake. Compare every category side by side with real multi-brand market examples.',
    eligibilityNote:
      'Covers the 5 imported brands (Samsung, Apple, Google Pixel, Motorola, OnePlus) and preserves all 7 approval categories separately without assuming Factory Unlocked equals PTA Approved or JV equals ordinary Non-PTA.',
    isPtaGuide: true,
    isComparisonGuide: true,
    buyingAdvice: [
      'Official PTA / Tax Paid carries full FBR tax verification or factory local registration and offers maximum resale safety.',
      'Factory Unlocked Non-PTA accepts SIMs abroad and can be officially registered later, whereas JV / SIM Locked devices are tied to an overseas carrier.',
      'Server Approved / CPID is popular on Android imports like Samsung and Pixel, but trades differently from Official Tax-Paid units—always verify what you are paying for.',
    ],
    pros: [
      'Official PTA / Tax Paid: Hassle-free all-network SIM usage, banking OTPs, and top resale value',
      'Non-PTA / Factory Unlocked: Saves substantial PTA duty for Wi-Fi-only or dual-phone users',
      'Clear category separation prevents misleading mixed price listings',
    ],
    considerations: [
      'Never assume "Factory Unlocked" means PTA Approved—they are completely separate statuses',
      'Never convert an unverified approval status into Official PTA without checking IMEI on DIRBS (8484)',
    ],
    faqs: [
      {
        question: 'Does Factory Unlocked mean the phone is PTA Approved in Pakistan?',
        answer:
          'No. Factory Unlocked means the handset is not carrier SIM-locked. Unless PTA tax has been paid on its IMEI, a Factory Unlocked imported phone is still Non-PTA in Pakistan.',
      },
      {
        question: 'Are JV phones and Non-PTA phones the same thing?',
        answer:
          'No. JV (Factory Locked / SIM Locked) phones are restricted to a specific foreign carrier and typically cost less than Factory Unlocked Non-PTA units.',
      },
      {
        question: 'Which brands have PTA vs Non-PTA price coverage on DialSpecs?',
        answer:
          'DialSpecs tracks PTA, CPID, Non-PTA, Factory Unlocked, and JV market categories strictly for Samsung, Apple, Google Pixel, Motorola, and OnePlus. Local Pakistani brands like Sparx, Dcode, and VGO TEL are excluded.',
      },
    ],
    relatedSlugs: ['best-pta-approved-phones', 'best-non-pta-phones', 'best-non-pta-phones-under-50000', 'best-used-flagship-phones'],
    selectPhones: (phones, rangesByPhoneId) => {
      const results: { match: GuidePhoneMatch; tierSpan: number }[] = [];
      for (const phone of phones) {
        if (!isPtaEligibleBrand(phone.brandSlug)) continue;
        const ranges = rangesByPhoneId.get(phone.id) ?? [];
        const distinctCats = new Set(ranges.map((r) => r.approvalCategory));
        if (distinctCats.size < 2) continue;

        const ptaRanges = ranges.filter((r) => PTA_CATEGORIES.has(r.approvalCategory));
        const nonPtaRanges = ranges.filter((r) => NON_PTA_CATEGORIES.has(r.approvalCategory));
        const officialEntry = ptaRanges[0] ?? ranges[0];
        const nonPtaEntry = nonPtaRanges[0];

        results.push({
          tierSpan: distinctCats.size,
          match: {
            phone,
            eligibilityLabel: `${distinctCats.size} Verified Approval Tiers`,
            priceHeadline: `${officialEntry.approvalCategory}: ${formatPriceRangePkr(
              officialEntry.minPricePkr,
              officialEntry.maxPricePkr
            )}`,
            secondaryPriceNote: nonPtaEntry
              ? `${nonPtaEntry.approvalCategory}: ${formatPriceRangePkr(
                  nonPtaEntry.minPricePkr,
                  nonPtaEntry.maxPricePkr
                )}`
              : undefined,
            highlightSpecs: buildCoreHighlightSpecs(phone),
          },
        });
      }
      return results
        .sort(
          (a, b) =>
            b.tierSpan - a.tierSpan ||
            a.match.phone.popularityRank - b.match.phone.popularityRank
        )
        .slice(0, 21)
        .map((r) => r.match);
    },
  },
  {
    slug: 'best-used-flagship-phones',
    category: 'PTA & Imported Guides',
    shortTitle: 'Best Used & Like-New Flagships',
    h1: 'Best Used & Like-New Flagship Phones in Pakistan (2026)',
    seoTitle: 'Best Used & Like-New Flagship Phones in Pakistan 2026 – Verified PKR Ranges | DialSpecs',
    metaDescription:
      'Compare used, fresh/like-new, and kit flagship smartphones in Pakistan in 2026 across iPhone, Samsung Galaxy S/Ultra, Google Pixel, Motorola, and OnePlus.',
    intro:
      'Buying a verified Used or Fresh / Like-New flagship often delivers far better telephoto optics, QHD+ LTPO AMOLED panels, and build quality than a brand-new mid-range phone at the same PKR price. Each listing below preserves its exact condition category without guessing.',
    eligibilityNote:
      'Includes ONLY phones with verified Used, Fresh / Like-New, Kit Only, or Imported / Like-New condition records—explicitly distinguishing sealed/new vs like-new vs used condition.',
    isPtaGuide: false,
    buyingAdvice: [
      'Always distinguish Sealed / Box-Pack from Fresh / Like-New, Used, and Kit Only units when comparing asking prices.',
      'For used iPhones, inspect battery health percentage, True Tone, Face ID, and whether parts show replacement alerts in Settings.',
      'For used Samsung S/Note/Pixel kits, verify screen uniformity (no pink lines or burn-in) and water-seal test before paying.',
    ],
    pros: [
      'Pro-grade telephoto cameras, aluminum/titanium frames, and flagship SoCs at mid-range prices',
      'Condition labels (Fresh / Like-New, Used, Kit Only) are kept distinct alongside PKR ranges',
    ],
    considerations: [
      'Used batteries typically show 82%–94% original capacity unless freshly serviced',
      'Kit-only imports lack original manufacturer box and local official warranty',
    ],
    faqs: [
      {
        question: 'How does DialSpecs separate New, Like-New, and Used flagship prices?',
        answer:
          'Where verified condition records exist, DialSpecs keeps Sealed / Box-Pack, Fresh / Like-New, Used, and Kit Only prices explicitly separated and never invents condition labels where unavailable.',
      },
      {
        question: 'Which used flagships hold the best value in Pakistan in 2026?',
        answer:
          'Samsung Galaxy S22 Ultra / S23 Ultra, iPhone 13 Pro / 14 Pro / 15 Pro Max, Google Pixel 7 Pro / 8 Pro, and OnePlus 11 / 12 consistently offer flagship cameras and OLED displays below new flagship prices.',
      },
    ],
    relatedSlugs: ['best-camera-phones', 'pta-vs-non-pta', 'best-pta-approved-phones', 'best-non-pta-phones'],
    selectPhones: (phones, rangesByPhoneId) => {
      const results: GuidePhoneMatch[] = [];
      for (const phone of phones) {
        const ranges = rangesByPhoneId.get(phone.id) ?? [];
        const usedLikeRanges = ranges.filter(
          (r) =>
            r.condition === 'Used' ||
            r.condition === 'Fresh / Like-New' ||
            r.condition === 'Kit Only'
        );
        const usedPkr = getPositivePrice(phone.usedPricePkr);
        const likeNewPkr = getPositivePrice(phone.likeNewPricePkr);

        if (usedLikeRanges.length > 0) {
          const preferred =
            usedLikeRanges.find((r) => r.condition === 'Fresh / Like-New') ??
            usedLikeRanges.find((r) => r.condition === 'Used') ??
            usedLikeRanges[0];
          const minU = Math.min(...usedLikeRanges.map((r) => r.minPricePkr));
          const maxU = Math.max(...usedLikeRanges.map((r) => r.maxPricePkr));
          const distinctConditions = Array.from(new Set(usedLikeRanges.map((r) => r.condition)));

          results.push({
            phone,
            eligibilityLabel: isPtaEligibleBrand(phone.brandSlug)
              ? preferred.approvalCategory
              : preferred.condition,
            conditionLabel: distinctConditions.join(' / '),
            priceHeadline: formatPriceRangePkr(minU, maxU),
            secondaryPriceNote: `${preferred.variantLabel} · ${preferred.condition}`,
            highlightSpecs: buildCoreHighlightSpecs(phone),
          });
        } else if (
          phone.condition === 'used' ||
          phone.condition === 'imported-like-new' ||
          usedPkr !== undefined ||
          likeNewPkr !== undefined
        ) {
          const cond =
            usedPkr !== undefined && likeNewPkr !== undefined
              ? 'Imported Like-New / Used'
              : phone.condition === 'used' || usedPkr !== undefined
              ? 'Used Market'
              : 'Imported / Like-New';
          const priceVal = likeNewPkr ?? usedPkr ?? getPrimaryPrice(phone);
          results.push({
            phone,
            eligibilityLabel: isPtaEligibleBrand(phone.brandSlug) ? phone.ptaStatus : cond,
            conditionLabel: cond,
            priceHeadline: formatPkr(priceVal),
            secondaryPriceNote:
              likeNewPkr && usedPkr ? `Used est.: ${formatPkr(usedPkr)}` : undefined,
            highlightSpecs: buildCoreHighlightSpecs(phone),
          });
        }
      }
      return results.sort((a, b) => a.phone.popularityRank - b.phone.popularityRank).slice(0, 24);
    },
  },
];

export const SEO_GUIDE_BY_SLUG = new Map<SeoGuideSlug, SeoGuideConfig>(
  SEO_GUIDES.map((g) => [g.slug, g])
);

export const SEO_GUIDE_SLUGS = new Set<string>(SEO_GUIDES.map((g) => g.slug));

export function getSeoGuideBySlug(slug: string): SeoGuideConfig | undefined {
  return SEO_GUIDE_BY_SLUG.get(slug as SeoGuideSlug);
}

export function isBudgetGuideSlug(slug: SeoGuideSlug): boolean {
  return slug.startsWith('phones-under-');
}

export function getGuideDisplaySummary(guide: SeoGuideConfig): string {
  return guide.shortTitle;
}

export function getPhoneGuideLinks(phone: Smartphone): { label: string; href: string }[] {
  const links: { label: string; href: string }[] = [];
  const price = getPrimaryPrice(phone);

  if (price <= 20000) links.push({ label: 'Under Rs. 20,000', href: '/phones-under-20000' });
  else if (price <= 30000) links.push({ label: 'Under Rs. 30,000', href: '/phones-under-30000' });
  else if (price <= 50000) links.push({ label: 'Under Rs. 50,000', href: '/phones-under-50000' });
  else if (price <= 100000) links.push({ label: 'Under Rs. 100,000', href: '/phones-under-100000' });
  else if (price <= 200000) links.push({ label: 'Under Rs. 200,000', href: '/phones-under-200000' });

  if (phone.specs.battery.capacityMah >= 5500) {
    links.push({ label: 'Best Battery Phones', href: '/best-battery-phones' });
  }
  if (phone.specs.connectivity.network === '5G') {
    links.push({ label: 'Best 5G Phones', href: '/best-5g-phones' });
  }
  if (isPtaEligibleBrand(phone.brandSlug)) {
    links.push({ label: 'PTA vs Non-PTA Guide', href: '/pta-vs-non-pta' });
  }
  return links;
}

export function getBrandDisplayName(brandSlug: BrandSlug): string {
  switch (brandSlug) {
    case 'apple':
      return 'Apple iPhone';
    case 'google-pixel':
      return 'Google Pixel';
    case 'oneplus':
      return 'OnePlus';
    case 'samsung':
      return 'Samsung';
    case 'motorola':
      return 'Motorola';
    default:
      return brandSlug;
  }
}

export { getPhoneDisplayName };
