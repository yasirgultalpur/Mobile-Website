export interface PhoneDossierComparisonRow {
  spec: string;
  baseline: string;
  current: string;
}

export interface PhoneDossierFaq {
  question: string;
  answer: string;
}

export interface PhoneDossierSource {
  label: string;
  url: string;
}

export interface PhoneEditorialDossier {
  slug: string;
  lastUpdated: string;
  overview: string;
  priceBasis: string;
  specsHighlights: {
    label: string;
    detail: string;
  }[];
  predecessorComparison: {
    heading: string;
    comparisonName: string;
    relationNote: string;
    rows: PhoneDossierComparisonRow[];
  };
  strengths: string[];
  limitations: string[];
  faqs: PhoneDossierFaq[];
  sources: PhoneDossierSource[];
}

export const ONEPLUS_PILOT_TEST_DOSSIERS: Record<string, PhoneEditorialDossier> = {
  'oneplus-13': {
    slug: 'oneplus-13',
    lastUpdated: '2027-01-01',
    overview:
      'The OnePlus 13 (January 2025) is OnePlus’s 2025 flagship built around the 3 nm Qualcomm Snapdragon 8 Elite platform, a 6.82-inch QHD+ LTPO 4.1 AMOLED display, and a 6,000 mAh silicon-carbon battery. It upgrades ingress protection to IP68/IP69 and adopts an ultrasonic under-display fingerprint sensor while keeping a triple 50 MP rear camera array tuned with Hasselblad color calibration.',
    priceBasis:
      'OnePlus does not operate official direct retail assembly in Pakistan, so OnePlus 13 stock arrives through independent import channels. Listings vary by storage configuration (12GB/256GB vs 16GB/512GB), physical condition, regional SIM variant (dual Nano-SIM + eSIM), and whether PTA duty has been paid separately. Always confirm IMEI compliance via PTA DIRBS and seller warranty terms before buying.',
    specsHighlights: [
      {
        label: 'Display & Protection',
        detail:
          '6.82-inch QHD+ (1440 × 3168) LTPO 4.1 AMOLED with 120Hz adaptive refresh, Dolby Vision, HDR10+, 4,500-nit peak brightness specification, and Ceramic Guard glass.',
      },
      {
        label: 'Performance & OS',
        detail:
          'Qualcomm Snapdragon 8 Elite (3 nm) with Oryon V2 CPU cores and Adreno 830 GPU, paired with UFS 4.0 storage and Android 15 (OxygenOS 15).',
      },
      {
        label: 'Camera Array',
        detail:
          'Triple 50 MP rear array: Sony LYT-808 OIS main sensor, 3x periscope telephoto, and 50 MP ultrawide with Hasselblad calibration; 32 MP front camera capable of 4K@60fps video.',
      },
      {
        label: 'Battery & Connectivity',
        detail:
          '6,000 mAh battery supporting 100W wired SUPERVOOC and 50W wireless AIRVOOC charging, alongside Wi-Fi 7, Bluetooth 5.4, NFC, USB Type-C 3.2, and IP68/IP69 sealing.',
      },
    ],
    predecessorComparison: {
      heading: 'Comparison vs OnePlus 12',
      comparisonName: 'OnePlus 12',
      relationNote:
        'Direct generational successor in the main OnePlus flagship number series (January 2024 → January 2025).',
      rows: [
        {
          spec: 'Display',
          baseline: '6.82" QHD+ LTPO AMOLED, 120Hz, Gorilla Glass Victus 2',
          current: '6.82" QHD+ LTPO 4.1 AMOLED, 120Hz, Ceramic Guard Glass',
        },
        {
          spec: 'Chipset',
          baseline: 'Qualcomm Snapdragon 8 Gen 3 (4 nm)',
          current: 'Qualcomm Snapdragon 8 Elite (3 nm)',
        },
        {
          spec: 'Rear Cameras',
          baseline: '50 MP Main + 64 MP 3x Periscope + 48 MP Ultrawide',
          current: '50 MP Main + 50 MP 3x Periscope + 50 MP Ultrawide',
        },
        {
          spec: 'Front Video',
          baseline: '32 MP (4K@30fps)',
          current: '32 MP (4K@60fps)',
        },
        {
          spec: 'Battery',
          baseline: '5,400 mAh (100W wired / 50W wireless)',
          current: '6,000 mAh (100W wired / 50W wireless)',
        },
        {
          spec: 'Ingress & Biometrics',
          baseline: 'IP65 · Optical under-display fingerprint',
          current: 'IP68 / IP69 · Ultrasonic under-display fingerprint',
        },
        {
          spec: 'Dimensions & Weight',
          baseline: '164.3 × 75.8 × 9.2 mm · 220 g',
          current: '162.9 × 76.5 × 8.5 mm · 213 g',
        },
      ],
    },
    strengths: [
      '3 nm Snapdragon 8 Elite chipset paired with UFS 4.0 storage and Wi-Fi 7 connectivity.',
      'Large 6,000 mAh battery with both 100W wired and 50W wireless charging support.',
      'IP68/IP69 dust and water resistance plus ultrasonic under-display fingerprint sensor.',
      'Consistent triple 50 MP rear camera hardware including a 3x periscope telephoto lens and 4K@60fps front video.',
      'USB Type-C 3.2 port for faster wired data transfers than USB 2.0 phones.',
    ],
    limitations: [
      'No microSD card slot; storage is fixed at purchase (256 GB or 512 GB in catalog listings).',
      'Large 6.82-inch footprint and 213 g weight make one-handed use less compact than smaller flagships.',
      'Telephoto shifts from the OnePlus 12’s 64 MP periscope sensor to a 50 MP periscope sensor on paper.',
      'No direct official OnePlus service centers or factory local warranty channel in Pakistan.',
    ],
    faqs: [
      {
        question: 'What are the key hardware upgrades on the OnePlus 13 over the OnePlus 12?',
        answer:
          'On paper, the OnePlus 13 moves from Snapdragon 8 Gen 3 to the 3 nm Snapdragon 8 Elite, increases battery capacity from 5,400 mAh to 6,000 mAh, upgrades IP65 to IP68/IP69 sealing, switches from optical to ultrasonic fingerprint sensing, and trims thickness from 9.2 mm to 8.5 mm.',
      },
      {
        question: 'Does the OnePlus 13 support wireless charging and IP69 protection?',
        answer:
          'Yes. Its specification sheet lists 50W AIRVOOC wireless charging alongside 100W wired SUPERVOOC, and it carries both IP68 and IP69 dust and water resistance ratings.',
      },
      {
        question: 'Which RAM and storage variants are tracked for the OnePlus 13?',
        answer:
          'The DialSpecs catalog tracks the 12GB/256GB and 16GB/512GB UFS 4.0 configurations, neither of which supports expandable microSD storage.',
      },
      {
        question: 'How is OnePlus 13 warranty handled in Pakistan?',
        answer:
          'Because OnePlus does not sell through an official Pakistan retail assembly network, units rely on importer or seller warranty terms. Buyers should check PTA DIRBS IMEI status and regional SIM support before finalizing a purchase.',
      },
    ],
    sources: [
      {
        label: 'Wikipedia — OnePlus 13',
        url: 'https://en.wikipedia.org/wiki/OnePlus_13',
      },
      {
        label: 'OnePlus Global — OnePlus 13 Specifications',
        url: 'https://www.oneplus.com/global/13',
      },
      {
        label: 'OnePlus India — Official OnePlus 13 Specs',
        url: 'https://www.oneplus.in/13/specs',
      },
    ],
  },

  'oneplus-13s': {
    slug: 'oneplus-13s',
    lastUpdated: '2027-01-01',
    overview:
      'The OnePlus 13s (June 2025) introduces a compact 6.32-inch form factor to the OnePlus 13 family. Despite weighing 185 g and measuring 150.8 mm tall, it retains the 3 nm Snapdragon 8 Elite processor, 12 GB RAM, UFS 4.0 storage, and a 5,850 mAh battery. It replaces the traditional Alert Slider with a customizable Plus Key and prioritizes one-handed ergonomics alongside flagship silicon.',
    priceBasis:
      'The OnePlus 13s debuted as a regional model (India launch in June 2025) without an official Pakistan retail launch. Available units in Pakistan are sourced through independent importers, with quotes depending on storage tier (256 GB vs 512 GB), box condition, and PTA registration status. Verify network bands, IMEI status via DIRBS, and seller warranty terms before purchasing.',
    specsHighlights: [
      {
        label: 'Compact Display',
        detail:
          '6.32-inch 1.5K (1216 × 2640) flat LTPO AMOLED panel with 120Hz adaptive refresh, 1,600-nit peak spec listed, and Crystal Shield glass.',
      },
      {
        label: 'Flagship Silicon',
        detail:
          'Qualcomm Snapdragon 8 Elite (3 nm) with Oryon V2 CPU and Adreno 830 GPU, paired with 12 GB RAM and 256 GB or 512 GB UFS 4.0 storage running OxygenOS 15 (Android 15).',
      },
      {
        label: 'Dual 50 MP Rear Cameras',
        detail:
          '50 MP f/1.8 OIS wide primary camera plus a 50 MP 2x telephoto lens, paired with a 32 MP autofocus front camera (no dedicated ultrawide lens on this model).',
      },
      {
        label: 'Battery & Connectivity',
        detail:
          '5,850 mAh battery with 80W wired SUPERVOOC charging and bypass charging mode, Wi-Fi 7, Bluetooth 6.0, NFC, IP65 rating, and USB Type-C 2.0.',
      },
    ],
    predecessorComparison: {
      heading: 'Comparison vs OnePlus 13 (Sibling Model)',
      comparisonName: 'OnePlus 13',
      relationNote:
        'First compact “s” model in this lineup with no direct prior “12s” predecessor; compared against the larger OnePlus 13 sibling.',
      rows: [
        {
          spec: 'Display Size & Res',
          baseline: '6.82" QHD+ (1440 × 3168) LTPO 4.1 AMOLED',
          current: '6.32" 1.5K (1216 × 2640) LTPO AMOLED',
        },
        {
          spec: 'Chipset',
          baseline: 'Qualcomm Snapdragon 8 Elite (3 nm)',
          current: 'Qualcomm Snapdragon 8 Elite (3 nm)',
        },
        {
          spec: 'Rear Cameras',
          baseline: '50 MP Main + 50 MP 3x Periscope + 50 MP Ultrawide',
          current: '50 MP Main + 50 MP 2x Telephoto (no ultrawide)',
        },
        {
          spec: 'Battery & Charging',
          baseline: '6,000 mAh · 100W wired / 50W wireless',
          current: '5,850 mAh · 80W wired (no wireless)',
        },
        {
          spec: 'Ingress & USB',
          baseline: 'IP68 / IP69 · USB Type-C 3.2',
          current: 'IP65 · USB Type-C 2.0',
        },
        {
          spec: 'Dimensions & Weight',
          baseline: '162.9 × 76.5 × 8.5 mm · 213 g',
          current: '150.8 × 71.7 × 8.2 mm · 185 g',
        },
      ],
    },
    strengths: [
      'Rare compact 6.32-inch, 185 g chassis carrying full Snapdragon 8 Elite performance.',
      'Large 5,850 mAh battery capacity for a phone under 151 mm tall.',
      'Dedicated 50 MP 2x telephoto camera alongside an OIS 50 MP main sensor and autofocus 32 MP selfie lens.',
      'Modern wireless connectivity including Wi-Fi 7, Bluetooth 6.0, and NFC, plus a customizable Plus Key.',
    ],
    limitations: [
      'No dedicated ultrawide rear camera lens.',
      'No wireless charging support and slower 80W wired charging compared with the OnePlus 13.',
      'USB Type-C 2.0 data speed and IP65 rating trail the OnePlus 13’s USB 3.2 and IP68/IP69.',
      'No microSD expansion and no official local Pakistan distribution channel.',
    ],
    faqs: [
      {
        question: 'How does the OnePlus 13s differ from the standard OnePlus 13?',
        answer:
          'Both use the Snapdragon 8 Elite chipset and UFS 4.0 storage, but the OnePlus 13s is substantially smaller (6.32 inches, 185 g) with a 5,850 mAh battery, 80W wired charging, and a dual rear camera setup without an ultrawide lens, wireless charging, or IP68/IP69 sealing.',
      },
      {
        question: 'Does the OnePlus 13s include an ultrawide camera?',
        answer:
          'No. Its rear camera array pairs a 50 MP OIS wide lens with a 50 MP 2x telephoto lens only.',
      },
      {
        question: 'What is the battery capacity and charging speed on the OnePlus 13s?',
        answer:
          'It packs a 5,850 mAh battery with 80W wired SUPERVOOC fast charging and bypass charging support. Wireless charging is not supported.',
      },
      {
        question: 'Is the OnePlus 13s officially sold in Pakistan?',
        answer:
          'No. It launched regionally (including India) and reaches Pakistan via independent importers. Check regional firmware, dual Nano-SIM compatibility, and PTA DIRBS status before purchasing.',
      },
    ],
    sources: [
      {
        label: 'OnePlus India — OnePlus 13s Official Product Page',
        url: 'https://www.oneplus.in/13s',
      },
      {
        label: 'OnePlus India — OnePlus 13s Specifications',
        url: 'https://www.oneplus.in/13s/specs',
      },
    ],
  },

  'oneplus-12': {
    slug: 'oneplus-12',
    lastUpdated: '2027-01-01',
    overview:
      'The OnePlus 12 (January 2024) marked the return of wireless charging and higher-resolution periscope zoom to OnePlus’s main flagship line. It combines a 6.82-inch QHD+ curved LTPO AMOLED display, Qualcomm Snapdragon 8 Gen 3 silicon, a 5,400 mAh battery, and a Hasselblad-tuned triple camera system featuring a 64 MP 3x periscope telephoto lens.',
    priceBasis:
      'With no official local OnePlus retail chain in Pakistan, OnePlus 12 units trade via independent importers and secondary sellers. Asking prices depend heavily on condition (sealed box-pack versus fresh/like-new imported kits), storage tier (12GB/256GB vs 16GB/512GB), and PTA tax status. Confirm exact variant specs, box seals, and IMEI approval via DIRBS before buying.',
    specsHighlights: [
      {
        label: 'Display',
        detail:
          '6.82-inch curved QHD+ (1440 × 3168) LTPO AMOLED panel, 120Hz adaptive refresh, Dolby Vision, 1B colors, 4,500-nit peak brightness spec, and Gorilla Glass Victus 2.',
      },
      {
        label: 'Processor & Storage',
        detail:
          'Qualcomm Snapdragon 8 Gen 3 (4 nm) with Adreno 750 GPU, UFS 4.0 storage, and Android 14 (OxygenOS 14) at launch.',
      },
      {
        label: 'Camera System',
        detail:
          '50 MP Sony LYT-808 OIS main sensor, 64 MP 3x periscope telephoto, and 48 MP ultrawide with Hasselblad calibration; 32 MP selfie camera (4K@30fps).',
      },
      {
        label: 'Battery & I/O',
        detail:
          '5,400 mAh battery with 100W wired SUPERVOOC and 50W wireless AIRVOOC charging, Wi-Fi 7, Bluetooth 5.4, NFC, USB Type-C 3.2, and IP65 rating.',
      },
    ],
    predecessorComparison: {
      heading: 'Comparison vs OnePlus 11',
      comparisonName: 'OnePlus 11',
      relationNote:
        'Direct successor to the OnePlus 11 in the flagship number series (February 2023 → January 2024).',
      rows: [
        {
          spec: 'Display',
          baseline: '6.7" QHD+ LTPO3 Fluid AMOLED, Gorilla Glass Victus',
          current: '6.82" QHD+ LTPO AMOLED, Gorilla Glass Victus 2',
        },
        {
          spec: 'Chipset',
          baseline: 'Qualcomm Snapdragon 8 Gen 2 (4 nm)',
          current: 'Qualcomm Snapdragon 8 Gen 3 (4 nm)',
        },
        {
          spec: 'Telephoto Camera',
          baseline: '32 MP 2x optical telephoto',
          current: '64 MP 3x periscope telephoto',
        },
        {
          spec: 'Selfie Camera',
          baseline: '16 MP wide',
          current: '32 MP wide (4K@30fps)',
        },
        {
          spec: 'Battery & Wireless',
          baseline: '5,000 mAh · 100W wired (no wireless)',
          current: '5,400 mAh · 100W wired / 50W wireless',
        },
        {
          spec: 'USB & Ingress',
          baseline: 'USB Type-C 2.0 · IP64',
          current: 'USB Type-C 3.2 · IP65',
        },
        {
          spec: 'Weight',
          baseline: '205 g (8.5 mm thick)',
          current: '220 g (9.2 mm thick)',
        },
      ],
    },
    strengths: [
      'Snapdragon 8 Gen 3 platform paired with UFS 4.0 storage and USB Type-C 3.2 speeds.',
      'Versatile triple camera setup highlighted by a 64 MP 3x periscope telephoto and 48 MP ultrawide.',
      '5,400 mAh battery with both 100W wired and 50W wireless charging restored.',
      'Sharp 6.82-inch QHD+ LTPO AMOLED display with Gorilla Glass Victus 2 front protection.',
    ],
    limitations: [
      'Substantial 220 g weight and 9.2 mm thickness make it one of the heavier non-foldable OnePlus phones.',
      'IP65 splash resistance trails IP68/IP69 protection offered by the newer OnePlus 13.',
      'No microSD card slot for expanding internal storage.',
      'Curved display edges may complicate flat tempered-glass screen protector fitment.',
    ],
    faqs: [
      {
        question: 'Does the OnePlus 12 support wireless charging?',
        answer:
          'Yes. Unlike the OnePlus 11, the OnePlus 12 includes 50W wireless AIRVOOC charging alongside 100W wired SUPERVOOC.',
      },
      {
        question: 'What telephoto zoom lens does the OnePlus 12 use?',
        answer:
          'It features a 64 MP periscope telephoto camera rated for 3x optical zoom with optical image stabilization, paired with a 50 MP Sony LYT-808 main sensor and 48 MP ultrawide.',
      },
      {
        question: 'Is the OnePlus 12 waterproof?',
        answer:
          'It carries an IP65 dust-tight and low-pressure water-jet resistance rating rather than full IP68 submersion sealing.',
      },
      {
        question: 'What should buyers check when purchasing a OnePlus 12 in Pakistan?',
        answer:
          'Confirm whether the unit is sealed new or used/like-new imported stock, verify the exact RAM/storage configuration (12GB/256GB or 16GB/512GB), and check PTA DIRBS IMEI status before purchase.',
      },
    ],
    sources: [
      {
        label: 'Wikipedia — OnePlus 12',
        url: 'https://en.wikipedia.org/wiki/OnePlus_12',
      },
      {
        label: 'OnePlus Global — OnePlus 12',
        url: 'https://www.oneplus.com/global/12',
      },
    ],
  },

  'oneplus-11r': {
    slug: 'oneplus-11r',
    lastUpdated: '2027-01-01',
    overview:
      'The OnePlus 11R (February 2023) is an upper-midrange performance phone positioned beneath the OnePlus 11. It uses Qualcomm’s Snapdragon 8+ Gen 1 processor, a curved 6.74-inch 1.5K 120Hz AMOLED screen, a 50 MP Sony IMX890 OIS primary camera, and 100W wired charging paired with a 5,000 mAh battery.',
    priceBasis:
      'Originally released as an India-first model (closely related to the Ace 2 in China), the OnePlus 11R enters Pakistan strictly through independent import and pre-owned kit channels. Market quotes vary significantly between used/fresh kits, box-pack stock, storage tier (8GB/128GB vs 16GB/256GB), and PTA approval status. Always inspect the IMEI on DIRBS and check display burn-in on used units.',
    specsHighlights: [
      {
        label: 'Display',
        detail:
          '6.74-inch curved Fluid AMOLED (1240 × 2772, 1.5K), 120Hz refresh rate, 1B colors, and 1,450-nit peak brightness spec with Asahi AGC glass.',
      },
      {
        label: 'Performance',
        detail:
          'Qualcomm Snapdragon 8+ Gen 1 (4 nm) with Adreno 730 GPU and UFS 3.1 storage; launched with Android 13 (upgradable to Android 15).',
      },
      {
        label: 'Cameras',
        detail:
          '50 MP Sony IMX890 OIS main camera, 8 MP ultrawide, and 2 MP macro sensor; 16 MP front camera with 4K@60fps rear video support.',
      },
      {
        label: 'Battery & Build',
        detail:
          '5,000 mAh battery with 100W SUPERVOOC wired charging, Wi-Fi 6, Bluetooth 5.3, NFC, plastic mid-frame, and no official IP rating.',
      },
    ],
    predecessorComparison: {
      heading: 'Comparison vs OnePlus 10R',
      comparisonName: 'OnePlus 10R',
      relationNote:
        'Direct generational successor in the OnePlus R performance series (May 2022 → February 2023).',
      rows: [
        {
          spec: 'Display',
          baseline: '6.7" FHD+ (1080 × 2412) flat Fluid AMOLED, 120Hz',
          current: '6.74" 1.5K (1240 × 2772) curved Fluid AMOLED, 120Hz',
        },
        {
          spec: 'Chipset',
          baseline: 'MediaTek Dimensity 8100-MAX (5 nm)',
          current: 'Qualcomm Snapdragon 8+ Gen 1 (4 nm)',
        },
        {
          spec: 'Main Camera Sensor',
          baseline: '50 MP OIS (IMX766 class) + 8 MP UW + 2 MP Macro',
          current: '50 MP Sony IMX890 OIS + 8 MP UW + 2 MP Macro',
        },
        {
          spec: 'RAM Ceiling',
          baseline: '8 GB / 12 GB',
          current: '8 GB / 16 GB (up to 18 GB region-dependent)',
        },
        {
          spec: 'Battery & Charging',
          baseline: '5,000 mAh (80W) or 4,500 mAh (150W edition)',
          current: '5,000 mAh · 100W SUPERVOOC wired',
        },
      ],
    },
    strengths: [
      'Snapdragon 8+ Gen 1 delivers strong upper-midrange CPU/GPU performance on a 4 nm node.',
      'Sharp 6.74-inch 1.5K 120Hz AMOLED panel upgrades clarity over typical FHD+ displays.',
      'Primary 50 MP Sony IMX890 sensor with OIS matches flagship main-sensor hardware of its launch year.',
      '100W SUPERVOOC wired charging paired with a full 5,000 mAh battery.',
    ],
    limitations: [
      'No official IP dust or water resistance rating.',
      'Basic 8 MP ultrawide and 2 MP macro secondary sensors with no telephoto lens.',
      'Plastic frame, USB Type-C 2.0, no wireless charging, and no microSD card slot.',
      'No official Pakistan warranty channel; regional kit availability requires careful condition checks.',
    ],
    faqs: [
      {
        question: 'Does the OnePlus 11R have wireless charging or an IP rating?',
        answer:
          'No. The OnePlus 11R relies solely on 100W wired SUPERVOOC charging and does not carry an official IP water or dust resistance rating.',
      },
      {
        question: 'What is the main difference between the OnePlus 11R and the OnePlus 10R?',
        answer:
          'The OnePlus 11R moves from the MediaTek Dimensity 8100-MAX to Snapdragon 8+ Gen 1, upgrades resolution from FHD+ to 1.5K on a slightly larger 6.74-inch curved panel, adopts the Sony IMX890 main sensor, and standardizes on 5,000 mAh with 100W charging.',
      },
      {
        question: 'Does the OnePlus 11R have a telephoto zoom camera?',
        answer:
          'No. Its rear camera setup pairs the 50 MP OIS main lens with an 8 MP ultrawide and a 2 MP macro camera.',
      },
      {
        question: 'Can storage be expanded on the OnePlus 11R?',
        answer:
          'No microSD card slot is included. Choose between the available UFS 3.1 storage variants (128 GB or 256 GB in catalog listings) upfront.',
      },
    ],
    sources: [
      {
        label: 'Wikipedia — OnePlus 11 (covers 11R context)',
        url: 'https://en.wikipedia.org/wiki/OnePlus_11',
      },
      {
        label: 'OnePlus India — OnePlus 11R 5G Specifications',
        url: 'https://www.oneplus.in/11r/specs',
      },
    ],
  },

  'oneplus-nord-4': {
    slug: 'oneplus-nord-4',
    lastUpdated: '2027-01-01',
    overview:
      'The OnePlus Nord 4 (August 2024) stands out in the modern 5G midrange segment for reviving a CNC-machined aluminum unibody shell. It pairs a 6.74-inch 1.5K 120Hz Fluid AMOLED panel with Qualcomm’s Snapdragon 7+ Gen 3 chipset, a 5,500 mAh battery, 100W wired charging, and a four-OS-upgrade promise starting on Android 14 (OxygenOS 14.1).',
    priceBasis:
      'OnePlus Nord 4 units reach Pakistan via third-party importers rather than an official local assembly program. Market pricing depends on RAM/storage tier (12GB/256GB vs 16GB/512GB), sealed versus fresh condition, and PTA status. Confirm exact storage class (UFS 4.0 on 256 GB and above) and check IMEI status through PTA DIRBS before purchase.',
    specsHighlights: [
      {
        label: 'Metal Unibody Build',
        detail:
          '8.0 mm slim CNC-machined aluminum unibody with a contrasting glass camera strip, 200 g weight (approx. 199.5 g), and IP65 dust/water resistance.',
      },
      {
        label: 'Display',
        detail:
          '6.74-inch 1.5K (1240 × 2772) Fluid AMOLED display, 120Hz refresh rate, HDR10+, 1B colors, and 2,150-nit peak brightness spec.',
      },
      {
        label: 'Performance & Storage',
        detail:
          'Qualcomm Snapdragon 7+ Gen 3 (4 nm) with Adreno 732 GPU, UFS 4.0 on 256 GB/512 GB configurations (UFS 3.1 on 128 GB), and Android 14 / OxygenOS 14.1.',
      },
      {
        label: 'Battery & Cameras',
        detail:
          '5,500 mAh battery with 100W SUPERVOOC wired charging; 50 MP Sony LYT-600 OIS main camera, 8 MP ultrawide, and 16 MP selfie camera (4K@60fps rear video).',
      },
    ],
    predecessorComparison: {
      heading: 'Comparison vs OnePlus Nord 3',
      comparisonName: 'OnePlus Nord 3',
      relationNote:
        'Direct generational successor in the mainline OnePlus Nord series (July 2023 → August 2024).',
      rows: [
        {
          spec: 'Build Materials',
          baseline: 'Gorilla Glass 5 back · Plastic frame · IP54',
          current: 'Aluminum unibody + glass camera strip · IP65',
        },
        {
          spec: 'Chipset',
          baseline: 'MediaTek Dimensity 9000 (4 nm)',
          current: 'Qualcomm Snapdragon 7+ Gen 3 (4 nm)',
        },
        {
          spec: 'Peak Brightness Spec',
          baseline: '1,450 nits peak',
          current: '2,150 nits peak',
        },
        {
          spec: 'Storage Standard',
          baseline: 'UFS 3.1',
          current: 'UFS 4.0 (256 GB+)',
        },
        {
          spec: 'Rear Camera Setup',
          baseline: '50 MP IMX890 OIS + 8 MP UW + 2 MP Macro',
          current: '50 MP LYT-600 OIS + 8 MP UW',
        },
        {
          spec: 'Battery & Charging',
          baseline: '5,000 mAh · 80W wired',
          current: '5,500 mAh · 100W wired',
        },
      ],
    },
    strengths: [
      'Durable aluminum unibody construction with IP65 rating—uncommon among 5G glass/plastic midrange peers.',
      'Snapdragon 7+ Gen 3 with UFS 4.0 storage on 256 GB/512 GB tiers and 4-year OS update promise.',
      '5,500 mAh battery paired with 100W SUPERVOOC wired charging (0–100% rated in 28 minutes).',
      'Sharp 1.5K 120Hz Fluid AMOLED display rated up to 2,150 nits peak.',
    ],
    limitations: [
      'No telephoto lens and an 8 MP ultrawide sensor alongside the 50 MP main camera.',
      'No wireless charging support (metal back precludes inductive charging).',
      'USB Type-C 2.0 transfer speed and no microSD card expansion slot.',
      'No official local OnePlus retail warranty network in Pakistan.',
    ],
    faqs: [
      {
        question: 'Does the OnePlus Nord 4 have a glass back or metal unibody?',
        answer:
          'It features a CNC-machined aluminum unibody enclosure with a glass strip across the camera zone, which also means wireless charging is not supported.',
      },
      {
        question: 'How big is the battery upgrade from Nord 3 to Nord 4?',
        answer:
          'Battery capacity rises from 5,000 mAh on the Nord 3 to 5,500 mAh on the Nord 4, while wired charging increases from 80W to 100W SUPERVOOC.',
      },
      {
        question: 'Which OnePlus Nord 4 variants include UFS 4.0 storage?',
        answer:
          'According to the specification sheet, the 256 GB and 512 GB storage variants use UFS 4.0, whereas the 128 GB base configuration uses UFS 3.1.',
      },
      {
        question: 'Is the OnePlus Nord 4 water resistant?',
        answer:
          'It holds an IP65 rating for dust protection and resistance against low-pressure water jets—up from IP54 on the Nord 3.',
      },
    ],
    sources: [
      {
        label: 'Wikipedia — OnePlus Nord series overview',
        url: 'https://en.wikipedia.org/wiki/OnePlus#Nord_series',
      },
      {
        label: 'OnePlus Global — OnePlus Nord 4',
        url: 'https://www.oneplus.com/global/nord-4',
      },
    ],
  },

  'oneplus-nord-ce-4-lite': {
    slug: 'oneplus-nord-ce-4-lite',
    lastUpdated: '2027-01-01',
    overview:
      'The OnePlus Nord CE 4 Lite (June 2024) is an entry-level 5G model in the Nord CE lineup that shifts from the previous LCD panel to a 6.67-inch 120Hz AMOLED screen with Aqua Touch support. It pairs a 50 MP Sony LYT-600 OIS camera and fast 80W wired charging with an older Snapdragon 695 5G chipset, keeping a 3.5 mm headphone jack and expandable microSD slot.',
    priceBasis:
      'Available in Pakistan through independent importers rather than direct OnePlus retail stores. Regional variants differ slightly in battery capacity (5,110 mAh EU/global spec vs 5,500 mAh regional variant), and local prices depend on storage (8GB/128GB vs 8GB/256GB), box seal status, and PTA registration. Check DIRBS IMEI status and confirm the exact regional box spec before buying.',
    specsHighlights: [
      {
        label: 'Display',
        detail:
          '6.67-inch FHD+ (1080 × 2400) AMOLED display with 120Hz refresh rate, 2,100-nit peak brightness spec (1,200 nits HBM), and Aqua Touch support.',
      },
      {
        label: 'Performance & Storage',
        detail:
          'Qualcomm Snapdragon 695 5G (6 nm) with 8 GB RAM, 128 GB or 256 GB UFS 2.2 storage, shared microSDXC slot, and Android 14 (OxygenOS 14).',
      },
      {
        label: 'Camera & Video',
        detail:
          '50 MP Sony LYT-600 OIS wide primary camera paired with a 2 MP depth sensor and 16 MP front camera; video recording capped at 1080p@30fps.',
      },
      {
        label: 'Battery & Extras',
        detail:
          '5,110 mAh (EU/global) or 5,500 mAh regional battery spec with 80W wired SUPERVOOC, 5W reverse wired charging, IP54 rating, NFC, and 3.5 mm audio jack.',
      },
    ],
    predecessorComparison: {
      heading: 'Comparison vs OnePlus Nord CE 3 Lite',
      comparisonName: 'OnePlus Nord CE 3 Lite',
      relationNote:
        'Direct generational successor in the Nord CE Lite tier (April 2023 → June 2024).',
      rows: [
        {
          spec: 'Display Panel',
          baseline: '6.72" IPS LCD, 120Hz, 680 nits peak',
          current: '6.67" AMOLED, 120Hz, 2,100 nits peak',
        },
        {
          spec: 'Chipset',
          baseline: 'Qualcomm Snapdragon 695 5G (6 nm)',
          current: 'Qualcomm Snapdragon 695 5G (6 nm)',
        },
        {
          spec: 'Main Camera',
          baseline: '108 MP (no OIS) + 2 MP macro + 2 MP depth',
          current: '50 MP Sony LYT-600 OIS + 2 MP depth',
        },
        {
          spec: 'Battery & Charging',
          baseline: '5,000 mAh · 67W wired',
          current: '5,110 mAh (EU) / 5,500 mAh (Global) · 80W wired',
        },
        {
          spec: 'Fingerprint & Audio',
          baseline: 'Side-mounted · 3.5 mm jack',
          current: 'Under-display optical · 3.5 mm jack',
        },
      ],
    },
    strengths: [
      'Major screen upgrade from IPS LCD to a bright 120Hz AMOLED panel with optical under-display fingerprint.',
      'Adds optical image stabilization (OIS) on the 50 MP Sony LYT-600 main sensor.',
      '80W wired SUPERVOOC charging with 5W reverse wired charging and large 5,110–5,500 mAh capacity depending on region.',
      'Retains both microSDXC expansion (shared SIM slot) and a 3.5 mm headphone jack.',
    ],
    limitations: [
      'Carries over the older 6 nm Snapdragon 695 5G chipset and UFS 2.2 storage from the Nord CE 3 Lite.',
      'No ultrawide camera lens; rear video recording is limited to 1080p@30fps with no 4K support.',
      'Wi-Fi 5 and Bluetooth 5.1 connectivity trail newer mid-range standards.',
      'Regional battery capacity varies between EU/global (5,110 mAh) and regional (5,500 mAh) variants.',
    ],
    faqs: [
      {
        question: 'Did the OnePlus Nord CE 4 Lite upgrade the processor?',
        answer:
          'No. It continues using the Qualcomm Snapdragon 695 5G (6 nm) chipset paired with UFS 2.2 storage, focusing its upgrades on the AMOLED display, OIS main camera, battery, and 80W charging.',
      },
      {
        question: 'Can the Nord CE 4 Lite record 4K video?',
        answer:
          'No. Because of the Snapdragon 695 platform, rear video recording is limited to 1080p at 30fps.',
      },
      {
        question: 'Why do some listings show 5,110 mAh and others 5,500 mAh?',
        answer:
          'OnePlus shipped different battery capacities by region—5,110 mAh in European/global boxes and 5,500 mAh in select regional markets such as India. Check the exact box label before buying.',
      },
      {
        question: 'Does the Nord CE 4 Lite include a headphone jack and microSD slot?',
        answer:
          'Yes. It retains both a 3.5 mm audio jack and a shared hybrid SIM/microSDXC card slot.',
      },
    ],
    sources: [
      {
        label: 'Wikipedia — OnePlus Nord CE4 Lite',
        url: 'https://en.wikipedia.org/wiki/OnePlus_Nord_CE4_Lite',
      },
      {
        label: 'OnePlus Global — OnePlus Nord CE 4 Lite',
        url: 'https://www.oneplus.com/global/nord-ce-4-lite',
      },
    ],
  },

  'oneplus-10t-5g': {
    slug: 'oneplus-10t-5g',
    lastUpdated: '2027-01-01',
    overview:
      'The OnePlus 10T 5G (August 2022) focuses on raw performance and rapid wired charging rather than premium extras. It pairs Qualcomm’s Snapdragon 8+ Gen 1 chipset and a 120Hz FHD+ Fluid AMOLED display with a 4,800 mAh battery and 150W SUPERVOOC Endurance Edition wired charging (125W in North America), trading away the Alert Slider, Hasselblad tuning, and wireless charging.',
    priceBasis:
      'As an older 2022 flagship-killer model, the OnePlus 10T 5G circulates in Pakistan primarily as imported pre-owned kits or leftover reseller stock rather than official retail units. Quotes depend heavily on RAM/storage tier (8GB/128GB vs 16GB/256GB), cosmetic condition, charger inclusion, and PTA approval status. Inspect battery health, screen uniformity, and DIRBS IMEI status before purchase.',
    specsHighlights: [
      {
        label: 'Performance & Cooling',
        detail:
          'Qualcomm Snapdragon 8+ Gen 1 (4 nm) with Adreno 730 GPU, Cryo-Velocity vapor chamber cooling, UFS 3.1 storage, and Android 12 at launch (upgradable to Android 15).',
      },
      {
        label: 'Display',
        detail:
          '6.7-inch flat FHD+ (1080 × 2412) Fluid AMOLED, 120Hz refresh rate, 1B colors, HDR10+, 950-nit peak brightness spec, and Gorilla Glass 5.',
      },
      {
        label: 'Charging & Battery',
        detail:
          '4,800 mAh dual-cell battery with 150W SUPERVOOC wired charging (0–100% rated in 19 minutes with compatible charger; 125W in North America).',
      },
      {
        label: 'Cameras & Build',
        detail:
          '50 MP Sony IMX766 OIS main sensor, 8 MP ultrawide, 2 MP macro, and 16 MP selfie camera; Gorilla Glass 5 front/back with plastic mid-frame (204 g, no IP rating).',
      },
    ],
    predecessorComparison: {
      heading: 'Comparison vs OnePlus 9RT',
      comparisonName: 'OnePlus 9RT',
      relationNote:
        'Follow-up in OnePlus’s performance-focused T/RT lineage (October 2021 → August 2022).',
      rows: [
        {
          spec: 'Display',
          baseline: '6.62" FHD+ AMOLED, 120Hz',
          current: '6.7" FHD+ Fluid AMOLED, 120Hz, 1B colors',
        },
        {
          spec: 'Chipset',
          baseline: 'Qualcomm Snapdragon 888 5G (5 nm)',
          current: 'Qualcomm Snapdragon 8+ Gen 1 (4 nm)',
        },
        {
          spec: 'Ultrawide Camera',
          baseline: '16 MP ultrawide',
          current: '8 MP ultrawide',
        },
        {
          spec: 'Battery & Charging',
          baseline: '4,500 mAh · 65W wired',
          current: '4,800 mAh · 150W wired (125W NA)',
        },
        {
          spec: 'RAM Ceiling',
          baseline: '8 GB / 12 GB',
          current: '8 GB / 16 GB',
        },
      ],
    },
    strengths: [
      '4 nm Snapdragon 8+ Gen 1 remains a capable performance chip with dedicated vapor-chamber cooling.',
      '150W SUPERVOOC wired charging (125W NA) is among the fastest charging specs on any OnePlus phone.',
      '50 MP Sony IMX766 main sensor with OIS and 4K@60fps video capture.',
      'Up to 16 GB RAM and flat 6.7-inch 120Hz AMOLED screen with Gorilla Glass 5 protection.',
    ],
    limitations: [
      'Omits OnePlus’s Alert Slider, wireless charging, telephoto lens, and official IP water/dust rating.',
      'Downgrades ultrawide resolution from 16 MP on the 9RT to 8 MP, plus a plastic mid-frame.',
      '950-nit peak display brightness and USB Type-C 2.0 trail newer midrange and flagship models.',
      'Original 150W charging brick may be missing in pre-owned kit listings—confirm charger wattage when buying.',
    ],
    faqs: [
      {
        question: 'Does the OnePlus 10T 5G have the Alert Slider or wireless charging?',
        answer:
          'No. OnePlus omitted both the Alert Slider and wireless charging on the 10T 5G to prioritize internal space for cooling and 150W wired charging hardware.',
      },
      {
        question: 'What charger speed does the OnePlus 10T 5G support?',
        answer:
          'Global units support 150W SUPERVOOC wired charging (North American units support 125W on 110V outlets). Third-party chargers will not reach full wattage.',
      },
      {
        question: 'Is the OnePlus 10T 5G water resistant?',
        answer:
          'It does not carry an official IP dust or water resistance rating.',
      },
      {
        question: 'Which OnePlus 10T 5G camera lenses are included?',
        answer:
          'It packs a 50 MP Sony IMX766 main lens with OIS, an 8 MP ultrawide, and a 2 MP macro sensor, with no telephoto zoom lens.',
      },
    ],
    sources: [
      {
        label: 'Wikipedia — OnePlus 10T',
        url: 'https://en.wikipedia.org/wiki/OnePlus_10T',
      },
      {
        label: 'OnePlus Global — OnePlus 10T 5G',
        url: 'https://www.oneplus.com/global/10t',
      },
    ],
  },

  'oneplus-9-pro': {
    slug: 'oneplus-9-pro',
    lastUpdated: '2027-01-01',
    overview:
      'The OnePlus 9 Pro (March 2021) was the first OnePlus flagship co-engineered with Hasselblad camera color calibration. It features a 6.7-inch curved QHD+ LTPO 120Hz display, Snapdragon 888 5G, IP68 sealing, 65W wired and 50W wireless charging, and a standout 50 MP freeform-lens ultrawide camera alongside a 48 MP main sensor and 8 MP 3.3x telephoto.',
    priceBasis:
      'Because the OnePlus 9 Pro is a 2021 legacy flagship, Pakistan availability consists almost entirely of used imported kits rather than new sealed boxes. Market pricing shifts with regional SIM type (single-SIM US carrier kits vs global dual-SIM), screen condition (AMOLED line/burn-in checks are essential), storage tier, and PTA approval status. Always inspect the IMEI on DIRBS before buying.',
    specsHighlights: [
      {
        label: 'Display',
        detail:
          '6.7-inch curved QHD+ (1440 × 3216) LTPO Fluid2 AMOLED, 120Hz adaptive refresh, 1B colors, 1,300-nit peak spec, and Gorilla Glass 5.',
      },
      {
        label: 'Cameras (Hasselblad)',
        detail:
          '48 MP OIS main, 50 MP freeform-lens ultrawide, 8 MP 3.3x OIS telephoto, and 2 MP monochrome sensor; 8K@30fps and 4K@120fps rear video plus 16 MP front camera.',
      },
      {
        label: 'Performance & OS',
        detail:
          'Qualcomm Snapdragon 888 5G (5 nm) with Adreno 660 GPU and UFS 3.1 storage; launched with Android 11 and upgradable through Android 14.',
      },
      {
        label: 'Battery & Build',
        detail:
          '4,500 mAh battery with 65W Warp Charge 65T wired and 50W wireless charging, aluminum frame, Gorilla Glass 5 back, USB Type-C 3.1, and IP68 rating.',
      },
    ],
    predecessorComparison: {
      heading: 'Comparison vs OnePlus 8 Pro',
      comparisonName: 'OnePlus 8 Pro',
      relationNote:
        'Direct generational successor in the OnePlus Pro flagship line (April 2020 → March 2021).',
      rows: [
        {
          spec: 'Display',
          baseline: '6.78" QHD+ Fluid AMOLED, 120Hz (non-LTPO)',
          current: '6.7" QHD+ LTPO Fluid2 AMOLED, 120Hz',
        },
        {
          spec: 'Chipset',
          baseline: 'Qualcomm Snapdragon 865 5G (7 nm+)',
          current: 'Qualcomm Snapdragon 888 5G (5 nm)',
        },
        {
          spec: 'Rear Cameras',
          baseline: '48 MP + 48 MP UW + 8 MP 3x + 5 MP Color Filter',
          current: '48 MP + 50 MP UW + 8 MP 3.3x + 2 MP Mono (Hasselblad)',
        },
        {
          spec: 'Max Video',
          baseline: '4K@60fps',
          current: '8K@30fps, 4K@120fps',
        },
        {
          spec: 'Battery & Charging',
          baseline: '4,510 mAh · 30W wired / 30W wireless',
          current: '4,500 mAh · 65W wired / 50W wireless',
        },
        {
          spec: 'OS Support Ceiling',
          baseline: 'Android 10 → Android 13',
          current: 'Android 11 → Android 14',
        },
      ],
    },
    strengths: [
      'QHD+ 120Hz LTPO Fluid2 AMOLED display with Gorilla Glass 5 and IP68 dust/water resistance.',
      'Versatile camera system with a 50 MP freeform ultrawide lens, 3.3x OIS telephoto, and 4K@120fps / 8K@30fps video.',
      'Fast 65W wired and 50W wireless charging with USB Type-C 3.1 data port.',
      'Aluminum frame and 197 g weight keep it relatively slim for a curved QHD+ flagship.',
    ],
    limitations: [
      'Snapdragon 888 (5 nm Samsung foundry) is older and less power-efficient than newer 4 nm/3 nm Snapdragon chips.',
      '4,500 mAh battery capacity is smaller than 5,000–6,000 mAh rivals, and aged used units may show battery wear.',
      'Android 14 marks the end of major OS upgrades for this 2021 model.',
      'Pre-owned kit market requires careful checking for green-line OLED defects, single-SIM US carrier variants, and IMEI compliance.',
    ],
    faqs: [
      {
        question: 'What major upgrades did the OnePlus 9 Pro bring over the OnePlus 8 Pro?',
        answer:
          'It introduced an LTPO QHD+ 120Hz panel, moved to Snapdragon 888 5G, doubled wired charging from 30W to 65W and boosted wireless charging from 30W to 50W, added Hasselblad tuning with a 50 MP freeform ultrawide lens, and enabled 8K@30fps and 4K@120fps video.',
      },
      {
        question: 'Does the OnePlus 9 Pro support dual SIM in Pakistan?',
        answer:
          'Global and European variants support dual Nano-SIM, while some North American carrier kits sold locally are single-SIM only. Confirm the SIM tray and model number before buying.',
      },
      {
        question: 'Is the OnePlus 9 Pro still receiving major Android updates?',
        answer:
          'Major OS upgrades ended at Android 14 (it launched on Android 11 in March 2021).',
      },
      {
        question: 'What should buyers inspect on a used OnePlus 9 Pro kit?',
        answer:
          'Check the AMOLED display for tinting, burn-in, or vertical green lines; verify battery health and original 65W charger availability; and confirm PTA DIRBS IMEI status.',
      },
    ],
    sources: [
      {
        label: 'Wikipedia — OnePlus 9 (covers 9 Pro)',
        url: 'https://en.wikipedia.org/wiki/OnePlus_9',
      },
      {
        label: 'OnePlus Global — OnePlus 9 Pro',
        url: 'https://www.oneplus.com/global/9-pro',
      },
    ],
  },

  'oneplus-8-pro': {
    slug: 'oneplus-8-pro',
    lastUpdated: '2027-01-01',
    overview:
      'The OnePlus 8 Pro (April 2020) was the first OnePlus phone to introduce official IP68 water/dust resistance, wireless charging, and a QHD+ 120Hz display simultaneously. Powered by the 7 nm+ Snapdragon 865 5G chipset, it pairs a 6.78-inch curved Fluid AMOLED screen with a quad-camera array featuring dual 48 MP sensors (main + ultrawide) and a 3x telephoto lens.',
    priceBasis:
      'Now a 2020 legacy flagship, the OnePlus 8 Pro trades in Pakistan strictly as used imported kits. Prices depend heavily on screen condition, battery wear, RAM/storage option (8GB/128GB vs 12GB/256GB), SIM configuration, and PTA approval status. Inspect OLED panels carefully for burn-in or green lines and verify IMEI compliance via DIRBS.',
    specsHighlights: [
      {
        label: 'Display',
        detail:
          '6.78-inch curved QHD+ (1440 × 3168) Fluid AMOLED, 120Hz refresh rate, 1B colors, 1,300-nit peak brightness spec, and 3D Corning Gorilla Glass.',
      },
      {
        label: 'Performance & Memory',
        detail:
          'Qualcomm Snapdragon 865 5G (7 nm+) with Adreno 650 GPU, 8 GB or 12 GB RAM, 128 GB or 256 GB UFS 3.0 storage, and Android 10 at launch (upgradable to Android 13).',
      },
      {
        label: 'Cameras',
        detail:
          '48 MP OIS wide main sensor, 48 MP ultrawide, 8 MP 3x telephoto (hybrid optical), and 5 MP Color Filter camera; 4K@60fps video and 16 MP front camera.',
      },
      {
        label: 'Battery & Build',
        detail:
          '4,510 mAh battery with 30W Warp Charge 30T wired and 30W wireless charging, aluminum frame, Gorilla Glass back, USB Type-C 3.1, and IP68 rating.',
      },
    ],
    predecessorComparison: {
      heading: 'Comparison vs OnePlus 7 Pro',
      comparisonName: 'OnePlus 7 Pro',
      relationNote:
        'Direct generational successor in the OnePlus Pro flagship line (May 2019 → April 2020).',
      rows: [
        {
          spec: 'Display',
          baseline: '6.67" QHD+ Fluid AMOLED, 90Hz (uninterrupted)',
          current: '6.78" QHD+ Fluid AMOLED, 120Hz (punch-hole)',
        },
        {
          spec: 'Chipset & Network',
          baseline: 'Snapdragon 855 (4G LTE)',
          current: 'Snapdragon 865 (5G)',
        },
        {
          spec: 'Rear Cameras',
          baseline: '48 MP + 16 MP UW + 8 MP 3x',
          current: '48 MP + 48 MP UW + 8 MP 3x + 5 MP Color Filter',
        },
        {
          spec: 'Battery & Wireless',
          baseline: '4,000 mAh · 30W wired (no wireless)',
          current: '4,510 mAh · 30W wired / 30W wireless',
        },
        {
          spec: 'Ingress Protection',
          baseline: 'No official IP rating',
          current: 'IP68 dust & water resistance',
        },
      ],
    },
    strengths: [
      'First OnePlus Pro to include official IP68 sealing and 30W wireless charging alongside 30W wired charging.',
      'Sharp 6.78-inch QHD+ 120Hz AMOLED panel and USB Type-C 3.1 port.',
      'Dual 48 MP rear sensors (OIS main + wide-angle ultrawide) plus 3x telephoto lens.',
      '7 nm+ Snapdragon 865 5G paired with 8 GB or 12 GB RAM options and 5G connectivity.',
    ],
    limitations: [
      'Major software support ended at Android 13, making it outdated on OS and security lifecycle.',
      '30W wired charging and UFS 3.0 storage are slower than modern OnePlus phones.',
      'No microSD expansion slot and aged 4,510 mAh batteries on used units often show capacity degradation.',
      'Curved OLED displays on aging kits require close inspection for burn-in, tint, or green-line artifacts.',
    ],
    faqs: [
      {
        question: 'What did the OnePlus 8 Pro add compared with the OnePlus 7 Pro?',
        answer:
          'It stepped up to a 120Hz QHD+ screen (switching from a pop-up selfie camera to a punch-hole), Snapdragon 865 5G, IP68 dust/water resistance, 30W wireless charging, a 48 MP ultrawide sensor, and a larger 4,510 mAh battery.',
      },
      {
        question: 'Does the OnePlus 8 Pro still get Android updates?',
        answer:
          'No. Launched on Android 10 in April 2020, its official major OS upgrade cycle ended with Android 13.',
      },
      {
        question: 'Is the OnePlus 8 Pro waterproof?',
        answer:
          'When new, it carried an IP68 rating. On aging used or refurbished kits, factory water-resistance seals may no longer be intact.',
      },
      {
        question: 'What should buyers check on a pre-owned OnePlus 8 Pro in Pakistan?',
        answer:
          'Inspect the 6.78-inch curved OLED screen for burn-in, green tint, or vertical lines; test wireless/wired charging and battery health; confirm dual-SIM vs single-SIM variant; and verify IMEI status via PTA DIRBS.',
      },
    ],
    sources: [
      {
        label: 'Wikipedia — OnePlus 8 (covers 8 Pro)',
        url: 'https://en.wikipedia.org/wiki/OnePlus_8',
      },
      {
        label: 'OnePlus Global — OnePlus 8 Pro',
        url: 'https://www.oneplus.com/global/8-pro',
      },
    ],
  },
};

export function getPhoneEditorialDossier(slug: string): PhoneEditorialDossier | undefined {
  return ONEPLUS_PILOT_TEST_DOSSIERS[slug];
}
