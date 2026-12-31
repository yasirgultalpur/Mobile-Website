import { UpcomingPhone, UpcomingTrialDossier } from '../types/smartphone';

interface TrialOverride {
  dossier: UpcomingTrialDossier;
  /** Single PKR figure when formula is supported; undefined when "Not enough data yet". */
  expectedPriceRangePkr?: string;
  pakistanPriceStatus: 'Not Announced' | 'Estimated';
  expectedPriceLevel: 'Estimated' | 'Not available yet';
  /** Keep summary note strictly aligned with PKR-only and unofficial rules. */
  summaryNote?: string;
}

const TRIAL_OVERRIDES: Record<string, TrialOverride> = {
  'apple-iphone-19-pro-max': {
    expectedPriceRangePkr: 'Rs. 635,000',
    pakistanPriceStatus: 'Estimated',
    expectedPriceLevel: 'Estimated',
    summaryNote:
      'Pre-launch outlook for Apple’s expected September 2027 flagship succeeding the iPhone 18 Pro Max. Unofficial tracking based on the iPhone 16–18 Pro Max hardware cadence and official Mercantile PTA-approved 5G 256 GB Pakistan launch prices.',
    dossier: {
      statusParagraph:
        'Not officially announced. The iPhone 19 Pro Max is a distant 2027 model expected in Apple’s regular September hardware cycle, following the iPhone 18 Pro Max released in late 2026. All specifications and pricing on this page are unofficial pre-launch outlooks and may change materially before announcement.',
      expectations: [
        {
          category: 'Release Window',
          value: 'September 2027',
          label: 'Our Estimate',
          explanation:
            'Apple has launched three consecutive Pro Max generations (iPhone 16, 17, and 18 Pro Max) in September; Pakistan official stock via Mercantile typically arrives shortly after the global keynote.',
        },
        {
          category: 'Display',
          value: '6.9-inch LTPO OLED, 1–120Hz ProMotion',
          label: 'Our Estimate',
          explanation:
            'Both the iPhone 17 Pro Max and iPhone 18 Pro Max retained a 6.9-inch LTPO Super Retina XDR OLED panel at 120Hz, making size continuity the most likely baseline.',
        },
        {
          category: 'Chipset',
          value: 'Apple A21 Pro (2 nm class)',
          label: 'Our Estimate',
          explanation:
            'Apple advanced sequentially from A19 Pro (iPhone 17 Pro Max) to A20 Pro (iPhone 18 Pro Max), so a next-generation A21 Pro silicon tier follows the established annual progression.',
        },
        {
          category: 'Memory & Storage',
          value: '12 GB RAM; 256 GB base storage',
          label: 'Our Estimate',
          explanation:
            'iPhone 17 Pro Max and iPhone 18 Pro Max both shipped with 12 GB RAM and a 256 GB starting storage tier; no verified leak supports a change to the base floor yet.',
        },
        {
          category: 'Rear Cameras',
          value: 'Triple 48 MP system (Main, Ultrawide, Telephoto)',
          label: 'Our Estimate',
          explanation:
            'Both predecessors moved to triple 48 MP rear arrays. While sensor tuning or zoom optics may evolve, a triple 48 MP baseline matches the prior two generations.',
        },
        {
          category: 'Front Camera',
          value: '24 MP TrueDepth',
          label: 'Leaked',
          explanation:
            'Early supply-chain notes reference a potential bump from the 18 MP TrueDepth camera used on the iPhone 17 Pro Max and 18 Pro Max, though confirmation is unlikely until mid-2027.',
        },
        {
          category: 'Operating System',
          value: 'iOS 28',
          label: 'Our Estimate',
          explanation:
            'Following iOS 26 on the iPhone 17 Pro Max and iOS 27 on the iPhone 18 Pro Max, the 2027 Pro Max is expected to ship with the next annual iOS release.',
        },
      ],
      predecessorComparison: {
        predecessorName: 'iPhone 18 Pro Max',
        rows: [
          {
            spec: 'Display',
            predecessor: '6.9" Super Retina XDR LTPO OLED, 120Hz',
            upcoming: '6.9" Super Retina XDR LTPO OLED, 1–120Hz (Our Estimate)',
          },
          {
            spec: 'Chipset',
            predecessor: 'Apple A20 Pro (2 nm)',
            upcoming: 'Apple A21 Pro, 2 nm class (Our Estimate)',
          },
          {
            spec: 'RAM',
            predecessor: '12 GB',
            upcoming: '12 GB (Our Estimate)',
          },
          {
            spec: 'Base Storage',
            predecessor: '256 GB / 512 GB / 1 TB',
            upcoming: '256 GB base expected (Our Estimate)',
          },
          {
            spec: 'Rear Camera',
            predecessor: '48 MP Main + 48 MP Tetraprism + 48 MP Ultrawide',
            upcoming: 'Triple 48 MP array (Our Estimate)',
          },
          {
            spec: 'Front Camera',
            predecessor: '18 MP TrueDepth Center Stage',
            upcoming: '24 MP TrueDepth (Leaked)',
          },
          {
            spec: 'Battery',
            predecessor: '5,567 mAh',
            upcoming: '',
          },
          {
            spec: 'Charging',
            predecessor: '45W wired',
            upcoming: '',
          },
          {
            spec: 'OS',
            predecessor: 'iOS 27',
            upcoming: 'iOS 28 (Our Estimate)',
          },
        ],
      },
      priceOutlook: {
        amountPkr: 'Rs. 635,000',
        statusLabel: 'Expected (Not Official)',
        marketBasis:
          'Official Mercantile PTA-approved launch retail for the exact same model line (iPhone Pro Max), network (5G), and storage variant (256 GB). Under DialSpecs policy, an unannounced future phone does not require official manufacturer price confirmation when 3 comparable prior Pakistan launches support the median calculation.',
        calculation:
          'iPhone 16 Pro Max (5G, 256 GB, Oct 2024) Rs. 540,500 → iPhone 17 Pro Max (5G, 256 GB, 3 Oct 2025) Rs. 565,000 (+Rs. 24,500) → iPhone 18 Pro Max (5G, 256 GB, 25 Sep 2026) Rs. 605,000 (+Rs. 40,000). Median generation change: (24,500 + 40,000) / 2 = +Rs. 32,250. Rs. 605,000 + Rs. 32,250 = Rs. 637,250 → rounded to nearest Rs. 5,000 = Rs. 635,000.',
        confidence: 'medium',
        inputs: [
          {
            model: 'iPhone 16 Pro Max',
            variant: '5G · 256 GB (Official Mercantile PTA)',
            launchDate: 'October 2024',
            pricePkr: 'Rs. 540,500',
            sourceLabel: 'PhoneWorld — iPhone 16 official Pakistan launch prices',
            sourceUrl:
              'https://www.phoneworld.com.pk/iphone-16-series-prices-officially-announced-in-pakistan-high-tech-or-high-price/',
          },
          {
            model: 'iPhone 17 Pro Max',
            variant: '5G · 256 GB (Official Mercantile PTA)',
            launchDate: '3 October 2025',
            pricePkr: 'Rs. 565,000',
            sourceLabel: 'ProPakistani — iPhone 17 official Pakistan launch',
            sourceUrl:
              'https://propakistani.pk/2025/10/03/iphone-17-series-officially-arrives-in-pakistan-see-how-much-it-costs/',
          },
          {
            model: 'iPhone 18 Pro Max',
            variant: '5G · 256 GB (Official Mercantile PTA)',
            launchDate: '25 September 2026',
            pricePkr: 'Rs. 605,000',
            sourceLabel: 'ProPakistani — iPhone 18 Pro Max official Pakistan launch',
            sourceUrl:
              'https://propakistani.pk/2026/09/25/mercantile-launches-iphone-18-pro-and-iphone-18-pro-max-officially-in-pakistan/',
          },
        ],
        sources: [
          {
            label: 'PakObserver — iPhone 16 Pro Max (256 GB) Rs. 540,500 launch list',
            url: 'https://pakobserver.net/iphone-16-iphone-16-pro-max-official-price-in-pakistan-revealed-check-full-list-here/',
          },
          {
            label: 'Mercantile Pakistan — iPhone 17 official price list',
            url: 'https://mercantile.com.pk/price/iphone-17',
          },
          {
            label: 'Mercantile Pakistan — iPhone 18 official price list',
            url: 'https://mercantile.com.pk/price/iPhone-18',
          },
        ],
      },
      lastUpdated: '2026-12-31',
      changeLog: [
        {
          date: '2026-12-31',
          note: 'Reviewed under DialSpecs Upcoming Phone Publishing Policy and retained Rs. 635,000 (Expected (Not Official)). Independently calculated from iPhone 16–18 Pro Max official Mercantile Pakistan launch prices without requiring an official iPhone 19 Pro Max announcement.',
        },
        {
          date: '2026-12-31',
          note: 'Rechecked using official Mercantile launch prices only (replaced discounted iPhone 16 Pro Max retail price Rs. 480,999 with Oct 2024 launch price Rs. 540,500). Updated formula result from Rs. 665,000 to Rs. 635,000 with exact URLs, launch dates, and variants.',
        },
        {
          date: '2026-12-31',
          note: 'Added Stage 2 structured expectations and iPhone 18 Pro Max comparison.',
        },
      ],
    },
  },

  'samsung-galaxy-s27-pro': {
    expectedPriceRangePkr: undefined,
    pakistanPriceStatus: 'Not Announced',
    expectedPriceLevel: 'Not available yet',
    summaryNote:
      'Unofficial pre-launch outlook for the reported Samsung Galaxy S27 Pro expected in early 2027. Hardware details come from pre-release leaks and prior Galaxy S-series trends; official Pakistan pricing is listed as not enough data yet.',
    dossier: {
      statusParagraph:
        'Not officially announced. The Galaxy S27 Pro is reported in early-2027 Samsung Galaxy S lineup coverage as a potential new tier sitting above the base S model. Because Samsung has not confirmed this model name or specifications, all details below are unofficial.',
      expectations: [
        {
          category: 'Release Window',
          value: 'January–February 2027',
          label: 'Reported',
          explanation:
            'Industry coverage expects Samsung’s next Galaxy S Unpacked window in early 2027, matching the annual Q1 cycle used for the Galaxy S24, S25, and S26 series.',
        },
        {
          category: 'Display',
          value: '6.47-inch QHD+ Dynamic AMOLED 2X, 1–120Hz',
          label: 'Leaked',
          explanation:
            'Pre-launch reports describe a slightly larger panel than the 6.3-inch Galaxy S26 with higher QHD+ resolution and LTPO 120Hz refresh.',
        },
        {
          category: 'Chipset',
          value: 'Snapdragon 8 Elite Gen 6 / Exynos 2700 (by region)',
          label: 'Leaked',
          explanation:
            'Leaks continue to point to Samsung’s split-chipset strategy, advancing directly from the Snapdragon 8 Elite Gen 5 / Exynos 2600 used across the S26 family.',
        },
        {
          category: 'Main Camera',
          value: '200 MP main (OIS)',
          label: 'Reported',
          explanation:
            'Multiple previews anticipate bringing a 200 MP sensor down from the S26 Ultra into the reported Pro tier to differentiate it from the 50 MP base S26.',
        },
        {
          category: 'Battery',
          value: 'Approximately 5,200 mAh silicon-carbon',
          label: 'Leaked',
          explanation:
            'Reports cite a ~5,087 mAh rated cell (~5,200 mAh typical), which would represent a clear step above the 4,300 mAh Galaxy S26 and 4,900 mAh Galaxy S26+.',
        },
        {
          category: 'Memory & Storage',
          value: '12 GB / 16 GB RAM; 256 GB / 512 GB / 1 TB',
          label: 'Our Estimate',
          explanation:
            'The Galaxy S26 series starts at 12 GB RAM and 256 GB storage in Pakistan, so a higher-tier S27 Pro is unlikely to drop below that baseline.',
        },
        {
          category: 'Operating System',
          value: 'Android 17 with One UI 9.5',
          label: 'Our Estimate',
          explanation:
            'Following Android 16 and One UI 8.5 on the Galaxy S26 line, the next annual Galaxy S release is expected to debut on Android 17.',
        },
      ],
      predecessorComparison: {
        predecessorName: 'Samsung Galaxy S26 (nearest official base series)',
        rows: [
          {
            spec: 'Display',
            predecessor: '6.3" Dynamic LTPO AMOLED 2X, 120Hz',
            upcoming: '6.47" QHD+ Dynamic AMOLED 2X, 1–120Hz (Leaked)',
          },
          {
            spec: 'Chipset',
            predecessor: 'Exynos 2600 (2 nm)',
            upcoming: 'Snapdragon 8 Elite Gen 6 / Exynos 2700 (Leaked)',
          },
          {
            spec: 'RAM',
            predecessor: '12 GB',
            upcoming: '12 GB / 16 GB (Our Estimate)',
          },
          {
            spec: 'Storage',
            predecessor: '256 GB / 512 GB',
            upcoming: '256 GB / 512 GB / 1 TB (Our Estimate)',
          },
          {
            spec: 'Main Camera',
            predecessor: '50 MP OIS',
            upcoming: '200 MP OIS (Reported)',
          },
          {
            spec: 'Telephoto',
            predecessor: '10 MP 3x Telephoto',
            upcoming: '10 MP 3x Telephoto (Leaked)',
          },
          {
            spec: 'Battery',
            predecessor: '4,300 mAh',
            upcoming: '~5,200 mAh silicon-carbon (Leaked)',
          },
          {
            spec: 'Charging',
            predecessor: '25W wired',
            upcoming: '60W wired, 25W wireless (Leaked)',
          },
          {
            spec: 'OS',
            predecessor: 'Android 16, One UI 8.5',
            upcoming: 'Android 17, One UI 9.5 (Our Estimate)',
          },
        ],
      },
      priceOutlook: {
        statusLabel: 'Not enough data yet',
        marketBasis:
          '“Galaxy S27 Pro” is a reported new tier name with no 3 previous same-model-line, same-variant official Pakistan launch prices. Base Galaxy S24/S25/S26 launch prices are not substituted under the strict comparable-variant rule.',
        confidence: 'low',
        sources: [
          {
            label: 'Times of India — Galaxy S27 series preview',
            url: 'https://timesofindia.indiatimes.com/technology/mobiles-tabs/samsung-galaxy-s27-series-expected-features-specifications-camera-upgrades-launch-date-and-price/articleshowprint/136127444.cms',
          },
        ],
      },
      lastUpdated: '2026-12-31',
      changeLog: [
        {
          date: '2026-12-31',
          note: 'Set Pakistan price outlook to "Not enough data yet" (removed cross-tier base Galaxy S formula because Pro is a new tier name).',
        },
        {
          date: '2026-12-31',
          note: 'Added Stage 2 structured expectations and Galaxy S26 comparison.',
        },
      ],
    },
  },

  'google-pixel-11a': {
    expectedPriceRangePkr: undefined,
    pakistanPriceStatus: 'Not Announced',
    expectedPriceLevel: 'Not available yet',
    summaryNote:
      'Unofficial pre-launch outlook for the Google Pixel 11a, reported for early 2027. Google has no official Pakistan distributor, so PTA-approved official launch pricing cannot be calculated from local launch history.',
    dossier: {
      statusParagraph:
        'Not officially announced. The Google Pixel 11a is tracked for an early-2027 release based on leaked specifications and the Pixel a-series schedule. Because Google does not distribute phones officially in Pakistan, local units arrive via independent importers and final PKR costs depend heavily on PTA tax policy.',
      expectations: [
        {
          category: 'Release Window',
          value: 'February–March 2027',
          label: 'Reported',
          explanation:
            'Coverage expects an early-2027 launch, though reports conflict between January and February–March 2027.',
        },
        {
          category: 'Display',
          value: '6.3-inch p-OLED, 1080×2424, 60–120Hz',
          label: 'Leaked',
          explanation:
            'Leaked specs match the 6.3-inch 120Hz Actua P-OLED footprint established by the Pixel 9a, with higher reported peak brightness (up to 3,350 nits).',
        },
        {
          category: 'Chipset',
          value: 'Google Tensor G6 with MediaTek M90 modem',
          label: 'Leaked',
          explanation:
            'Pre-release reports indicate an upgrade from the Tensor G4/G5 lineage used in prior a-series devices to Tensor G6 with a newer modem.',
        },
        {
          category: 'Memory & Storage',
          value: '8 GB RAM; 128 GB / 256 GB storage',
          label: 'Our Estimate',
          explanation:
            'Previous Pixel a-series generations (including Pixel 9a) standardized on 8 GB RAM with 128 GB and 256 GB storage options.',
        },
        {
          category: 'Rear Cameras',
          value: '48 MP main (OIS) + 13 MP ultrawide',
          label: 'Leaked',
          explanation:
            'Leaks describe a carry-over dual rear camera layout matching the 48 MP + 13 MP setup on the Pixel 9a.',
        },
        {
          category: 'Battery & Charging',
          value: '5,100 mAh; 30W wired, 10W wireless',
          label: 'Leaked',
          explanation:
            'Capacity matches the 5,100 mAh Pixel 9a battery, while leaked charging figures suggest a modest bump from 23W wired.',
        },
        {
          category: 'Operating System',
          value: 'Android 17 (7 years of updates)',
          label: 'Our Estimate',
          explanation:
            'Google committed 7 years of OS and security updates on the Pixel 9a, and an early-2027 release would align with Android 17.',
        },
      ],
      predecessorComparison: {
        predecessorName: 'Google Pixel 9a (latest catalog reference)',
        rows: [
          {
            spec: 'Display',
            predecessor: '6.3" P-OLED Actua, 120Hz',
            upcoming: '6.3" p-OLED, 60–120Hz (Leaked)',
          },
          {
            spec: 'Chipset',
            predecessor: 'Google Tensor G4 (4 nm)',
            upcoming: 'Google Tensor G6 + M90 modem (Leaked)',
          },
          {
            spec: 'RAM',
            predecessor: '8 GB',
            upcoming: '8 GB (Our Estimate)',
          },
          {
            spec: 'Storage',
            predecessor: '128 GB / 256 GB',
            upcoming: '128 GB / 256 GB (Our Estimate)',
          },
          {
            spec: 'Rear Camera',
            predecessor: '48 MP OIS + 13 MP Ultrawide',
            upcoming: '48 MP OIS + 13 MP Ultrawide (Leaked)',
          },
          {
            spec: 'Front Camera',
            predecessor: '13 MP Ultrawide',
            upcoming: '13 MP / 10.5 MP conflicting leaks (Leaked)',
          },
          {
            spec: 'Battery',
            predecessor: '5,100 mAh',
            upcoming: '5,100 mAh (Leaked)',
          },
          {
            spec: 'Charging',
            predecessor: '23W wired',
            upcoming: '30W wired, 10W wireless (Leaked)',
          },
          {
            spec: 'OS',
            predecessor: 'Android 15 (7 yrs updates)',
            upcoming: 'Android 17 (Our Estimate)',
          },
        ],
      },
      priceOutlook: {
        statusLabel: 'Not enough data yet',
        marketBasis:
          'Google does not sell Pixel phones officially in Pakistan. Without 3 verified official Pakistan PTA-approved launch prices for the Pixel a-series, no formula-based PKR price is shown.',
        confidence: 'low',
        sources: [
          {
            label: 'Gadgets 360 — Pixel 11a Tensor G6 report',
            url: 'https://www.gadgets360.com/mobiles/news/google-pixel-11a-upgrade-tensor-g6-hardware-specifications-12427665',
          },
          {
            label: 'Android Authority — Pixel 11a spec leak',
            url: 'https://www.androidauthority.com/pixel-11a-spec-leak-3688924/',
          },
        ],
      },
      lastUpdated: '2026-12-31',
      changeLog: [
        {
          date: '2026-12-31',
          note: 'Added Stage 2 structured expectations, Pixel 9a comparison, and removed unverified grey-import estimate in favour of "Not enough data yet".',
        },
      ],
    },
  },

  'redmi-note-18-pro': {
    expectedPriceRangePkr: undefined,
    pakistanPriceStatus: 'Not Announced',
    expectedPriceLevel: 'Not available yet',
    summaryNote:
      'Launched in China on 22 December 2026 with a 6.83-inch 1.5K AMOLED display, MediaTek Dimensity 7300e-Ultra (5G), and 9,350 mAh battery. Official Pakistan launch date and pricing remain unconfirmed; strict same-variant (5G, 8 GB / 256 GB) price history is insufficient.',
    dossier: {
      statusParagraph:
        'Launched internationally in mainland China on 22 December 2026; official Pakistan launch and pricing are still awaited. Hardware listed below reflects the official Chinese launch model, and global or Pakistan variants can differ in battery size, cameras, or network bands.',
      expectations: [
        {
          category: 'China Launch Status',
          value: 'Officially launched in China on 22 December 2026',
          label: 'Official',
          explanation:
            'Xiaomi unveiled the Redmi Note 18 Pro in mainland China; Pakistan availability through official Xiaomi channels has not yet been announced.',
        },
        {
          category: 'Display & Durability',
          value: '6.83" 1.5K flat AMOLED, 120Hz, Victus 2, IP66/IP68/IP69/IP69K',
          label: 'Official',
          explanation:
            'Confirmed specifications for the Chinese launch unit retain the 6.83-inch 1.5K AMOLED canvas size introduced on the Note 17 Pro 5G.',
        },
        {
          category: 'Chipset',
          value: 'MediaTek Dimensity 7300e-Ultra',
          label: 'Official',
          explanation:
            'Confirmed for the China model, replacing the Snapdragon 6s Gen 4 inside the local Redmi Note 17 Pro 5G.',
        },
        {
          category: 'Battery & Charging',
          value: '9,350 mAh; 45W wired + 22.5W reverse wired',
          label: 'Official',
          explanation:
            'China launch specs push battery capacity past the 8,340 mAh Redmi Note 17 Pro 5G. Global units may carry different cells if adjusted for regional compliance.',
        },
        {
          category: 'Camera Hardware',
          value: '50 MP main + 2 MP secondary; 8 MP front',
          label: 'Official',
          explanation:
            'Official Chinese spec sheet confirms a 50 MP main sensor, matching the resolution class of the Note 17 Pro 5G while pairing a modest front camera.',
        },
        {
          category: 'Operating System',
          value: 'Android 17 with Xiaomi HyperOS 4',
          label: 'Official',
          explanation:
            'Steps directly up from Android 16 (HyperOS 3/4) on the Redmi Note 17 series.',
        },
      ],
      predecessorComparison: {
        predecessorName: 'Redmi Note 17 Pro 5G (official Pakistan model)',
        rows: [
          {
            spec: 'Display',
            predecessor: '6.83" 1.5K AMOLED',
            upcoming: '6.83" 1.5K flat AMOLED, 120Hz (Official, China)',
          },
          {
            spec: 'Chipset',
            predecessor: 'Snapdragon 6s Gen 4 (4 nm)',
            upcoming: 'MediaTek Dimensity 7300e-Ultra (Official, China)',
          },
          {
            spec: 'RAM',
            predecessor: '8 GB',
            upcoming: '8 GB (Official, China)',
          },
          {
            spec: 'Storage',
            predecessor: '256 GB',
            upcoming: '128 GB / 256 GB / 512 GB (Official, China)',
          },
          {
            spec: 'Main Camera',
            predecessor: '50 MP OIS',
            upcoming: '50 MP Main (Official, China)',
          },
          {
            spec: 'Front Camera',
            predecessor: '16 MP',
            upcoming: '8 MP (Official, China)',
          },
          {
            spec: 'Battery',
            predecessor: '8,340 mAh',
            upcoming: '9,350 mAh (Official, China)',
          },
          {
            spec: 'Charging',
            predecessor: '',
            upcoming: '45W wired + 22.5W reverse wired (Official, China)',
          },
          {
            spec: 'OS',
            predecessor: 'Android 16 (upgradable to Android 17)',
            upcoming: 'Android 17, HyperOS 4 (Official, China)',
          },
        ],
      },
      priceOutlook: {
        statusLabel: 'Not enough data yet',
        marketBasis:
          'Under the strict same-line, same-network (5G), and same-storage (8 GB / 256 GB) rule, Xiaomi Pakistan does not have 3 comparable official Redmi Note Pro 5G launch prices: Note 14 Pro and Note 15 Pro rolled out officially in Pakistan primarily as 4G Helio variants, Note 16 Pro skipped official Pakistan release, and only Note 17 Pro 5G (8 GB / 256 GB, launched December 2026 at Rs. 139,999) matches the 5G tier.',
        confidence: 'low',
        sources: [
          {
            label: 'PhoneWorld — Redmi Note 17 Pro 5G Pakistan launch (Rs. 139,999)',
            url: 'https://www.phoneworld.com.pk/xiaomi-launches-redmi-note-17-series-in-pakistan-with-prices-starting-at-rs-119999/',
          },
          {
            label: 'Mehfoz — Redmi Note 17 Pro 5G (8 GB / 256 GB) launch dates & price',
            url: 'https://www.mehfoz.pk/redmi-note-17-pro-price-in-pakistan',
          },
          {
            label: 'ProPakistani — Redmi Note 14 Pro 5G price tracker',
            url: 'https://propakistani.pk/price/xiaomi-redmi-note-14-pro-5g/',
          },
          {
            label: 'ProPakistani — Redmi Note 15 Pro price tracker',
            url: 'https://propakistani.pk/price/xiaomi-redmi-note-15-pro-3/',
          },
        ],
      },
      lastUpdated: '2026-12-31',
      changeLog: [
        {
          date: '2026-12-31',
          note: 'Rechecked under same 4G/5G and storage rule: removed prior Rs. 170,000 estimate because Note 14 Pro / 15 Pro official Pakistan launches were primarily 4G and Note 16 Pro skipped Pakistan. Set to "Not enough data yet".',
        },
        {
          date: '2026-12-31',
          note: 'Added Stage 2 structured expectations and Redmi Note 17 Pro 5G comparison.',
        },
      ],
    },
  },

  'vivo-x500-ultra': {
    expectedPriceRangePkr: undefined,
    pakistanPriceStatus: 'Not Announced',
    expectedPriceLevel: 'Not available yet',
    summaryNote:
      'Unofficial pre-launch outlook for the Vivo X500 Ultra, targeted for March–April 2027 in China. Pakistan does not have 3 prior official X-Ultra launch prices, so PKR pricing is listed as not enough data yet.',
    dossier: {
      statusParagraph:
        'Not officially announced. Vivo executive guidance points to a March–April 2027 launch window in China first, while official Pakistan availability remains unconfirmed. Specifications below are unofficial pre-release leaks.',
      expectations: [
        {
          category: 'Launch Window',
          value: 'March–April 2027 (China first)',
          label: 'Reported',
          explanation:
            'Industry reporting cites Vivo executive commentary pointing to a spring 2027 China launch; EEC filings suggest broader international tracking.',
        },
        {
          category: 'Display',
          value: '6.85-inch flat BOE LTPO AMOLED, 144Hz',
          label: 'Leaked',
          explanation:
            'Leaked panel dimensions step slightly above the 6.78-inch LTPO AMOLED used on the Vivo X200 Pro and X300 Pro.',
        },
        {
          category: 'Chipset',
          value: 'Snapdragon 8 Elite Extreme Gen 6',
          label: 'Leaked',
          explanation:
            'Reports describe a flagship Snapdragon platform for the Ultra tier, contrasting with the Dimensity chips used in the X200 Pro and X300 Pro sold in Pakistan.',
        },
        {
          category: 'Telephoto Camera',
          value: '200 MP periscope telephoto (3.7x, ZEISS APO)',
          label: 'Our Estimate',
          explanation:
            'Both the Vivo X200 Pro and X300 Pro featured 200 MP ZEISS APO periscope telephoto hardware, making continuity highly likely for the Ultra flagship.',
        },
        {
          category: 'Battery & Charging',
          value: '7,500 mAh silicon-carbon; 120W wired, 50W wireless',
          label: 'Leaked',
          explanation:
            'Leaks indicate a sizeable capacity jump over the 6,510 mAh cell in the X300 Pro, though final figures still conflict across reports.',
        },
        {
          category: 'Memory & Storage',
          value: '12 GB / 16 GB RAM; 256 GB / 512 GB / 1 TB',
          label: 'Our Estimate',
          explanation:
            'X300 Pro launched locally with 16 GB / 512 GB; Ultra models typically retain 12–16 GB RAM and up to 1 TB storage.',
        },
      ],
      predecessorComparison: {
        predecessorName: 'Vivo X300 Pro (nearest official Pakistan X-series flagship)',
        rows: [
          {
            spec: 'Display',
            predecessor: '6.78" LTPO AMOLED, 120Hz',
            upcoming: '6.85" flat LTPO AMOLED, 144Hz (Leaked)',
          },
          {
            spec: 'Chipset',
            predecessor: 'MediaTek Dimensity 9500 (3 nm)',
            upcoming: 'Snapdragon 8 Elite Extreme Gen 6 (Leaked)',
          },
          {
            spec: 'RAM',
            predecessor: '16 GB',
            upcoming: '12 GB / 16 GB (Our Estimate)',
          },
          {
            spec: 'Storage',
            predecessor: '512 GB',
            upcoming: '256 GB / 512 GB / 1 TB (Our Estimate)',
          },
          {
            spec: 'Main Camera',
            predecessor: '50 MP ZEISS LYT-828 OIS',
            upcoming: '50 MP Sony LYT-L910 OIS (Leaked)',
          },
          {
            spec: 'Telephoto',
            predecessor: '200 MP APO Periscope',
            upcoming: '200 MP 3.7x ZEISS APO Periscope (Our Estimate)',
          },
          {
            spec: 'Battery',
            predecessor: '6,510 mAh',
            upcoming: '7,500 mAh silicon-carbon (Leaked)',
          },
          {
            spec: 'Charging',
            predecessor: '90W wired',
            upcoming: '120W wired, 50W wireless (Leaked)',
          },
          {
            spec: 'OS',
            predecessor: 'Android 16, OriginOS 6',
            upcoming: 'Android 17, OriginOS 7 (Leaked)',
          },
        ],
      },
      priceOutlook: {
        statusLabel: 'Not enough data yet',
        marketBasis:
          'Vivo Pakistan has officially sold X-series FE and Pro models (X200 FE, X300 FE, X300 Pro), not 3 consecutive X-Ultra official Pakistan launches. Without 3 same-tier launch prices, no formula-based PKR figure is shown.',
        confidence: 'low',
        sources: [
          {
            label: 'Gizmochina — Vivo X500 Ultra roundup',
            url: 'https://www.gizmochina.com/2026/11/26/vivo-x500-ultra-everything-we-know-about-vivos-next-camera-flagship/',
          },
          {
            label: '91mobiles — Vivo X500 Ultra EEC certification',
            url: 'https://www.91mobiles.com/hub/vivo-x500-ultra-global-launch-eec-certification/',
          },
        ],
      },
      lastUpdated: '2026-12-31',
      changeLog: [
        {
          date: '2026-12-31',
          note: 'Added Stage 2 structured expectations, Vivo X300 Pro comparison, and replaced unverified PKR estimate with "Not enough data yet".',
        },
      ],
    },
  },

  'realme-17-ultra': {
    expectedPriceRangePkr: undefined,
    pakistanPriceStatus: 'Not Announced',
    expectedPriceLevel: 'Not available yet',
    summaryNote:
      'Unofficial pre-launch outlook for the Realme 17 Ultra, tracked for a January 2027 India debut. Pakistan launch date and pricing are unconfirmed; “Ultra” lacks 3 prior official Pakistan launch prices.',
    dossier: {
      statusParagraph:
        'Tracked for a reported January 2027 India launch; Pakistan availability and official pricing are unconfirmed. Most detailed hardware specs below remain pre-launch leaks with conflicting reports on battery capacity and ultrawide camera inclusion.',
      expectations: [
        {
          category: 'Launch Window',
          value: 'January 2027 (India first)',
          label: 'Reported',
          explanation:
            'Reports place the India debut in January 2027, with Pakistan rollout unconfirmed.',
        },
        {
          category: 'Display',
          value: '6.78-inch flat 1.5K OLED, 165Hz',
          label: 'Leaked',
          explanation:
            'Leaked reports describe a flat 165Hz panel, stepping above the 144Hz AMOLED screen on the Realme 16 Pro+.',
        },
        {
          category: 'Chipset',
          value: 'Snapdragon 8 Gen 5 (unconfirmed)',
          label: 'Leaked',
          explanation:
            'Geekbench-linked model numbers (RMX5341 / RMX5343) point toward a flagship Snapdragon tier, well above the Snapdragon 7 Gen 4 in the Realme 16 Pro+.',
        },
        {
          category: 'Cameras',
          value: '200 MP main (OIS) + 50 MP 3.5x periscope telephoto',
          label: 'Leaked',
          explanation:
            'Matches the 200 MP main + 50 MP 3.5x periscope formula introduced on the Realme 16 Pro+, though ultrawide inclusion is disputed in leaks.',
        },
        {
          category: 'Battery & Charging',
          value: '8,700–9,000 mAh silicon-carbon; 100W wired',
          label: 'Leaked',
          explanation:
            'Conflicting reports cite 8,700 mAh or 9,000 mAh cells, continuing Realme’s rapid push beyond the 7,000 mAh Realme 15 Pro and 16 Pro+.',
        },
        {
          category: 'Memory & Storage',
          value: '12 GB RAM; 256 GB / 512 GB',
          label: 'Our Estimate',
          explanation:
            'The Realme 16 Pro+ sold in Pakistan features 12 GB RAM and 512 GB storage, setting the floor for an Ultra successor.',
        },
      ],
      predecessorComparison: {
        predecessorName: 'Realme 16 Pro+ (nearest upper numbered Pakistan model)',
        rows: [
          {
            spec: 'Display',
            predecessor: '6.8" AMOLED, 144Hz',
            upcoming: '6.78" flat 1.5K OLED, 165Hz (Leaked)',
          },
          {
            spec: 'Chipset',
            predecessor: 'Snapdragon 7 Gen 4 (4 nm)',
            upcoming: 'Snapdragon 8 Gen 5 (Leaked)',
          },
          {
            spec: 'RAM',
            predecessor: '12 GB',
            upcoming: '12 GB (Our Estimate)',
          },
          {
            spec: 'Storage',
            predecessor: '512 GB',
            upcoming: '256 GB / 512 GB (Our Estimate)',
          },
          {
            spec: 'Main Camera',
            predecessor: '200 MP OIS',
            upcoming: '200 MP ISOCELL HP5 OIS (Leaked)',
          },
          {
            spec: 'Telephoto',
            predecessor: '50 MP 3.5x periscope',
            upcoming: '50 MP 3.5x periscope (Leaked)',
          },
          {
            spec: 'Battery',
            predecessor: '7,000 mAh',
            upcoming: '8,700–9,000 mAh conflicting leaks (Leaked)',
          },
          {
            spec: 'Charging',
            predecessor: '80W wired',
            upcoming: '100W wired (Leaked)',
          },
          {
            spec: 'OS',
            predecessor: 'Android 16, Realme UI 7.0',
            upcoming: 'Android 17, ColorOS 17 (Leaked)',
          },
        ],
      },
      priceOutlook: {
        statusLabel: 'Not enough data yet',
        marketBasis:
          '“Ultra” is a new Realme tier with no 3 previous official Pakistan “Ultra” launch prices. No formula-based PKR figure is published until comparable official launches exist.',
        confidence: 'low',
        sources: [
          {
            label: 'GSMArena — Realme 17 Ultra report',
            url: 'https://www.gsmarena.com/realme_17_ultra_will_have_a_very_special_case-news-76041.php',
          },
          {
            label: 'Notebookcheck — Realme 17 Ultra hardware leak',
            url: 'https://www.notebookcheck.net/Realme-17-Ultra-said-to-feature-all-metal-body-200-MP-camera-and-9-000-mAh-battery.1463248.0.html',
          },
        ],
      },
      lastUpdated: '2026-12-31',
      changeLog: [
        {
          date: '2026-12-31',
          note: 'Added Stage 2 structured expectations, Realme 16 Pro+ comparison, and replaced unverified PKR estimate with "Not enough data yet".',
        },
      ],
    },
  },

  'motorola-razr-flex-27': {
    expectedPriceRangePkr: undefined,
    pakistanPriceStatus: 'Not Announced',
    expectedPriceLevel: 'Not available yet',
    summaryNote:
      'Unofficial pre-launch outlook for the Motorola Razr Flex 27 book-style foldable reported for CES 2027. No comparable official Pakistan launch history exists for this form factor, so PKR pricing is listed as not enough data yet.',
    dossier: {
      statusParagraph:
        'Not officially announced. Certification listings (model XT2761) and pre-show leaks point to a CES January 2027 reveal for Motorola’s compact book-style foldable. Official Pakistan availability and PTA-approved launch pricing are unconfirmed.',
      expectations: [
        {
          category: 'Announcement Window',
          value: 'January 2027 (CES 2027)',
          label: 'Reported',
          explanation:
            'Pre-show coverage ties the Razr Flex 27 reveal to early January 2027.',
        },
        {
          category: 'Foldable Displays',
          value: '6.92-inch inner LTPO AMOLED (165Hz) + 4.97-inch cover OLED',
          label: 'Leaked',
          explanation:
            'Unlike Motorola’s clamshell Razr 40/50 Ultra models, leaks describe a wider book-style inner canvas paired with a larger 4.97-inch outer display.',
        },
        {
          category: 'Chipset',
          value: 'Snapdragon 8 Gen 5 Advanced (SM8845 Pro)',
          label: 'Leaked',
          explanation:
            'Certification-linked reports identify an unannounced Snapdragon 8 Gen 5 variant, sitting above the Snapdragon 8s Gen 3 inside the Razr 50 Ultra.',
        },
        {
          category: 'Rear Cameras',
          value: '50 MP main (Sony LYT-910 LOFIC, OIS) + 50 MP ultrawide',
          label: 'Leaked',
          explanation:
            'Major pre-release leaks highlight a larger LOFIC primary sensor paired with an ultrawide/macro lens.',
        },
        {
          category: 'Battery & Charging',
          value: '5,000 mAh; 60W wired, 30W wireless',
          label: 'Leaked',
          explanation:
            'A book-style chassis enables a larger cell than the 4,000 mAh clamshell Razr 50 Ultra while increasing wired charging from 45W to 60W.',
        },
        {
          category: 'Operating System',
          value: 'Android 17',
          label: 'Our Estimate',
          explanation:
            'A January 2027 global flagship launch aligns with Android 17 out of the box.',
        },
      ],
      predecessorComparison: {
        predecessorName: 'Motorola Razr 50 Ultra (clamshell catalog reference)',
        rows: [
          {
            spec: 'Form Factor & Display',
            predecessor: '6.9" clamshell + 4.0" cover, 165Hz',
            upcoming: '6.92" book-style + 4.97" cover, 165Hz (Leaked)',
          },
          {
            spec: 'Chipset',
            predecessor: 'Snapdragon 8s Gen 3 (4 nm)',
            upcoming: 'Snapdragon 8 Gen 5 Advanced (Leaked)',
          },
          {
            spec: 'RAM',
            predecessor: '12 GB',
            upcoming: '12 GB (Our Estimate)',
          },
          {
            spec: 'Storage',
            predecessor: '256 GB / 512 GB',
            upcoming: '256 GB / 512 GB (Our Estimate)',
          },
          {
            spec: 'Rear Camera',
            predecessor: '50 MP OIS + 50 MP 2x Telephoto',
            upcoming: '50 MP LOFIC OIS + 50 MP Ultrawide (Leaked)',
          },
          {
            spec: 'Battery',
            predecessor: '4,000 mAh',
            upcoming: '5,000 mAh (Leaked)',
          },
          {
            spec: 'Charging',
            predecessor: '45W wired',
            upcoming: '60W wired, 30W wireless (Leaked)',
          },
          {
            spec: 'OS',
            predecessor: 'Android 14, Hello UI',
            upcoming: 'Android 17 (Our Estimate)',
          },
        ],
      },
      priceOutlook: {
        statusLabel: 'Not enough data yet',
        marketBasis:
          'Motorola has not released 3 comparable official book-style foldables in Pakistan. No foreign-currency conversion or unsourced estimate is published.',
        confidence: 'low',
        sources: [
          {
            label: 'Notebookcheck — Razr Flex 27 chipset report',
            url: 'https://www.notebookcheck.net/Motorola-Razr-Flex-27-makes-a-surprising-chipset-choice-with-an-unannounced-Snapdragon-chip.1482241.0.html',
          },
          {
            label: 'Gadgets 360 — Razr Flex 27 leak roundup',
            url: 'https://www.gadgets360.com/mobiles/news/motorola-razr-flex-27-price-leak-features-expected-launch-report-12492655',
          },
        ],
      },
      lastUpdated: '2026-12-31',
      changeLog: [
        {
          date: '2026-12-31',
          note: 'Added Stage 2 structured expectations, Razr 50 Ultra comparison, and replaced converted EU/US estimate with "Not enough data yet".',
        },
      ],
    },
  },

  'honor-magic9-pro-max': {
    expectedPriceRangePkr: undefined,
    pakistanPriceStatus: 'Not Announced',
    expectedPriceLevel: 'Not available yet',
    summaryNote:
      'Unofficial Pakistan outlook for the HONOR Magic9 Pro Max (released in China on 28 September 2026; UK/Europe expected January 2027). No official Pakistan launch or 3-generation local price history is available.',
    dossier: {
      statusParagraph:
        'Released in mainland China on 28 September 2026, with UK/Europe expansion reported for January 2027. Official Pakistan availability and local retail pricing have not been announced; specs below reflect the announced Chinese unit, which may differ in battery size or bands from any global release.',
      expectations: [
        {
          category: 'China / Global Timeline',
          value: 'China released 28 Sept 2026; Europe reported Jan 2027',
          label: 'Reported',
          explanation:
            'China specifications are already published; wider European availability is targeted for January 2027, while Pakistan remains unannounced.',
        },
        {
          category: 'Display',
          value: '6.8-inch LTPO OLED, 1–120Hz, 4320Hz PWM',
          label: 'Official',
          explanation:
            'Confirmed specifications for the announced China model feature high-frequency PWM dimming and 1320×2868 LTPO OLED resolution.',
        },
        {
          category: 'Chipset',
          value: 'Snapdragon 8 Elite Extreme Gen 6 (2 nm) + Honor H1',
          label: 'Official',
          explanation:
            'Confirmed for the China model, pairing Qualcomm’s flagship platform with a dedicated imaging coprocessor.',
        },
        {
          category: 'Rear Camera Array',
          value: '200 MP main (OIS) + 50 MP ultrawide + 200 MP 3.5x periscope',
          label: 'Official',
          explanation:
            'Published China hardware highlights dual 200 MP sensors with ARRI-tuned color science on the ultrawide lens.',
        },
        {
          category: 'Battery & Charging',
          value: '8,800 mAh silicon-carbon; 100W wired, 80W wireless',
          label: 'Official',
          explanation:
            'Verified for the China SKU. Historically, HONOR European/global versions sometimes ship with smaller batteries than China models.',
        },
        {
          category: 'Operating System',
          value: 'MagicOS 11 based on Android 17',
          label: 'Official',
          explanation:
            'Confirmed software platform for the announced Magic9 Pro Max release.',
        },
      ],
      predecessorComparison: {
        predecessorName: 'Honor Magic8 Pro (prior generation referenced in research)',
        rows: [
          {
            spec: 'Display',
            predecessor: '',
            upcoming: '6.8" LTPO OLED, 1–120Hz (Official, China)',
          },
          {
            spec: 'Chipset',
            predecessor: '',
            upcoming: 'Snapdragon 8 Elite Extreme Gen 6 (Official, China)',
          },
          {
            spec: 'RAM',
            predecessor: '',
            upcoming: '12 GB / 16 GB (Official, China)',
          },
          {
            spec: 'Storage',
            predecessor: '',
            upcoming: '256 GB / 512 GB / 1 TB (Official, China)',
          },
          {
            spec: 'Main Camera',
            predecessor: '',
            upcoming: '200 MP OIS (Official, China)',
          },
          {
            spec: 'Telephoto',
            predecessor: '',
            upcoming: '200 MP 3.5x Periscope OIS (Official, China)',
          },
          {
            spec: 'Battery',
            predecessor: '',
            upcoming: '8,800 mAh silicon-carbon (Official, China)',
          },
          {
            spec: 'Charging',
            predecessor: '',
            upcoming: '100W wired, 80W wireless (Official, China)',
          },
          {
            spec: 'OS',
            predecessor: '',
            upcoming: 'MagicOS 11 / Android 17 (Official, China)',
          },
        ],
      },
      priceOutlook: {
        statusLabel: 'Not enough data yet',
        marketBasis:
          'HONOR does not have 3 verified consecutive official Pakistan launch prices for the Magic Pro Max tier. Local pricing cannot be computed from launch history.',
        confidence: 'low',
        sources: [
          {
            label: 'HONOR Global Newsroom — Magic9 launch',
            url: 'https://www.honor.com/global/news/honor-magic9-launch/',
          },
          {
            label: '9to5Google — Magic9 Pro Max specs',
            url: 'https://9to5google.com/2026/09/28/honor-magic-9-pro-max-battery-arri-cameras-official-specs/',
          },
        ],
      },
      lastUpdated: '2026-12-31',
      changeLog: [
        {
          date: '2026-12-31',
          note: 'Added Stage 2 structured expectations, left unsupported Magic8 Pro predecessor fields blank, and replaced unverified PKR estimate with "Not enough data yet".',
        },
      ],
    },
  },

  'nothing-phone-4c': {
    expectedPriceRangePkr: undefined,
    pakistanPriceStatus: 'Not Announced',
    expectedPriceLevel: 'Not available yet',
    summaryNote:
      'Launched in India on 28 December 2026 with a 6.67-inch 120Hz LCD, MediaTek Dimensity 6300, and 5,200 mAh battery. Pakistan launch date and pricing are unannounced; unofficial c-tier lacks 3-generation Pakistan price history.',
    dossier: {
      statusParagraph:
        'Launched internationally in India on 28 December 2026 (first sale 8 January 2027). Official Pakistan release and PKR pricing have not been announced. Charging wattage (18W vs 33W in one report) and OS minor version remain flagged for confirmation against Nothing’s final retail spec sheet.',
      expectations: [
        {
          category: 'International Launch',
          value: 'Launched in India on 28 December 2026',
          label: 'Official',
          explanation:
            'Confirmed international debut positioning Phone (4c) as a new budget entry tier below the Nothing Phone (a) series.',
        },
        {
          category: 'Display',
          value: '6.67-inch HD+ (720×1600) LCD, 120Hz',
          label: 'Official',
          explanation:
            'Launches with an LCD panel to hit a lower price point than the AMOLED-equipped Nothing Phone (3a).',
        },
        {
          category: 'Chipset',
          value: 'MediaTek Dimensity 6300',
          label: 'Official',
          explanation:
            'Steps down from the Snapdragon 7s Gen 3 used in Phone (3a) to serve the entry 5G segment.',
        },
        {
          category: 'Memory & Storage',
          value: '4 GB RAM; 128 GB storage',
          label: 'Official',
          explanation:
            'Confirmed launch configuration drops below the 8 GB / 128 GB base on Nothing Phone (3a).',
        },
        {
          category: 'Cameras',
          value: '50 MP main + 5 MP ultrawide; 8 MP front',
          label: 'Official',
          explanation:
            'Removes the 50 MP telephoto sensor found on Phone (3a) while keeping a 50 MP main camera.',
        },
        {
          category: 'Battery & Charging',
          value: '5,200 mAh; 18W wired (one report claims 33W)',
          label: 'Reported',
          explanation:
            'Battery capacity is confirmed at 5,200 mAh (200 mAh above Phone 3a); charging speed differs slightly across launch reports.',
        },
        {
          category: 'Operating System',
          value: 'Nothing OS 4.1 (Android 16), 2 OS + 4 yrs security',
          label: 'Reported',
          explanation:
            'Published update policy promises two major OS upgrades and four years of security patches.',
        },
      ],
      predecessorComparison: {
        predecessorName: 'Nothing Phone (3a) (nearest official catalog baseline)',
        rows: [
          {
            spec: 'Display',
            predecessor: '6.77" Flexible AMOLED, 120Hz',
            upcoming: '6.67" HD+ LCD, 120Hz (Official, India)',
          },
          {
            spec: 'Chipset',
            predecessor: 'Snapdragon 7s Gen 3 (4 nm)',
            upcoming: 'MediaTek Dimensity 6300 (Official, India)',
          },
          {
            spec: 'RAM',
            predecessor: '8 GB / 12 GB',
            upcoming: '4 GB (Official, India)',
          },
          {
            spec: 'Storage',
            predecessor: '128 GB / 256 GB',
            upcoming: '128 GB (Official, India)',
          },
          {
            spec: 'Rear Camera',
            predecessor: '50 MP OIS + 50 MP 2x Telephoto + 8 MP UW',
            upcoming: '50 MP + 5 MP Ultrawide (Official, India)',
          },
          {
            spec: 'Front Camera',
            predecessor: '32 MP',
            upcoming: '8 MP (Official, India)',
          },
          {
            spec: 'Battery',
            predecessor: '5,000 mAh',
            upcoming: '5,200 mAh (Official, India)',
          },
          {
            spec: 'Charging',
            predecessor: '50W wired',
            upcoming: '18W wired reported (conflicting 33W report)',
          },
          {
            spec: 'OS',
            predecessor: 'Android 15, Nothing OS 3.1',
            upcoming: 'Android 16, Nothing OS 4.1 (Reported)',
          },
        ],
      },
      priceOutlook: {
        statusLabel: 'Not enough data yet',
        marketBasis:
          'Phone (4c) creates a new entry-level “c” tier below Nothing Phone (a). Without 3 comparable official Pakistan launches in this tier, no formula-based PKR price is shown.',
        confidence: 'low',
        sources: [
          {
            label: 'Gadgets 360 — Nothing Phone (4c) launch',
            url: 'https://www.gadgets360.com/mobiles/news/nothing-phone-4c-price-in-india-launch-sale-date-specifications-features-12520367',
          },
          {
            label: 'The Hindu — Nothing Phone (4c) coverage',
            url: 'https://www.thehindu.com/sci-tech/technology/gadgets/nothing-phone-4c-launched-for-under-25k-buyers-in-india/article71864270.ece',
          },
          {
            label: '91mobiles — Nothing Phone (4c) specs',
            url: 'https://www.91mobiles.com/hub/nothing-phone-4c-launched-india-price-specifications-sale/',
          },
        ],
      },
      lastUpdated: '2026-12-31',
      changeLog: [
        {
          date: '2026-12-31',
          note: 'Added Stage 2 structured expectations, Phone (3a) comparison, removed foreign-currency label, and switched price to "Not enough data yet".',
        },
      ],
    },
  },

  'tecno-pova-8-pro-5g': {
    expectedPriceRangePkr: undefined,
    pakistanPriceStatus: 'Not Announced',
    expectedPriceLevel: 'Not available yet',
    summaryNote:
      'Officially announced globally with a 6.78-inch 144Hz HyperLux AMOLED, Dimensity 7400 Ultimate 5G, and 6,500 mAh battery. Pakistan launch and official retail pricing remain unconfirmed.',
    dossier: {
      statusParagraph:
        'Officially announced internationally (July–August 2026 global unveiling), while official Pakistan launch timing, warranty terms, and retail pricing remain unconfirmed. Hardware details below reflect the announced international specification sheet.',
      expectations: [
        {
          category: 'Display',
          value: '6.78-inch 1.5K HyperLux AMOLED, 144Hz, Gorilla Glass 7i',
          label: 'Official',
          explanation:
            'Keeps the 6.78-inch AMOLED footprint of the Pova 6 Pro 5G and Pova 7 while lifting refresh rate from 120Hz to 144Hz and resolution to 1.5K.',
        },
        {
          category: 'Chipset',
          value: 'MediaTek Dimensity 7400 Ultimate 5G + Tecno P1 gaming chip',
          label: 'Official',
          explanation:
            'Substantial step up from the Dimensity 6080 inside the Pova 6 Pro 5G and Helio G100 Ultimate inside the local 4G Pova 7.',
        },
        {
          category: 'Main Camera',
          value: '50 MP Sony LYTIA 700C (OIS) + 8 MP ultrawide',
          label: 'Official',
          explanation:
            'Moves from higher-megapixel 108 MP sensors without OIS on earlier Pova models to a stabilized 50 MP Sony main sensor plus an ultrawide.',
        },
        {
          category: 'Battery & Charging',
          value: '6,500 mAh; 45W wired, bypass charging, 10W reverse wired',
          label: 'Official',
          explanation:
            'Larger than the 6,000 mAh Pova 6 Pro 5G, while stepping down wired speed from 70W to 45W and adding bypass charging for gaming.',
        },
        {
          category: 'Durability',
          value: 'IP66 / IP68 / IP69 / IP69K, 7.39 mm profile, 189 g',
          label: 'Official',
          explanation:
            'Officially published chassis specifications include multi-tier ingress protection and a slim 7.39 mm frame.',
        },
        {
          category: 'Operating System',
          value: 'Android 16 with HiOS 16 (2 OS + 3 yrs security)',
          label: 'Official',
          explanation:
            'Advances directly from Android 14 (HiOS 14) on Pova 6 Pro 5G and Android 15 (HiOS 15) on Pova 7.',
        },
      ],
      predecessorComparison: {
        predecessorName: 'Tecno Pova 6 Pro 5G (previous official Pakistan Pro 5G model)',
        rows: [
          {
            spec: 'Display',
            predecessor: '6.78" AMOLED, 120Hz',
            upcoming: '6.78" 1.5K HyperLux AMOLED, 144Hz (Official)',
          },
          {
            spec: 'Chipset',
            predecessor: 'Dimensity 6080 (6 nm)',
            upcoming: 'Dimensity 7400 Ultimate 5G (Official)',
          },
          {
            spec: 'RAM',
            predecessor: '8 GB / 12 GB',
            upcoming: '8 GB / 12 GB (Official)',
          },
          {
            spec: 'Storage',
            predecessor: '256 GB',
            upcoming: '256 GB / 512 GB (Official)',
          },
          {
            spec: 'Main Camera',
            predecessor: '108 MP + 2 MP Depth',
            upcoming: '50 MP OIS + 8 MP Ultrawide (Official)',
          },
          {
            spec: 'Front Camera',
            predecessor: '32 MP',
            upcoming: '13 MP (Official)',
          },
          {
            spec: 'Battery',
            predecessor: '6,000 mAh',
            upcoming: '6,500 mAh (Official)',
          },
          {
            spec: 'Charging',
            predecessor: '70W wired',
            upcoming: '45W wired + bypass charging (Official)',
          },
          {
            spec: 'OS',
            predecessor: 'Android 14, HiOS 14',
            upcoming: 'Android 16, HiOS 16 (Official)',
          },
        ],
      },
      priceOutlook: {
        statusLabel: 'Not enough data yet',
        marketBasis:
          'Only the Pova 6 Pro 5G has a single clear official Pakistan launch MSRP (Rs. 68,999). Pova 5 Pro and Pova 7 Pro Pakistan sources list wide retail ranges rather than uniform official same-variant launch prices, so no formula-based PKR figure is shown.',
        confidence: 'low',
        sources: [
          {
            label: 'ProPakistani — Pova 8 Pro 5G report',
            url: 'https://propakistani.pk/2026/08/15/tecno-pova-8-pro-brings-active-matrix-display-and-dedicated-gaming-chip/',
          },
          {
            label: 'GSMArena — Tecno Pova 8 Pro announcement',
            url: 'https://m.gsmarena.com/tecno_pova_8_pro_features_price_sale_date-news-74160.php',
          },
        ],
      },
      lastUpdated: '2026-12-31',
      changeLog: [
        {
          date: '2026-12-31',
          note: 'Added Stage 2 structured expectations, Pova 6 Pro 5G comparison, and replaced unverified PKR estimate with "Not enough data yet".',
        },
      ],
    },
  },
  'samsung-galaxy-s28-ultra': {
    expectedPriceRangePkr: undefined,
    pakistanPriceStatus: 'Not Announced',
    expectedPriceLevel: 'Not available yet',
    summaryNote:
      'Genuinely distant 2028 outlook (two generations ahead of the Samsung Galaxy S26 Ultra). Only supportable cadence and baseline continuity points are listed; unconfirmed hardware specifications and Pakistan pricing are intentionally left blank or marked not enough data yet.',
    dossier: {
      statusParagraph:
        'Not officially announced. The Samsung Galaxy S28 Ultra is a distant model sitting two full generations ahead of the current Galaxy S26 Ultra (after the unlaunched Galaxy S27 Ultra). Because Samsung has not announced either the S27 Ultra or S28 Ultra, only established Galaxy S Ultra continuity baselines are tracked here; unsupported chipset, camera, battery, charging, and OS specifics are left blank.',
      expectations: [
        {
          category: 'Release Window',
          value: 'Q1 2028 (January–February window)',
          label: 'Our Estimate',
          explanation:
            'Samsung launched three consecutive Galaxy S Ultra generations in Q1: Galaxy S24 Ultra (January 2024), Galaxy S25 Ultra (January 2025), and Galaxy S26 Ultra (February 2026). Assuming annual continuity through S27 Ultra (Q1 2027), S28 Ultra aligns with Q1 2028.',
        },
        {
          category: 'Product Tier & Connectivity',
          value: 'Flagship 5G Galaxy S Ultra tier',
          label: 'Our Estimate',
          explanation:
            'Samsung has maintained the top-tier 5G Ultra model across Galaxy S24 Ultra, S25 Ultra, and S26 Ultra.',
        },
        {
          category: 'Display Class',
          value: 'Large Dynamic LTPO AMOLED 2X, 120Hz',
          label: 'Our Estimate',
          explanation:
            'Galaxy S24 Ultra, S25 Ultra, and S26 Ultra all used 6.8"–6.9" Dynamic LTPO AMOLED 2X panels at 120Hz; exact S28 Ultra panel size and brightness cannot yet be verified.',
        },
        {
          category: 'Base RAM Floor',
          value: '12 GB minimum',
          label: 'Our Estimate',
          explanation:
            'All three preceding catalog generations (S24 Ultra, S25 Ultra, S26 Ultra) shipped with at least 12 GB RAM in Pakistan.',
        },
        {
          category: 'Base Storage Floor',
          value: '256 GB minimum',
          label: 'Our Estimate',
          explanation:
            'Galaxy S24 Ultra, S25 Ultra, and S26 Ultra all started at 256 GB storage in Pakistan, making 256 GB the lowest supportable baseline.',
        },
      ],
      predecessorComparison: {
        predecessorName: 'Samsung Galaxy S26 Ultra (latest catalog Ultra, 2 gens back)',
        rows: [
          {
            spec: 'Display',
            predecessor: '6.9" Dynamic LTPO AMOLED 2X, 120Hz',
            upcoming: 'Dynamic LTPO AMOLED 2X, 120Hz class (Our Estimate)',
          },
          {
            spec: 'Chipset',
            predecessor: 'Snapdragon 8 Elite Gen 5 for Galaxy (3 nm)',
            upcoming: '',
          },
          {
            spec: 'RAM',
            predecessor: '12 GB',
            upcoming: '12 GB minimum (Our Estimate)',
          },
          {
            spec: 'Storage',
            predecessor: '256 GB / 512 GB',
            upcoming: '256 GB minimum (Our Estimate)',
          },
          {
            spec: 'Rear Camera',
            predecessor: '200 MP + 50 MP 5x + 50 MP UW + 10 MP 3x',
            upcoming: '',
          },
          {
            spec: 'Front Camera',
            predecessor: '12 MP Dual Pixel AF',
            upcoming: '',
          },
          {
            spec: 'Battery',
            predecessor: '5,000 mAh',
            upcoming: '',
          },
          {
            spec: 'Charging',
            predecessor: '60W wired',
            upcoming: '',
          },
          {
            spec: 'OS',
            predecessor: 'Android 16, One UI 8.5',
            upcoming: '',
          },
        ],
      },
      priceOutlook: {
        statusLabel: 'Not enough data yet',
        marketBasis:
          'Galaxy S28 Ultra is two generations ahead and its immediate predecessor (Galaxy S27 Ultra) has not yet launched in Pakistan. Under the rule requiring launch prices of the immediately preceding 3 same-line generations, no PKR figure is estimated yet.',
        confidence: 'low',
        sources: [],
      },
      lastUpdated: '2026-12-31',
      changeLog: [
        {
          date: '2026-12-31',
          note: 'Added distant 2028 trial page (2 generations ahead of catalog Galaxy S26 Ultra) with supportable baseline continuity points only and unsupported specs left blank.',
        },
      ],
    },
  },
};

