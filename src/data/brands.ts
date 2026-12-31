import { BrandLandingMeta, BrandMeta, BrandName, BrandSlug } from '../types/smartphone';

export const BRANDS: BrandMeta[] = [
  {
    name: 'Samsung',
    slug: 'samsung',
    tagline: 'Flagship Galaxy S & locally assembled Galaxy A series with official PTA approval',
    distributor: 'Airlink / M&P / Lucky Motor Official Assembly',
    availabilityTier: 'official-local-assembly',
    availabilityLabel: 'Official Pakistan Assembly',
    ptaSummary: 'Factory PTA-approved out of the box across Galaxy A and S series',
    editorialOverview:
      'Samsung pairs locally assembled Galaxy A-series mid-range and entry handsets with flagship Galaxy S and Z foldable devices sold through Airlink and M&P. Official Pakistan units ship factory PTA-approved with multi-year One UI OS upgrade support, while older flagship imports also trade in PTA-approved and CPID market tiers.',
    seriesHighlights: [
      'Galaxy A-series spans budget PLS LCD models up to Super AMOLED OIS mid-rangers assembled locally.',
      'Galaxy S Ultra and FE models deliver Dynamic AMOLED 2X panels, DeX, and telephoto zoom optics.',
      'Official Samsung Pakistan warranty claims are serviced nationwide via Airlink and M&P centers.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'Apple',
    slug: 'apple',
    tagline: 'Official Mercantile iPhones and PTA-approved or Factory Unlocked flagships',
    distributor: 'Mercantile Authorized Distributor',
    availabilityTier: 'official-distributor',
    availabilityLabel: 'Official Authorized Distributor',
    ptaSummary: 'Both Official Mercantile PTA and Non-PTA Factory Unlocked tiers sold nationwide',
    editorialOverview:
      'Apple smartphones in Pakistan are tracked across Official Mercantile PTA-approved retail units and Non-PTA Factory Unlocked imports, alongside pre-owned and carrier-locked JV tiers on earlier generations. Comparing both PTA duty-paid and Non-PTA asking ranges helps buyers weigh full dual-SIM/eSIM convenience against secondary camera or gaming use.',
    seriesHighlights: [
      'Pro and Pro Max generations bring ProMotion 120Hz OLED, titanium frames, and 5x Tetraprism video.',
      'Standard iPhone and iPhone e-tier releases focus on A-series silicon efficiency and long iOS support.',
      'Separate Official Mercantile PTA, Non-PTA Factory Unlocked, and JV market tiers vary significantly in PKR.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'Xiaomi',
    slug: 'xiaomi',
    tagline: 'Leica co-engineered Xiaomi flagship and T-series smartphones',
    distributor: 'SmartLink / Airlink Official Warranty',
    availabilityTier: 'official-local-assembly',
    availabilityLabel: 'Official Pakistan Assembly',
    ptaSummary: 'Official PTA-approved units via SmartLink and Airlink distribution',
    editorialOverview:
      'Xiaomi’s mainline flagship and T-series phones target enthusiasts seeking Leica-tuned optics, high-refresh CrystalRes AMOLED panels, and rapid HyperCharge speeds in Pakistan. Official retail boxes distributed through SmartLink and Airlink include 1-year warranty coverage and high-wattage adapters.',
    seriesHighlights: [
      'Xiaomi number and T-series models emphasize Leica Summilux lenses and flagship Snapdragon or Dimensity silicon.',
      'Up to 90W–120W wired HyperCharge and 50W wireless charging appear on upper-tier devices.',
      'Distributed nationwide through Xiaomi Store Pakistan, SmartLink, and authorized retail partners.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'Redmi',
    slug: 'redmi',
    tagline: 'High-volume Redmi Note and Redmi C series assembled locally in Pakistan',
    distributor: 'SmartLink / Airlink Official Warranty',
    availabilityTier: 'official-local-assembly',
    availabilityLabel: 'Official Pakistan Assembly',
    ptaSummary: 'Locally assembled Xiaomi sub-brand with pre-approved DIRBS IMEI',
    editorialOverview:
      'Redmi is one of Pakistan’s highest-volume local smartphone lineups, covering entry Redmi A/C handsets and feature-rich Redmi Note models. Locally assembled units ship through SmartLink and Airlink channels with bundled fast chargers, Gorilla Glass protection, and balanced HyperOS performance.',
    seriesHighlights: [
      'Redmi Note Pro and Pro+ tiers bring 1.5K 120Hz AMOLED panels, 200MP OIS cameras, and IP64–IP68 durability.',
      'Redmi A and numbered budget models prioritize large 5000mAh+ batteries and everyday value under Rs. 40,000.',
      'Official SmartLink and Airlink service centers handle local warranty support across major cities.',
    ],
    firestoreRulesCompatible: true,
    parentBrandSlug: 'xiaomi',
  },
  {
    name: 'POCO',
    slug: 'poco',
    tagline: 'Performance-tuned POCO X, F, and C gaming smartphones',
    distributor: 'SmartLink / Xiaomi Authorized Pakistan',
    availabilityTier: 'official-distributor',
    availabilityLabel: 'Official Authorized Distributor',
    ptaSummary: 'Official PTA-approved stock available through SmartLink and retail partners',
    editorialOverview:
      'POCO focuses on raw chipset throughput, UFS 4.0 storage, and high-capacity batteries for mobile gaming and heavy multitasking in Pakistan. From the budget C-series to Dimensity and Snapdragon X/F performance leaders, POCO maximizes frame rates per rupee.',
    seriesHighlights: [
      'POCO X and F models pair flagship-grade processors with LiquidCool vapor chambers and 90W charging.',
      'High-brightness 1.5K 120Hz AMOLED panels and 5000–6000mAh cells suit sustained esports play.',
      'POCO C and M handsets offer accessible large-screen 120Hz LCD options in the entry segment.',
    ],
    firestoreRulesCompatible: true,
    parentBrandSlug: 'xiaomi',
  },
  {
    name: 'Vivo',
    slug: 'vivo',
    tagline: 'ZEISS portrait optics and slim AMOLED designs across V and Y series',
    distributor: 'Vivo Pakistan Official Local Assembly',
    availabilityTier: 'official-local-assembly',
    availabilityLabel: 'Official Pakistan Assembly',
    ptaSummary: 'Made in Pakistan factory PTA-approved lineup with nationwide warranty',
    editorialOverview:
      'Vivo holds strong retail distribution across Pakistan with locally assembled Y-series everyday handsets and V-series portrait smartphones. Recent launches emphasize BlueVolt silicon-carbon batteries reaching 6000–6500mAh, Aura Light portrait illumination, and IP68/IP69 water resistance.',
    seriesHighlights: [
      'Vivo V-series models combine slim curved AMOLED frames with ZEISS optics and 50MP autofocus selfie sensors.',
      'Vivo Y-series focuses on endurance batteries, 44W–80W FlashCharge, and reliable retail availability.',
      'Backed by Vivo Pakistan’s official local assembly plant and nationwide customer care centers.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'Oppo',
    slug: 'oppo',
    tagline: 'Durable Reno portrait phones and IP-rated A-series handsets',
    distributor: 'Oppo Pakistan Official Local Assembly',
    availabilityTier: 'official-local-assembly',
    availabilityLabel: 'Official Pakistan Assembly',
    ptaSummary: 'Locally assembled official PTA-approved devices across Pakistan',
    editorialOverview:
      'Oppo Pakistan centers its catalog around shock-resistant A-series smartphones and camera-focused Reno devices built on ColorOS and SUPERVOOC fast charging. Many recent local releases feature Military-Grade drop resistance, Splash Touch screens, and IP65–IP69 ingress protection.',
    seriesHighlights: [
      'Reno series delivers aerospace-grade frames, telephoto or AI portrait modes, and 80W SUPERVOOC charging.',
      'Oppo A-series stresses reinforced body durability, bright 1000-nit panels, and rapid battery top-ups.',
      'Assembled locally with official Oppo Pakistan warranty and retail presence across urban and regional markets.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'Infinix',
    slug: 'infinix',
    tagline: 'Fast-charging Note and Hot series built for Pakistani gamers and creators',
    distributor: 'Transsion Pakistan / Carlcare Official Warranty',
    availabilityTier: 'official-local-assembly',
    availabilityLabel: 'Official Pakistan Assembly',
    ptaSummary: 'Top-volume Pakistan local assembly brand with instant PTA compliance',
    editorialOverview:
      'Infinix is among the top-selling locally assembled smartphone brands in Pakistan, aggressive on AMOLED screens, JBL-tuned stereo speakers, and fast wired or MagCharge wireless charging. Its Note, GT, Hot, and Smart ranges cover entry buyers through competitive mid-range gamers.',
    seriesHighlights: [
      'Note and Zero series introduce curved AMOLED 120Hz/144Hz screens, bypass charging, and OIS cameras.',
      'Hot and Smart series maximize storage and screen smoothness in the budget Rs. 20,000–55,000 bracket.',
      'Official service and spare parts are supported nationwide via Transsion’s Carlcare network.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'Tecno',
    slug: 'tecno',
    tagline: 'Camon camera specialists and accessible Spark series devices',
    distributor: 'Transsion Pakistan / Carlcare Official Warranty',
    availabilityTier: 'official-local-assembly',
    availabilityLabel: 'Official Pakistan Assembly',
    ptaSummary: 'Made in Pakistan official PTA-approved smartphones with Carlcare centers',
    editorialOverview:
      'Tecno balances camera-first Camon smartphones with high-value Spark and Pova handsets manufactured locally in Pakistan. Buyers look to Tecno for generous 256GB storage tiers, Sony IMX sensor options in the mid-range, and accessible everyday pricing.',
    seriesHighlights: [
      'Camon series brings OIS primary sensors, 50MP AF selfie cameras, and 4K60 video to competitive PKR tiers.',
      'Spark and Pop lines cover entry Android needs with dual speakers, IR blasters, and 5000mAh cells.',
      'Serviced by official Carlcare warranty centers across Pakistan alongside boxed accessories.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'Realme',
    slug: 'realme',
    tagline: 'Curved OLED number series and rugged C-series daily smartphones',
    distributor: 'Realme Pakistan Official Warranty',
    availabilityTier: 'official-local-assembly',
    availabilityLabel: 'Official Pakistan Assembly',
    ptaSummary: 'Factory PTA-approved official units sold across major retail partners',
    editorialOverview:
      'Realme competes across Pakistan’s mid-range and budget categories with its C-series, Number series, and GT performance releases. Known for ArmorShell impact protection, high-refresh OLED displays, and Sony LYT-series sensors, Realme targets younger buyers wanting fast charging and clean industrial design.',
    seriesHighlights: [
      'Realme Number and Pro models step up to periscope telephoto or Sony OIS lenses with 120Hz OLED.',
      'C-series and Note devices prioritize slim silhouettes, large batteries, and everyday durability.',
      'Sold through official Pakistani retailers and online marketplaces with local manufacturer warranty.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'HONOR',
    slug: 'honor',
    tagline: 'Drop-resistant X-series AMOLED phones and Number series with full Google services',
    distributor: 'HONOR Pakistan Official Retail',
    availabilityTier: 'official-distributor',
    availabilityLabel: 'Official Authorized Distributor',
    ptaSummary: 'Official PTA-approved stock with GMS and local service centers',
    editorialOverview:
      'HONOR operates independently in Pakistan with full Google Mobile Services (Play Store), MagicOS, and rugged X-series hardware engineered for 360-degree drop and water protection. Silicon-carbon batteries and eye-comfort high-PWM dimming screens stand out across its mid-range lineup.',
    seriesHighlights: [
      'HONOR X9-series leads mid-range durability with anti-drop display ratings and 6600mAh silicon-carbon cells.',
      'Number series and Magic flagships add Studio Harcourt portrait tuning and 3840Hz PWM dimming.',
      'Runs full Google Mobile Services out of the box with official Pakistani distributor warranty.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'itel',
    slug: 'itel',
    tagline: 'Ultra-value smartphones and curved AMOLED budget disruptors under Carlcare support',
    distributor: 'Transsion Pakistan / Carlcare Official Warranty',
    availabilityTier: 'official-local-assembly',
    availabilityLabel: 'Official Pakistan Assembly',
    ptaSummary: 'Locally assembled under Transsion Pakistan with full PTA approval',
    editorialOverview:
      'itel focuses on Pakistan’s sub-Rs. 45,000 smartphone market under Transsion’s local manufacturing and Carlcare support infrastructure. Recent S-series and A-series releases bring AMOLED displays, 256GB storage, and Type-C charging down into highly accessible entry price brackets.',
    seriesHighlights: [
      'itel S-series punches above its price bracket with slim curved or flat AMOLED screens and 120Hz panels.',
      'A-series and P-series cover reliable calling, large batteries, and expandable memory under Rs. 30,000.',
      'Supported by official Carlcare repair centers nationwide across Pakistan.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'Sparx',
    slug: 'sparx',
    tagline: 'Pakistani homegrown smartphone brand offering AMOLED value in the budget tier',
    distributor: 'Deploy Group Pakistan (Made in Pakistan)',
    availabilityTier: 'official-local-assembly',
    availabilityLabel: 'Official Pakistan Assembly',
    ptaSummary: 'Assembled in Pakistan with factory PTA approval and Deploy warranty',
    editorialOverview:
      'Sparx is a Pakistani smartphone brand developed and assembled locally by Deploy Group, tailored specifically around local price points and everyday durability. Its Edge and Neo lineups stand out for packing curved AMOLED panels and Helio G99 processors into budget-friendly brackets.',
    seriesHighlights: [
      'Sparx Edge models deliver curved 120Hz AMOLED displays at prices rarely matched in the local tier.',
      'Neo and Ultra models emphasize clean daily Android performance, Type-C charging, and boxed cases.',
      'Backed by Deploy Group’s local Pakistani assembly and nationwide service network.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'VGO TEL',
    slug: 'vgotel',
    tagline: 'Leading Pakistani local assembler delivering high-value Note and New series phones',
    distributor: 'SSH Telecom Pakistan (Made in Pakistan)',
    availabilityTier: 'official-local-assembly',
    availabilityLabel: 'Official Pakistan Assembly',
    ptaSummary: 'One of Pakistan’s largest PTA-registered local smartphone manufacturers',
    editorialOverview:
      'VGO TEL, produced locally by SSH Telecom, has built major momentum in Pakistan’s Rs. 18,000–45,000 retail market through high-spec-per-rupee Note and Smart series smartphones. Buyers favor VGO TEL for pairing Helio G99 chipsets, generous RAM, and FHD+ screens at entry-tier prices.',
    seriesHighlights: [
      'Note 23 and Note 24 deliver Helio G99 performance and 8GB/256GB configurations under Rs. 40,000.',
      'New and Smart series handsets address entry-level users upgrading from feature phones to 4G Android.',
      'Manufactured locally by SSH Telecom with official Pakistani distributor warranty.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'Dcode',
    slug: 'dcode',
    tagline: 'Pakistani smartphone brand focused on clean Android and durable local hardware',
    distributor: 'Premier Code Pakistan (Made in Pakistan)',
    availabilityTier: 'official-local-assembly',
    availabilityLabel: 'Official Pakistan Assembly',
    ptaSummary: 'Locally assembled with out-of-the-box DIRBS PTA approval',
    editorialOverview:
      'Dcode is a Pakistani domestic brand from Premier Code offering bloat-free, near-stock Android smartphones engineered for local buyers. Across its Bold, Cygnal, and X-series devices, Dcode prioritizes clean software, dependable battery life, and official local support.',
    seriesHighlights: [
      'Bold series focuses on sleek glass/matte aesthetics, fast charging, and high-resolution main cameras.',
      'Cygnal series delivers dependable daily Android essentials in the budget-conscious PKR tier.',
      'Assembled in Pakistan by Premier Code with localized warranty coverage.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'ZTE / Nubia',
    slug: 'zte-nubia',
    tagline: 'Affordable Blade handsets and camera/gaming Nubia models in Pakistan',
    distributor: 'ZTE Pakistan / Authorized Retail',
    availabilityTier: 'official-local-assembly',
    availabilityLabel: 'Official Pakistan Assembly',
    ptaSummary: 'Official PTA-approved Blade and Nubia V/Focus units sold nationwide',
    editorialOverview:
      'ZTE and its sub-brand Nubia serve Pakistan’s budget and gaming-oriented smartphone buyers through locally distributed Blade, Nubia V, Focus, and Neo series devices. Distinct camera-ring aesthetics and 120Hz displays make ZTE/Nubia a notable alternative in the sub-Rs. 60,000 range.',
    seriesHighlights: [
      'Nubia Neo and Focus handsets bring gaming styling, dual shoulder triggers or 108MP cameras at budget prices.',
      'ZTE Blade A-series and Nubia V-series target reliable everyday 4G utility and large displays.',
      'Available through official ZTE Pakistan retail partners with local warranty backing.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'Nokia / HMD',
    slug: 'nokia-hmd',
    tagline: 'Repairable HMD Crest/Pulse smartphones and classic durable Nokia devices',
    distributor: 'HMD Global / Local Distribution Pakistan',
    availabilityTier: 'official-distributor',
    availabilityLabel: 'Official Authorized Distributor',
    ptaSummary: 'Official PTA-approved HMD and Nokia releases via local distributors',
    editorialOverview:
      'HMD (Human Mobile Devices) and classic Nokia Android models appeal to Pakistani users who value clean, near-stock Android without heavy pre-installed adware, sturdy chassis engineering, and repair-friendly designs across entry and lower-mid-range price points.',
    seriesHighlights: [
      'HMD Pulse, Crest, and Fusion models introduce modular/repairable builds and clean Android software.',
      'Nokia C and G series focus on multi-day battery life and durable polycarbonate frames.',
      'Official releases distributed through local Pakistani retail partners with regional warranty.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'Motorola',
    slug: 'motorola',
    tagline: 'Clean near-stock Android pOLED Edge and Moto G 5G series',
    distributor: 'Mixed Official Retail & Independent Importers',
    availabilityTier: 'mixed-import',
    availabilityLabel: 'Mixed Official & Import',
    ptaSummary: 'Select official PTA units alongside Non-PTA / kit imports depending on model',
    editorialOverview:
      'Motorola smartphones—spanning curved pOLED Edge flagships and Snapdragon Moto G devices—stand out in Pakistan for clean Hello UI / stock Android, ThinkShield security, and IP68 builds. Availability spans official retail units as well as PTA-approved, CPID, and Non-PTA market tiers depending on the exact model.',
    seriesHighlights: [
      'Edge series offers Pantone-validated 144Hz pOLED displays, wireless charging, and telephoto cameras.',
      'Moto G 5G and Power handsets combine clean software with dependable Snapdragon performance in mid-tier PKR.',
      'Buyers should confirm whether a listing is Official PTA, CPID/Approved, or Non-PTA before purchase.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'Nothing',
    slug: 'nothing',
    tagline: 'Transparent Glyph Interface smartphones and modular CMF by Nothing devices',
    distributor: 'Authorized Tech Retail & Import Channels',
    availabilityTier: 'mixed-import',
    availabilityLabel: 'Mixed Official & Import',
    ptaSummary: 'Available via major Pakistani e-commerce platforms; verify PTA seal per unit',
    editorialOverview:
      'Nothing and its value sub-brand CMF by Nothing have gained strong enthusiast following in Pakistan for bloatware-free Nothing OS, minimalist industrial transparency, and the signature LED Glyph Interface. Models are sourced through specialized Pakistani e-commerce platforms and retail partners.',
    seriesHighlights: [
      'Nothing Phone (2a), (3a), and flagship series deliver symmetric AMOLED bezels and clean Nothing OS.',
      'CMF Phone series offers swappable accessories, Dimensity efficiency, and strong mid-range hardware value.',
      'Verify official local retail seal and warranty terms with your Pakistani seller before checkout.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'OnePlus',
    slug: 'oneplus',
    tagline: 'Flagship OxygenOS performance phones and Nord series favorites',
    distributor: 'Unofficial / Independent Import Market',
    availabilityTier: 'unofficial-import',
    availabilityLabel: 'Import / Non-PTA Channel',
    ptaSummary: 'Primarily sold as Non-PTA imports; official PTA tax applies separately for SIM use',
    editorialOverview:
      'OnePlus remains a favorite among Pakistani performance and OxygenOS enthusiasts, particularly across the flagship number series and mid-range Nord lineup. Because OnePlus does not operate direct official local assembly in Pakistan, units generally trade via independent Non-PTA, PTA-approved, or server-approved market channels.',
    seriesHighlights: [
      'OnePlus flagship series leads in Snapdragon performance, Hasselblad color science, and 100W SuperVOOC.',
      'OnePlus Nord and Nord CE models pair smooth 120Hz AMOLED screens with fast charging in the mid-range.',
      'Check IMEI approval status (Official PTA vs Non-PTA) and condition carefully across import listings.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'Google Pixel',
    slug: 'google-pixel',
    tagline: 'Tensor-powered computational photography flagships running pure Android',
    distributor: 'Unofficial / Grey Market Imports Only',
    availabilityTier: 'unofficial-import',
    availabilityLabel: 'Import / Non-PTA Channel',
    ptaSummary: 'No official Google Pakistan distributor; sold primarily Non-PTA or custom-approved',
    editorialOverview:
      'Google Pixel smartphones are prized in Pakistan for computational still photography, clean Material You Android, and 7-year update commitments from Pixel 8 onward. Since Google has no official distributor in Pakistan, listings distinguish clearly between Non-PTA, Official Tax-Paid PTA, CPID, and Fresh/Kit imports.',
    seriesHighlights: [
      'Pixel Pro and standard flagships lead in HDR stills, astrophotography, and Gemini/Pixel AI features.',
      'Pixel a-series delivers identical computational camera processing at accessible mid-tier import prices.',
      'Market prices vary widely based on condition (Box-Pack vs Kit Only) and PTA/CPID registration tier.',
    ],
    firestoreRulesCompatible: true,
  },
  {
    name: 'Huawei',
    slug: 'huawei',
    tagline: 'XMAGE flagship hardware running EMUI / HarmonyOS without native Google services',
    distributor: 'Limited Official / Direct Import Channels',
    availabilityTier: 'limited-legacy',
    availabilityLabel: 'Limited / Legacy Channel',
    ptaSummary: 'Limited smartphone retail presence; runs HMS / AppGallery (no native Play Store)',
    editorialOverview:
      'Huawei smartphones in Pakistan appear in limited official and direct-channel volumes, led by XMAGE camera flagships in the Pura series, Mate foldables, and stylish Nova mid-rangers. Buyers should note that recent Huawei devices run EMUI or HarmonyOS with Huawei Mobile Services (AppGallery) rather than native Google Play Services.',
    seriesHighlights: [
      'Pura Ultra and Pro flagships feature variable-aperture 1-inch sensors and retractable macro/telephoto optics.',
      'Nova series emphasizes slim profiles, portrait cameras, and 66W–100W SuperCharge technology.',
      'Verify app compatibility (HMS / AppGallery) and local channel availability prior to purchase.',
    ],
    firestoreRulesCompatible: true,
  },
];

export const FIRESTORE_WHITELISTED_BRANDS = new Set<BrandName>(
  BRANDS.filter((b) => b.firestoreRulesCompatible).map((b) => b.name)
);

export function isFirestoreBrandWhitelisted(brand: BrandName): boolean {
  return FIRESTORE_WHITELISTED_BRANDS.has(brand);
}

export function getBrandMeta(brandOrSlug: BrandName | BrandSlug | string): BrandMeta | undefined {
  const normalized = brandOrSlug.trim().toLowerCase();
  return BRANDS.find(
    (b) => b.slug === normalized || b.name.toLowerCase() === normalized
  );
}

export const SAMSUNG_FLAGSHIPS_LANDING_META: BrandLandingMeta = {
  name: 'Samsung Flagships',
  slug: 'samsung-flagships',
  tagline: 'Galaxy S Ultra, Plus, FE & Galaxy Z Fold/Flip flagship models in Pakistan',
  distributor: 'Official Samsung Pakistan & Independent Import Channels',
  availabilityTier: 'mixed-import',
  availabilityLabel: 'Official & Imported Flagships',
  ptaSummary: 'Listed price tiers for Official PTA, PTA Approved, Non-PTA, and CPID per model where catalog data exists',
  editorialOverview:
    'Browse DialSpecs’s curated lineup of Samsung flagship smartphones in Pakistan, covering Galaxy S Ultra, Plus, standard, and FE releases alongside Galaxy Z Fold and Z Flip foldables. Because flagship Samsung units trade across both official Pakistan retail boxes and independent import channels, PTA Approved, Non-PTA, and CPID listed price tiers are displayed only where catalog data exists.',
  seriesHighlights: [
    'Galaxy S Ultra and Plus models feature Dynamic LTPO AMOLED 2X panels, Snapdragon/Exynos flagship silicon, and telephoto zoom optics.',
    'Galaxy Z Fold and Z Flip series deliver dual AMOLED foldable form factors with IP48 durability and flagship performance.',
    'Each flagship detail page separates Official PTA, Non-PTA, and CPID listed price ranges where available without inventing unverified tiers.',
  ],
};

export const IQOO_LANDING_META: BrandLandingMeta = {
  name: 'iQOO',
  slug: 'iqoo',
  tagline: 'Performance-focused iQOO smartphones tracked from existing catalog and upcoming entries',
  distributor: 'Independent Import Market (No Official Local Channel Confirmed)',
  availabilityTier: 'unofficial-import',
  availabilityLabel: 'Import / Non-PTA Channel',
  ptaSummary: 'No official Pakistan iQOO distributor confirmed; check PTA approval status and tax separately for imported units',
  editorialOverview:
    'Browse iQOO smartphones tracked on DialSpecs from existing catalog records and announced upcoming releases. No official local distributor or guaranteed local retail availability is claimed; listed prices reflect existing PKR catalog records only, and buyers considering imported devices should confirm PTA approval status and current tax requirements separately.',
  seriesHighlights: [
    'Catalog entries span real iQOO flagship, Neo, Z, and U-series models already recorded in the DialSpecs index.',
    'Upcoming releases track announced specifications separately without inventing Pakistan launch dates or local pricing.',
    'No filler models or unconfirmed local warranty claims are included on this imported brand page.',
  ],
};

export function getBrandLandingMeta(slug: string): BrandLandingMeta | undefined {
  const normalized = slug.trim().toLowerCase();
  if (normalized === 'samsung-flagships') {
    return SAMSUNG_FLAGSHIPS_LANDING_META;
  }
  if (normalized === 'iqoo') {
    return IQOO_LANDING_META;
  }
  return getBrandMeta(normalized);
}