export const EXTRA_DISTANT_TRIAL_PHONES: UpcomingPhone[] = [
  {
    id: 'upcoming-samsung-galaxy-s28-ultra',
    brand: 'Samsung',
    brandSlug: 'samsung',
    model: 'Galaxy S28 Ultra',
    isSamsungFlagship: true,
    status: 'Expected',
    announcementStatus: 'Not officially announced (distant 2028 model)',
    expectedLaunch: 'Q1 2028 (Estimated annual cycle)',
    expectedLaunchLevel: 'Estimated',
    pakistanPriceStatus: 'Not Announced',
    pakistanLaunchStatus: 'Unconfirmed',
    specStatus: 'Basic Info Only (Not Confirmed)',
    hasDetailedSpecs: true,
    highlightSpecs: [
      { value: 'Dynamic LTPO AMOLED 2X, 120Hz class', level: 'Estimated' },
      { value: '12 GB RAM / 256 GB storage baseline', level: 'Estimated' },
      { value: '5G Flagship Ultra tier', level: 'Estimated' },
    ],
    detailedSpecs: {
      display: { value: 'Dynamic LTPO AMOLED 2X, 120Hz class', level: 'Estimated' },
      chipset: { value: 'Not available yet', level: 'Not available yet' },
      ram: { value: '12 GB minimum', level: 'Estimated' },
      storage: { value: '256 GB minimum', level: 'Estimated' },
      mainCamera: { value: 'Not available yet', level: 'Not available yet' },
      ultrawideCamera: { value: 'Not available yet', level: 'Not available yet' },
      frontCamera: { value: 'Not available yet', level: 'Not available yet' },
      battery: { value: 'Not available yet', level: 'Not available yet' },
      charging: { value: 'Not available yet', level: 'Not available yet' },
      os: { value: 'Not available yet', level: 'Not available yet' },
    },
    expectedPriceLevel: 'Not available yet',
    pakistanAvailability: 'Not announced; two generations ahead of the current Galaxy S26 Ultra.',
    ptaStatusNote: 'Official Pakistan pricing and PTA tax bands will be tracked once announced.',
    summaryNote:
      'Genuinely distant 2028 outlook (two generations ahead of the Samsung Galaxy S26 Ultra). Only supportable cadence and baseline continuity points are listed; unconfirmed hardware specifications and Pakistan pricing are intentionally left blank or marked not enough data yet.',
    internalResearch: {
      basedOnModel: 'Samsung Galaxy S24 / S25 / S26 Ultra continuity',
      rumoredFields: [],
      expectedFields: [],
      estimatedFields: ['expectedLaunch', 'display', 'ram', 'storage'],
      confidence: 'medium',
      verificationNote:
        'Distant Stage 2 trial entry (2 generations ahead of catalog Galaxy S26 Ultra). Unsupported fields left blank intentionally.',
      lastVerifiedAt: '2026-12-31',
    },
  },
];

export function applyTrialDossier(phone: UpcomingPhone): UpcomingPhone {
  const slug = phone.id.replace(/^upcoming-/, '').toLowerCase();
  const override = TRIAL_OVERRIDES[slug];
  if (!override) return phone;

  return {
    ...phone,
    expectedPriceRangePkr: override.expectedPriceRangePkr,
    pakistanPriceStatus: override.pakistanPriceStatus,
    expectedPriceLevel: override.expectedPriceLevel,
    ...(override.summaryNote ? { summaryNote: override.summaryNote } : {}),
    internalResearch: {
      ...phone.internalResearch,
      lastVerifiedAt: override.dossier.lastUpdated,
    },
    trialDossier: override.dossier,
  };
}

export const TRIAL_10_SLUGS = Object.keys(TRIAL_OVERRIDES);
